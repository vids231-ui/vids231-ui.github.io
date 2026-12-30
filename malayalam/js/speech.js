(function (global) {
  const Speech = {
    ready: false,
    unlocked: false,
    unlocking: null,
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

  function withTimeout(promise, ms, fallback) {
    return new Promise((resolve) => {
      let done = false;
      const finish = (value) => {
        if (done) return;
        done = true;
        resolve(value);
      };
      Promise.resolve(promise).then(finish, () => finish(fallback));
      setTimeout(() => finish(fallback), ms);
    });
  }

  Speech.init = function init() {
    Speech.player = new Audio();
    Speech.player.preload = "auto";
    Speech.player.playsInline = true;
    Speech.player.setAttribute("playsinline", "true");
    Speech.player.setAttribute("webkit-playsinline", "true");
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
    if (Speech.unlocking) return Speech.unlocking;
    const audio = Speech.player || new Audio();
    audio.muted = false;
    audio.volume = 1;
    const silent = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
    audio.src = silent;
    Speech.unlocking = withTimeout(audio.play(), 700, false).then((started) => {
      Speech.unlocking = null;
      if (started === false) return false;
      Speech.unlocked = true;
      try { audio.pause(); } catch (err) { /* ignore */ }
      return true;
    });
    return Speech.unlocking;
  };

  Speech.clipUrl = function clipUrl(text) {
    return Speech.manifest[keyFor(text)] || null;
  };

  function waitForClip(audio, rate) {
    return new Promise((resolve) => {
      let settled = false;
      const finish = (ok) => {
        if (settled) return;
        settled = true;
        audio.removeEventListener("ended", onEnded);
        audio.removeEventListener("error", onError);
        audio.removeEventListener("pause", onPause);
        resolve(ok);
      };
      const onEnded = () => finish(true);
      const onError = () => finish(false);
      const onPause = () => {
        if (audio.ended || audio.currentTime === 0) finish(true);
      };
      audio.addEventListener("ended", onEnded);
      audio.addEventListener("error", onError);
      audio.addEventListener("pause", onPause);
      const duration = Number(audio.duration);
      const ms = Number.isFinite(duration) && duration > 0
        ? Math.min(12000, Math.max(1800, (duration / Math.max(rate, 0.5)) * 1000 + 900))
        : 8000;
      setTimeout(() => finish(true), ms);
    });
  }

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
      return withTimeout(audio.play(), 1200, false).then((started) => {
        if (started === false) return Speech.speakFallback(text, rate);
        return waitForClip(audio, rate);
      }).catch(() => Speech.speakFallback(text, rate));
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
      let done = false;
      const finish = (ok) => {
        if (done) return;
        done = true;
        resolve(ok);
      };
      utter.onend = () => finish(true);
      utter.onerror = () => finish(false);
      try {
        global.speechSynthesis.speak(utter);
      } catch (err) {
        finish(false);
        return;
      }
      setTimeout(() => finish(false), 8000);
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
    const stream = await withTimeout(
      navigator.mediaDevices.getUserMedia({ audio: true }),
      20000,
      null
    );
    if (!stream) return { ok: false, reason: "denied" };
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
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        try { recorder.stream.getTracks().forEach((track) => track.stop()); } catch (err) { /* ignore */ }
        if (Speech.chunks.length) {
          if (Speech.recordingUrl) URL.revokeObjectURL(Speech.recordingUrl);
          const blob = new Blob(Speech.chunks, { type: recorder.mimeType || "audio/webm" });
          Speech.recordingUrl = URL.createObjectURL(blob);
        }
        Speech.recorder = null;
        resolve(Speech.recordingUrl);
      };
      recorder.onstop = finish;
      try { recorder.stop(); } catch (err) { finish(); }
      setTimeout(finish, 1500);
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
    return withTimeout(audio.play(), 1200, false).then((started) => started !== false);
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
      setTimeout(() => finish({ ok: false, reason: "timeout" }), 7500);
    });
  };

  global.MalayalamSpeech = Speech;
})(window);
