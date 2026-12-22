# SpeakUp – English Practice

An Android app for Arabic speakers who want to practise **speaking** English and Spanish. The interface is in Arabic.

- **Sentences:** 80 everyday sentences in 10 situations. Listen, say it, and see which words were understood.
- **Conversations:** 6 role plays (café, hotel, doctor, job interview and more) where your spoken reply decides what happens next.
- **Free speaking:** answer an open question and get your transcript, word count and speed.
- **Progress:** daily goal, streak, weekly chart and a review list of weak sentences.
- **From memory mode:** hides the text and shows only the Arabic meaning.

Every line is available in both languages.

## How scoring works

The phone's speech recognizer writes down what it heard, and the app compares that with the sentence word by word. The score shows how well you were *understood*; it is not a phonetic analysis of your accent.

The app has no server or account, and progress is stored on the phone. Recognition is done by the phone's speech service (usually Google's), which may send audio to its provider and usually needs an internet connection.

## Build

Needs Node, JDK 21 and the Android SDK (platform 37).

```
npm install
npm test
npx cap sync android
cd android
gradlew assembleDebug
```

The APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`.

## Code

| Path | What it is |
| --- | --- |
| `www/content.js` | Sentences, conversations and questions, each as `[Arabic, English, Spanish]` |
| `www/core.js` | Scoring, reply matching and streaks (no UI; covered by `test/`) |
| `www/app.js` | Screens |
| `www/speech.js` | Speech interface, with a browser fallback for development |
| `android/.../SpeechPlugin.java` | Android text-to-speech and speech recognition |

Fonts: Alexandria and Bricolage Grotesque, under the SIL Open Font License (`www/fonts`).
