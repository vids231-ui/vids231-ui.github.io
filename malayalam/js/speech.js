(function (global) {
  const Speech = {
    ready: false,
    unlocked: false,
    manifest: {},
    malayalamVoice: null,
    recognition: null,
    player: null,
    recorder: null,
    chunks: [],
    recordingUrl: null,
    note: "Tap Hear it first to listen. On iPhone, turn off silent mode if you hear nothing.",
  };

  function keyFor(text) {
    return String(text || "").trim();
  }

  Speech.init = function init() {
    Speech.player = new Audio();
    Speech.player.preload = "auto";
    Speech.player.playsInline = true;
    fetch("audio/manifest.json")
      .then((res) => (res.ok ? res.json() : {}))
      .then((data) => {
        Speech.manifest = data || {};
        Speech.ready = true;
        Speech.note = Object.keys(Speech.manifest).length
          ? "Tap the speaker to hear Malayalam. On iPhone, turn off silent mode if you hear nothing."
          : "Audio clips are missing. Use the help letters and say the words out loud.";
        if (typeof Speech.onReady === "function") Speech.onReady();
      })
      .catch(() => {
        Speech.ready = true;
      });

    if (global.speechSynthesis) {
      const pick = () => {
        const voices = global.speechSynthesis.getVoices();
        Speech.malayalamVoice = voices.find((v) => /^ml([-_]|$)/i.test(v.lang))
          || voices.find((v) => /malayalam/i.test(v.name))
          || null;
      };
      pick();
      global.speechSynthesis.addEventListener("voiceschanged", pick);
    }

    const unlock = () => Speech.unlock();
    ["pointerdown", "touchstart", "keydown"].forEach((evt) => {
      global.addEventListener(evt, unlock, { once: true, passive: true });
    });
  };

  Speech.unlock = function unlock() {
    if (Speech.unlocked) return Promise.resolve(true);
    const audio = Speech.player || new Audio();
    audio.muted = false;
    audio.volume = 1;
    const silent = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
    audio.src = silent;
    return audio.play().then(() => {
      Speech.unlocked = true;
      audio.pause();
      return true;
    }).catch(() => false);
  };

  Speech.clipUrl = function clipUrl(text) {
    return Speech.manifest[keyFor(text)] || null;
  };

  Speech.speak = function speak(text, opts) {
    const options = opts || {};
    const rate = options.rate || 1;
    if (!text) return Promise.resolve(false);
    Speech.stopPlayback();
    const url = Speech.clipUrl(text);
    if (url) {
      const audio = Speech.player;
      audio.src = url;
      audio.muted = false;
      audio.volume = 1;
      audio.playbackRate = rate;
      return audio.play().then(() => new Promise((resolve) => {
        const done = () => {
          audio.removeEventListener("ended", done);
          audio.removeEventListener("pause", done);
          resolve(true);
        };
        audio.addEventListener("ended", done);
        audio.addEventListener("pause", done);
      })).catch(() => Speech.speakFallback(text, rate));
    }
    return Speech.speakFallback(text, rate);
  };

  Speech.speakFallback = function speakFallback(text, rate) {
    if (!global.speechSynthesis) return Promise.resolve(false);
    global.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "ml-IN";
    utter.rate = Math.max(0.6, (rate || 1) * 0.86);
    if (Speech.malayalamVoice) utter.voice = Speech.malayalamVoice;
    return new Promise((resolve) => {
      utter.onend = () => resolve(true);
      utter.onerror = () => resolve(false);
      global.speechSynthesis.speak(utter);
    });
  };

  Speech.speakChunks = async function speakChunks(parts, opts) {
    const options = opts || {};
    for (const part of parts) {
      await Speech.speak(part, options);
      await new Promise((resolve) => setTimeout(resolve, 280));
    }
    return true;
  };

  Speech.stopPlayback = function stopPlayback() {
    if (Speech.player) {
      Speech.player.pause();
      try { Speech.player.currentTime = 0; } catch (err) { /* ignore */ }
    }
    if (global.speechSynthesis) global.speechSynthesis.cancel();
  };

  Speech.stop = function stop() {
    Speech.stopPlayback();
    Speech.stopRecording();
    if (Speech.recognition) {
      try { Speech.recognition.stop(); } catch (err) { /* ignore */ }
    }
  };

  Speech.canRecord = function canRecord() {
    return Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && global.MediaRecorder);
  };

  Speech.startRecording = async function startRecording() {
    if (!Speech.canRecord()) return { ok: false, reason: "unsupported" };
    Speech.stopPlayback();
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mime = MediaRecorder.isTypeSupported("audio/mp4")
      ? "audio/mp4"
      : (MediaRecorder.isTypeSupported("audio/webm") ? "audio/webm" : "");
    const recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
    Speech.chunks = [];
    Speech.recorder = recorder;
    recorder.ondataavailable = (event) => {
      if (event.data && event.data.size) Speech.chunks.push(event.data);
    };
    recorder.start();
    return { ok: true };
  };

  Speech.stopRecording = function stopRecording() {
    return new Promise((resolve) => {
      const recorder = Speech.recorder;
      if (!recorder || recorder.state === "inactive") {
        resolve(Speech.recordingUrl);
        return;
      }
      recorder.onstop = () => {
        recorder.stream.getTracks().forEach((track) => track.stop());
        if (Speech.recordingUrl) URL.revokeObjectURL(Speech.recordingUrl);
        const blob = new Blob(Speech.chunks, { type: recorder.mimeType || "audio/webm" });
        Speech.recordingUrl = URL.createObjectURL(blob);
        Speech.recorder = null;
        resolve(Speech.recordingUrl);
      };
      recorder.stop();
    });
  };

  Speech.playRecording = function playRecording() {
    if (!Speech.recordingUrl) return Promise.resolve(false);
    Speech.stopPlayback();
    const audio = Speech.player;
    audio.src = Speech.recordingUrl;
    audio.playbackRate = 1;
    audio.muted = false;
    audio.volume = 1;
    return audio.play().then(() => true).catch(() => false);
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
      try { rec.start(); } catch (err) { finish({ ok: false, reason: "error" }); }
      setTimeout(() => { try { rec.stop(); } catch (err) { /* ignore */ } }, 6000);
    });
  };

  global.MalayalamSpeech = Speech;
})(window);
