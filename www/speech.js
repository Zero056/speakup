/* One interface over the phone's speech services, with a browser fallback for development. */
(function () {
  if (window.Capacitor.isNativePlatform()) {
    window.Speech = window.Capacitor.registerPlugin('Speech');
    return;
  }

  const fail = (code) => Object.assign(new Error(code), { code });
  const listeners = { partial: [], level: [] };
  let rec = null;
  let cancelled = false;

  window.Speech = {
    addListener(name, fn) { listeners[name].push(fn); },
    speak({ text, lang, rate }) {
      return new Promise((resolve, reject) => {
        if (!window.speechSynthesis) return reject(fail('NO_TTS'));
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = lang;
        u.rate = rate;
        u.onend = () => resolve();
        u.onerror = (e) => (/interrupted|canceled/.test(e.error) ? resolve() : reject(fail('TTS_FAILED')));
        speechSynthesis.speak(u);
      });
    },
    async stopSpeaking() { if (window.speechSynthesis) speechSynthesis.cancel(); },
    listen({ lang }) {
      const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      return new Promise((resolve, reject) => {
        if (!Recognition) return reject(fail('NO_RECOGNIZER'));
        rec = new Recognition();
        cancelled = false;
        let final = null, error = 'NO_SPEECH';
        rec.lang = lang;
        rec.interimResults = true;
        rec.maxAlternatives = 3;
        rec.onresult = (e) => {
          const r = e.results[e.results.length - 1];
          if (r.isFinal) final = Array.from(r, (a) => a.transcript);
          else listeners.partial.forEach((fn) => fn({ text: r[0].transcript }));
        };
        rec.onerror = (e) => {
          error = { 'not-allowed': 'MIC_DENIED', network: 'NETWORK', 'language-not-supported': 'LANG_UNAVAILABLE' }[e.error] || 'NO_SPEECH';
        };
        rec.onend = () => {
          rec = null;
          if (cancelled) resolve({ cancelled: true, alternatives: [] });
          else if (final) resolve({ cancelled: false, alternatives: final });
          else reject(fail(error));
        };
        rec.start();
      });
    },
    async stopListening() { if (rec) rec.stop(); },
    async cancelListening() { if (rec) { cancelled = true; rec.abort(); } },
    async openAppSettings() {},
    async openVoiceSettings() {},
  };
})();
