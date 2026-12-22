package com.zero056.speakup;

import android.Manifest;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Bridges the phone's own text-to-speech and speech-recognition services to the web layer.
 * Recognizer and TTS state is touched on the main thread only.
 */
@CapacitorPlugin(
    name = "Speech",
    permissions = @Permission(alias = SpeechPlugin.MIC, strings = { Manifest.permission.RECORD_AUDIO })
)
public class SpeechPlugin extends Plugin {

    static final String MIC = "microphone";
    private static final long FINISH_TIMEOUT_MS = 5000;

    private final Handler main = new Handler(Looper.getMainLooper());

    private TextToSpeech tts;
    /** null while the engine is starting, then whether it started. */
    private Boolean ttsReady;
    private final List<Runnable> waitingForTts = new ArrayList<>();
    private final Map<String, PluginCall> speaking = new ConcurrentHashMap<>();
    private int utterance = 0;

    private SpeechRecognizer recognizer;
    private PluginCall listenCall;
    private String lastPartial = "";
    private final Runnable finishTimeout = () -> finishListening(null, "NO_SPEECH");

    // ---- Text to speech ----

    private void withTts(Runnable action) {
        main.post(() -> {
            if (Boolean.TRUE.equals(ttsReady)) {
                action.run();
                return;
            }
            waitingForTts.add(action);
            if (tts != null && ttsReady == null) return;
            ttsReady = null;
            tts = new TextToSpeech(getContext(), status -> main.post(() -> onTtsInit(status)));
        });
    }

    private void onTtsInit(int status) {
        boolean ok = status == TextToSpeech.SUCCESS && tts != null;
        ttsReady = ok;
        if (ok) {
            tts.setOnUtteranceProgressListener(
                new UtteranceProgressListener() {
                    @Override
                    public void onStart(String id) {}

                    @Override
                    public void onDone(String id) {
                        settleUtterance(id, null);
                    }

                    @Override
                    public void onStop(String id, boolean interrupted) {
                        settleUtterance(id, null);
                    }

                    @Override
                    public void onError(String id) {
                        settleUtterance(id, "TTS_FAILED");
                    }

                    @Override
                    public void onError(String id, int code) {
                        settleUtterance(id, "TTS_FAILED");
                    }
                }
            );
        } else {
            tts = null;
        }
        List<Runnable> queued = new ArrayList<>(waitingForTts);
        waitingForTts.clear();
        for (Runnable r : queued) r.run();
    }

    private void settleUtterance(String id, String error) {
        PluginCall call = speaking.remove(id);
        if (call == null) return;
        if (error == null) call.resolve();
        else call.reject("Speech playback failed", error);
    }

    private void silence() {
        if (tts != null) tts.stop();
        // Not every engine reports onStop, so never leave the web layer waiting.
        for (String id : speaking.keySet()) settleUtterance(id, null);
    }

    @PluginMethod
    public void speak(PluginCall call) {
        String text = call.getString("text", "");
        Locale locale = Locale.forLanguageTag(call.getString("lang", "en-US"));
        float rate = call.getFloat("rate", 1f);
        withTts(() -> {
            if (!Boolean.TRUE.equals(ttsReady)) {
                call.reject("No text-to-speech engine", "NO_TTS");
                return;
            }
            silence();
            if (tts.setLanguage(locale) < TextToSpeech.LANG_AVAILABLE) {
                call.reject("Voice not installed", "NO_VOICE");
                return;
            }
            tts.setSpeechRate(rate);
            String id = "u" + ++utterance;
            speaking.put(id, call);
            if (tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, id) != TextToSpeech.SUCCESS) {
                settleUtterance(id, "TTS_FAILED");
            }
        });
    }

    @PluginMethod
    public void stopSpeaking(PluginCall call) {
        main.post(() -> {
            silence();
            call.resolve();
        });
    }

    // ---- Speech recognition ----

    @PluginMethod
    public void listen(PluginCall call) {
        if (getPermissionState(MIC) == PermissionState.GRANTED) {
            main.post(() -> startListening(call));
        } else {
            requestPermissionForAlias(MIC, call, "onMicPermission");
        }
    }

    @PermissionCallback
    private void onMicPermission(PluginCall call) {
        if (getPermissionState(MIC) == PermissionState.GRANTED) {
            main.post(() -> startListening(call));
        } else {
            call.reject("Microphone permission denied", "MIC_DENIED");
        }
    }

    private void startListening(PluginCall call) {
        if (!SpeechRecognizer.isRecognitionAvailable(getContext())) {
            call.reject("No speech recognition service", "NO_RECOGNIZER");
            return;
        }
        cancelCurrent();
        silence();

        listenCall = call;
        lastPartial = "";
        // A fresh recognizer per attempt avoids ERROR_RECOGNIZER_BUSY after quick retries.
        recognizer = SpeechRecognizer.createSpeechRecognizer(getContext());
        recognizer.setRecognitionListener(new Listener(call));

        String lang = call.getString("lang", "en-US");
        Intent intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang);
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, lang);
        intent.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
        intent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 3);
        intent.putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, getContext().getPackageName());
        recognizer.startListening(intent);
    }

    /** Ends the turn early; whatever was heard so far is still returned. */
    @PluginMethod
    public void stopListening(PluginCall call) {
        main.post(() -> {
            if (recognizer != null) {
                recognizer.stopListening();
                main.removeCallbacks(finishTimeout);
                main.postDelayed(finishTimeout, FINISH_TIMEOUT_MS);
            }
            call.resolve();
        });
    }

    /** Drops the turn; the pending listen() resolves with cancelled = true. */
    @PluginMethod
    public void cancelListening(PluginCall call) {
        main.post(() -> {
            cancelCurrent();
            call.resolve();
        });
    }

    private void cancelCurrent() {
        PluginCall call = listenCall;
        listenCall = null;
        releaseRecognizer();
        if (call != null) {
            JSObject out = new JSObject();
            out.put("cancelled", true);
            out.put("alternatives", new JSArray());
            call.resolve(out);
        }
    }

    private void releaseRecognizer() {
        main.removeCallbacks(finishTimeout);
        if (recognizer != null) {
            recognizer.cancel();
            recognizer.destroy();
            recognizer = null;
        }
    }

    private void finishListening(List<String> alternatives, String error) {
        PluginCall call = listenCall;
        if (call == null) return;
        listenCall = null;
        releaseRecognizer();

        List<String> heard = alternatives == null ? new ArrayList<>() : new ArrayList<>(alternatives);
        heard.removeIf(s -> s == null || s.trim().isEmpty());
        // Some services end with "no match" after already sending usable partial text.
        if (heard.isEmpty() && !lastPartial.isEmpty()) heard.add(lastPartial);

        if (heard.isEmpty()) {
            call.reject("Nothing recognized", error == null ? "NO_SPEECH" : error);
            return;
        }
        JSObject out = new JSObject();
        out.put("cancelled", false);
        out.put("alternatives", new JSArray(heard));
        call.resolve(out);
    }

    private class Listener implements RecognitionListener {

        private final PluginCall owner;

        Listener(PluginCall owner) {
            this.owner = owner;
        }

        private boolean stale() {
            return listenCall != owner;
        }

        @Override
        public void onReadyForSpeech(Bundle params) {}

        @Override
        public void onBeginningOfSpeech() {}

        @Override
        public void onRmsChanged(float rms) {
            if (stale()) return;
            JSObject data = new JSObject();
            data.put("level", Math.max(0.0, Math.min(1.0, (rms + 2) / 12.0)));
            notifyListeners("level", data);
        }

        @Override
        public void onBufferReceived(byte[] buffer) {}

        @Override
        public void onEndOfSpeech() {}

        @Override
        public void onError(int error) {
            if (!stale()) finishListening(null, errorCode(error));
        }

        @Override
        public void onResults(Bundle results) {
            if (!stale()) finishListening(results.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION), null);
        }

        @Override
        public void onPartialResults(Bundle partial) {
            if (stale()) return;
            ArrayList<String> texts = partial.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
            if (texts == null || texts.isEmpty() || texts.get(0) == null || texts.get(0).isEmpty()) return;
            lastPartial = texts.get(0);
            JSObject data = new JSObject();
            data.put("text", lastPartial);
            notifyListeners("partial", data);
        }

        @Override
        public void onEvent(int type, Bundle params) {}
    }

    private static String errorCode(int error) {
        switch (error) {
            case SpeechRecognizer.ERROR_NO_MATCH:
            case SpeechRecognizer.ERROR_SPEECH_TIMEOUT:
                return "NO_SPEECH";
            case SpeechRecognizer.ERROR_NETWORK:
            case SpeechRecognizer.ERROR_NETWORK_TIMEOUT:
            case SpeechRecognizer.ERROR_SERVER:
                return "NETWORK";
            case SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS:
                return "MIC_DENIED";
            case SpeechRecognizer.ERROR_LANGUAGE_NOT_SUPPORTED:
            case SpeechRecognizer.ERROR_LANGUAGE_UNAVAILABLE:
                return "LANG_UNAVAILABLE";
            default:
                return "RECOGNIZER_ERROR_" + error;
        }
    }

    // ---- Settings shortcuts ----

    @PluginMethod
    public void openAppSettings(PluginCall call) {
        Uri uri = Uri.fromParts("package", getContext().getPackageName(), null);
        open(call, new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, uri));
    }

    @PluginMethod
    public void openVoiceSettings(PluginCall call) {
        open(call, new Intent("com.android.settings.TTS_SETTINGS"));
    }

    private void open(PluginCall call, Intent intent) {
        try {
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(intent);
            call.resolve();
        } catch (Exception e) {
            call.reject("Could not open settings", "NO_SETTINGS");
        }
    }

    // ---- Lifecycle ----

    /** Never keep the microphone or the voice running in the background. */
    @Override
    protected void handleOnPause() {
        super.handleOnPause();
        cancelCurrent();
        silence();
    }

    @Override
    protected void handleOnDestroy() {
        cancelCurrent();
        silence();
        if (tts != null) {
            tts.shutdown();
            tts = null;
            ttsReady = null;
        }
        super.handleOnDestroy();
    }
}
