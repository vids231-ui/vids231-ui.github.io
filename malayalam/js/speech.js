(function (global) {
  const Speech = {
    ready: false,
    malayalamVoice: null,
    recognition: null,
    note: "Looking for a Malayalam voice…",
  };

  function pickVoice() {
    const voices = global.speechSynthesis ? global.speechSynthesis.getVoices() : [];
    const ml = voices.find((v) => /^ml([-_]|$)/i.test(v.lang))
      || voices.find((v) => /malayalam/i.test(v.name));
    Speech.malayalamVoice = ml || null;
    Speech.ready = true;
    Speech.note = ml
      ? "Malayalam voice is ready. Tap the speaker to listen."
      : "No Malayalam voice on this device. Use the big pronunciation letters, and say the words out loud.";
    return ml;
  }

  Speech.init = function init() {
    if (!global.speechSynthesis) {
      Speech.ready = true;
      Speech.note = "This browser cannot play speech. Use the pronunciation letters and say the words out loud.";
      return;
    }
    pickVoice();
    global.speechSynthesis.addEventListener("voiceschanged", () => {
      pickVoice();
      if (typeof Speech.onVoices === "function") Speech.onVoices();
    });
  };

  Speech.speak = function speak(text, opts) {
    const options = opts || {};
    if (!text) return Promise.resolve(false);
    if (!global.speechSynthesis) return Promise.resolve(false);
    global.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "ml-IN";
    utter.rate = options.rate || 0.86;
    utter.pitch = options.pitch || 1.05;
    if (Speech.malayalamVoice) utter.voice = Speech.malayalamVoice;
    return new Promise((resolve) => {
      utter.onend = () => resolve(true);
      utter.onerror = () => resolve(false);
      global.speechSynthesis.speak(utter);
    });
  };

  Speech.stop = function stop() {
    if (global.speechSynthesis) global.speechSynthesis.cancel();
    if (Speech.recognition) {
      try { Speech.recognition.stop(); } catch (err) { /* ignore */ }
    }
  };

  Speech.canListen = function canListen() {
    return Boolean(global.SpeechRecognition || global.webkitSpeechRecognition);
  };

  Speech.listenOnce = function listenOnce() {
    const Ctor = global.SpeechRecognition || global.webkitSpeechRecognition;
    if (!Ctor) return Promise.resolve({ ok: false, reason: "unsupported" });
    return new Promise((resolve) => {
      const rec = new Ctor();
      Speech.recognition = rec;
      rec.lang = "ml-IN";
      rec.interimResults = false;
      rec.maxAlternatives = 3;
      let done = false;
      const finish = (result) => {
        if (done) return;
        done = true;
        Speech.recognition = null;
        resolve(result);
      };
      rec.onresult = (event) => {
        const said = Array.from(event.results[0] || []).map((alt) => alt.transcript).join(" ");
        finish({ ok: true, said });
      };
      rec.onerror = () => finish({ ok: false, reason: "error" });
      rec.onend = () => finish({ ok: false, reason: "ended" });
      try {
        rec.start();
      } catch (err) {
        finish({ ok: false, reason: "error" });
      }
      setTimeout(() => {
        try { rec.stop(); } catch (err) { /* ignore */ }
      }, 6000);
    });
  };

  global.MalayalamSpeech = Speech;
})(window);
