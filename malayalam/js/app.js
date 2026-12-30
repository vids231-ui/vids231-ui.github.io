(function () {
  const course = window.MALAYALAM_COURSE;
  const speech = window.MalayalamSpeech;
  const storeApi = window.MalayalamStore;
  const app = document.getElementById("app");
  const confettiEl = document.getElementById("confetti");

  let store = storeApi.load();
  let view = { name: "home" };
  let play = null;

  speech.init();
  speech.onReady = function () {
    if (view.name === "home" || view.name === "map") render({ scroll: false });
  };

  function save() { storeApi.save(store); }

  function chapterList() {
    return course.order.map((id) => course.chapters[id]);
  }

  function isUnlocked(id) {
    const idx = course.order.indexOf(id);
    if (idx <= 0) return true;
    return Boolean(store.completed[course.order[idx - 1]]);
  }

  function worldUnlocked(world) {
    return isUnlocked(world.chapterIds[0]);
  }

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function chunksOf(ml) {
    return String(ml || "").replace(/[?!.,]/g, " ").split(/\s+/).filter(Boolean);
  }

  function expandChapter(chapter) {
    const scenes = (chapter.scenes || []).slice();
    if (chapter.kind === "review") {
      const pool = [];
      (chapter.reviewOf || []).forEach((id) => {
        (course.chapters[id].lines || []).forEach((line) => pool.push(line));
      });
      shuffle(pool).slice(0, 5).forEach((line) => scenes.push({ type: "repeat", ...line }));
    }
    return scenes;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }

  function whoMeta(who) {
    if (who === "appu") return course.friend;
    if (who === "ammumma") return { name: "Ammumma", emoji: "👵" };
    return course.guide;
  }

  function progressBar(current, total) {
    const pct = Math.round((current / total) * 100);
    return `<div class="progress" aria-hidden="true"><span style="width:${pct}%"></span></div>
      <p class="progress-label">${current} / ${total}</p>`;
  }

  function targetLine(scene) {
    if (!scene) return null;
    if (scene.type === "repeat") return scene;
    if (scene.type === "ask") return scene.reply;
    if (scene.type === "sayline") return scene.line;
    if (scene.type === "prompt") return scene.model;
    if (scene.type === "buildsay") return scene.line;
    if (scene.type === "roleplay") {
      const turn = scene.turns[play.turnIndex || 0];
      return turn ? turn.sayBack : null;
    }
    return null;
  }

  function render(opts) {
    const options = opts || {};
    if (view.name === "home") renderHome();
    else if (view.name === "map") renderMap();
    else if (view.name === "stickers") renderStickers();
    else if (view.name === "play") renderPlay();
    else if (view.name === "win") renderWin();
    else renderHome();
    if (options.scroll !== false) window.scrollTo(0, 0);
  }

  function renderHome() {
    const done = Object.keys(store.completed).length;
    app.innerHTML = `
      <main class="screen home">
        <div class="hero-card">
          <p class="eyebrow">Listen · Speak · Play</p>
          <h1>Thatha Talk</h1>
          <p class="lead">You already understand Malayalam. This adventure helps you say it out loud, with Thatha and Appu cheering you on.</p>
          <div class="hero-pals" aria-hidden="true"><span>🦜</span><span>🐘</span><span>🌴</span></div>
          <label class="name-label" for="player-name">What should we call you?</label>
          <input id="player-name" class="name-input" maxlength="20" placeholder="Your name" value="${escapeAttr(store.playerName)}">
          <button type="button" class="btn primary huge" data-action="start">${done ? "Continue adventure" : "Start adventure"}</button>
          <button type="button" class="btn ghost" data-action="stickers">Sticker book · ${store.stickers.length}</button>
          <p class="voice-note">${escapeHtml(speech.note)}</p>
        </div>
      </main>`;
  }

  function renderMap() {
    const name = store.playerName || "friend";
    app.innerHTML = `
      <main class="screen map">
        <header class="topbar">
          <button type="button" class="icon-btn" data-action="home" aria-label="Home">🏠</button>
          <div>
            <h1>Hi, ${escapeHtml(name)}!</h1>
            <p>${course.storyCount} speaking stories · 5 review games · ${store.stickers.length} ${store.stickers.length === 1 ? "sticker" : "stickers"}</p>
          </div>
          <button type="button" class="icon-btn" data-action="stickers" aria-label="Sticker book">📒</button>
        </header>
        <p class="voice-note slim">${escapeHtml(speech.note)}</p>
        ${course.worlds.map((world) => renderWorld(world)).join("")}
        <button type="button" class="btn ghost tiny-reset" data-action="reset">Start over</button>
      </main>`;
  }

  function renderWorld(world) {
    const open = worldUnlocked(world);
    return `
      <section class="world ${open ? "" : "locked"}" style="--world:${world.color}">
        <header class="world-head">
          <span class="world-emoji">${world.emoji}</span>
          <div>
            <h2>${escapeHtml(world.title)}</h2>
            <p>${escapeHtml(world.blurb)}</p>
          </div>
          ${open ? "" : "<span class='lock'>🔒</span>"}
        </header>
        <div class="chapter-grid">
          ${world.chapterIds.map((id) => renderChapterTile(id, open)).join("")}
        </div>
      </section>`;
  }

  function renderChapterTile(id, worldOpen) {
    const ch = course.chapters[id];
    const unlocked = worldOpen && isUnlocked(id);
    const done = Boolean(store.completed[id]);
    const stars = store.stars[id] || 0;
    return `
      <button type="button" class="chapter-tile ${ch.kind} ${done ? "done" : ""} ${unlocked ? "" : "locked"}"
        data-action="open-chapter" data-id="${id}" ${unlocked ? "" : "disabled"}>
        <span class="tile-kicker">${ch.kind === "review" ? "Speaking review" : "Speaking story"} · ${ch.minutes} min</span>
        <strong>${escapeHtml(ch.title)}</strong>
        <span class="tile-meta">${done ? "★".repeat(stars) : unlocked ? "Play" : "Locked"}</span>
      </button>`;
  }

  function renderStickers() {
    const all = chapterList();
    app.innerHTML = `
      <main class="screen stickers">
        <header class="topbar">
          <button type="button" class="icon-btn" data-action="map" aria-label="Back to map">🗺️</button>
          <div>
            <h1>Sticker book</h1>
            <p>${store.stickers.length} of ${all.length} collected</p>
          </div>
          <button type="button" class="icon-btn" data-action="home" aria-label="Home">🏠</button>
        </header>
        <div class="sticker-grid">
          ${all.map((ch) => {
            const got = store.stickers.includes(ch.id);
            return `<div class="sticker ${got ? "got" : "missing"}">
              <span>${got ? ch.sticker.emoji : "❔"}</span>
              <strong>${got ? escapeHtml(ch.sticker.name) : "Keep speaking"}</strong>
            </div>`;
          }).join("")}
        </div>
      </main>`;
  }

  function startChapter(id) {
    const chapter = course.chapters[id];
    if (!chapter || !isUnlocked(id)) return;
    play = {
      id,
      chapter,
      scenes: expandChapter(chapter),
      index: 0,
      hint: 0,
      helpOpen: false,
      turnIndex: 0,
      built: [],
      builtDone: false,
      recording: false,
      feedback: "",
    };
    store.lastId = id;
    store.lastScene = 0;
    save();
    view = { name: "play" };
    render();
  }

  function currentScene() { return play.scenes[play.index]; }

  function nextLabel(scene) {
    if (!scene) return "Next";
    if (scene.type === "buildsay" && !play.builtDone) return "Next";
    if (["repeat", "ask", "sayline", "prompt", "roleplay", "buildsay"].includes(scene.type)) {
      return "I said it!";
    }
    return "Next";
  }

  function renderNavDock(scene) {
    return `
      <nav class="nav-dock" aria-label="Lesson controls">
        <button type="button" class="btn ghost huge" data-action="back">Back</button>
        <button type="button" class="btn primary huge" data-action="next">${nextLabel(scene)}</button>
      </nav>`;
  }

  function renderPlay() {
    const scene = currentScene();
    const ch = play.chapter;
    app.innerHTML = `
      <main class="screen play">
        <header class="topbar play-top">
          <button type="button" class="icon-btn" data-action="home" aria-label="Home">🏠</button>
          <button type="button" class="icon-btn" data-action="map" aria-label="Map">🗺️</button>
          <div>
            <h1>${escapeHtml(ch.title)}</h1>
            ${progressBar(play.index + 1, play.scenes.length)}
          </div>
        </header>
        <section class="stage" data-scene="${scene.type}">
          ${renderScene(scene)}
        </section>
        ${renderNavDock(scene)}
      </main>`;
  }

  function renderScene(scene) {
    if (scene.type === "story") return renderStory(scene);
    if (scene.type === "warmup") return renderWarmup(scene);
    if (scene.type === "buildsay" && !play.builtDone) return renderBuild(scene);
    if (["repeat", "ask", "sayline", "prompt", "roleplay", "buildsay"].includes(scene.type)) {
      return renderSpeak(scene);
    }
    return "<p>Keep going!</p>";
  }

  function feedbackHtml() {
    if (!play || !play.feedback) return `<p class="feedback" id="feedback" hidden></p>`;
    return `<p class="feedback ok" id="feedback">${escapeHtml(play.feedback)}</p>`;
  }

  function renderStory(scene) {
    const who = whoMeta(scene.who);
    return `
      <article class="story-card">
        <div class="who"><span>${who.emoji}</span><strong>${who.name}</strong></div>
        <p class="story-en">${escapeHtml(scene.en)}</p>
        ${scene.ml ? `<p class="ml big">${escapeHtml(scene.ml)}</p>
          <button type="button" class="btn secondary huge" data-action="hear" data-text="${escapeAttr(scene.ml)}">🔊 Hear it</button>
          <button type="button" class="btn ghost" data-action="hear-slow" data-text="${escapeAttr(scene.ml)}">🐢 Hear it slowly</button>` : ""}
      </article>`;
  }

  function renderWarmup(scene) {
    return `
      <div class="quiz">
        <h2>${escapeHtml(scene.prompt)}</h2>
        <button type="button" class="btn secondary" data-action="hear" data-text="${escapeAttr(scene.speak)}">🔊 Hear it first</button>
        <div class="quiz-grid">
          ${scene.options.map((opt) => `
            <button type="button" class="quiz-btn" data-action="warmup" data-correct="${opt.correct ? "1" : "0"}">
              <span class="pic">${opt.pic}</span><span>${escapeHtml(opt.label)}</span>
            </button>`).join("")}
        </div>
        ${feedbackHtml()}
      </div>`;
  }

  function renderBuild(scene) {
    return `
      <div class="build">
        <h2>Build the sentence, then say it</h2>
        <p class="en-prompt">${escapeHtml(scene.en)}</p>
        <div class="build-tray">
          ${play.built.map((key) => `<span class="tile used">${escapeHtml(key.split(":").slice(1).join(":"))}</span>`).join("") || "<span class='placeholder'>Your sentence</span>"}
        </div>
        <div class="tile-bank">
          ${scene.tiles.map((tile, idx) => {
            const key = idx + ":" + tile;
            if (play.built.includes(key)) return "";
            return `<button type="button" class="tile" data-action="tile" data-key="${escapeAttr(key)}">${escapeHtml(tile)}</button>`;
          }).join("")}
        </div>
        <div class="row-btns">
          <button type="button" class="btn ghost" data-action="clear-build">Clear</button>
          <button type="button" class="btn secondary" data-action="check-build">Now say it</button>
        </div>
        ${feedbackHtml()}
      </div>`;
  }

  function renderSpeak(scene) {
    const line = targetLine(scene);
    const who = whoMeta(scene.who || (scene.turns && scene.turns[play.turnIndex] && scene.turns[play.turnIndex].who));
    const hearPrompt = scene.type === "ask" ? scene.prompt : (scene.type === "roleplay" ? scene.turns[play.turnIndex].hear : null);
    const parts = chunksOf(line.ml);
    const long = parts.length >= 3;
    return `
      <div class="say-scene">
        <div class="who"><span>${who.emoji}</span><strong>${who.name}</strong></div>
        ${scene.type === "repeat" ? "<h2>Listen, then your turn</h2>" : ""}
        ${scene.type === "ask" ? "<h2>Answer out loud</h2>" : ""}
        ${scene.type === "sayline" ? `<h2>Say this to keep the story going</h2><p class="story-en">${escapeHtml(scene.en)}</p>` : ""}
        ${scene.type === "prompt" ? `<h2>Your turn to talk</h2><p class="story-en">${escapeHtml(scene.en)}</p>` : ""}
        ${scene.type === "roleplay" ? `<h2>${escapeHtml(scene.title)}</h2>` : ""}
        ${hearPrompt ? `<p class="ml big">${escapeHtml(hearPrompt.ml)}</p>
          <button type="button" class="btn secondary" data-action="hear" data-text="${escapeAttr(hearPrompt.ml)}">🔊 Hear the question</button>` : ""}
        <p class="try-first">Try saying it first. Help is one tap away.</p>
        <button type="button" class="btn secondary huge" data-action="hear" data-text="${escapeAttr(line.ml)}">🔊 Hear it first</button>
        <button type="button" class="btn ghost" data-action="hear-slow" data-text="${escapeAttr(line.ml)}">🐢 Hear it slowly</button>
        ${long ? `<div class="chunk-box">
          <p>Long sentence? Say the last piece first, then add more.</p>
          <button type="button" class="btn ghost" data-action="back-chunk" data-count="1">Say the last piece</button>
          <button type="button" class="btn ghost" data-action="back-chunk" data-count="2">Say the last two pieces</button>
          <button type="button" class="btn ghost" data-action="chunks">Then say the whole sentence</button>
        </div>` : ""}
        <button type="button" class="btn secondary huge" data-action="with-appu" data-text="${escapeAttr(line.ml)}">🐘 Say it with Appu</button>
        ${speech.canRecord()
          ? `<button type="button" class="btn secondary huge" data-action="record">${play.recording ? "⏹ Stop recording" : "🎤 Record my voice"}</button>
             <button type="button" class="btn ghost" data-action="play-mine">▶️ Play my voice</button>`
          : `<p class="hint">Recording is not available here. You can still say it out loud.</p>`}
        ${speech.canListen() ? `<button type="button" class="btn ghost" data-action="listen-me">Optional: check with mic</button>` : ""}
        <button type="button" class="btn ghost" data-action="toggle-help">Need a hint?</button>
        ${play.helpOpen ? renderHints(line, parts) : ""}
        ${feedbackHtml()}
      </div>`;
  }

  function renderHints(line, parts) {
    const first = parts[0] || line.ml;
    return `
      <div class="hint-ladder">
        <p>Hints never take away stars.</p>
        <button type="button" class="btn ghost" data-action="hint" data-level="1">Hint 1 · first word</button>
        <button type="button" class="btn ghost" data-action="hint" data-level="2">Hint 2 · slow pieces</button>
        <button type="button" class="btn ghost" data-action="hint" data-level="3">Hint 3 · read along</button>
        ${play.hint >= 1 ? `<p class="hint-show">Start with: <strong class="ml">${escapeHtml(first)}</strong></p>` : ""}
        ${play.hint >= 3 ? `<p class="ml big">${escapeHtml(line.ml)}</p><p class="say">${escapeHtml(line.say)}</p><p class="en">${escapeHtml(line.en)}</p>${line.fa ? `<p class="fa" lang="fa">${escapeHtml(line.fa)}</p>` : ""}` : ""}
      </div>`;
  }

  function renderWin() {
    const ch = play.chapter;
    const nextId = course.order[course.order.indexOf(play.id) + 1];
    app.innerHTML = `
      <main class="screen win">
        <header class="topbar win-top">
          <button type="button" class="icon-btn" data-action="home" aria-label="Home">🏠</button>
          <button type="button" class="icon-btn" data-action="map" aria-label="Map">🗺️</button>
          <div>
            <h1>You spoke it!</h1>
            <p>${escapeHtml(ch.title)}</p>
          </div>
        </header>
        <div class="win-card">
          <p class="eyebrow">You spoke it!</p>
          <div class="win-sticker">${ch.sticker.emoji}</div>
          <h1>${escapeHtml(ch.sticker.name)}</h1>
          <p class="stars">★★★</p>
          <p>You finished <strong>${escapeHtml(ch.title)}</strong>.</p>
          <button type="button" class="btn primary huge" data-action="${nextId ? "open-chapter" : "map"}" data-id="${nextId || ""}">
            ${nextId ? "Next adventure" : "Back to map"}
          </button>
          <button type="button" class="btn ghost" data-action="stickers">See sticker book</button>
        </div>
        <nav class="nav-dock" aria-label="After lesson">
          <button type="button" class="btn ghost huge" data-action="map">Map</button>
          <button type="button" class="btn primary huge" data-action="${nextId ? "open-chapter" : "home"}" data-id="${nextId || ""}">
            ${nextId ? "Next" : "Home"}
          </button>
        </nav>
      </main>`;
    burst();
  }

  function resetSceneState() {
    play.hint = 0;
    play.helpOpen = false;
    play.turnIndex = 0;
    play.built = [];
    play.builtDone = false;
    play.recording = false;
    play.feedback = "";
  }

  function goNext() {
    if (play.index >= play.scenes.length - 1) {
      finishChapter();
      return;
    }
    play.index += 1;
    resetSceneState();
    store.lastScene = play.index;
    save();
    render();
  }

  function goForward() {
    const scene = currentScene();
    if (!scene) return;
    if (scene.type === "buildsay" && !play.builtDone) {
      play.builtDone = true;
      play.feedback = "";
      render();
      return;
    }
    if (scene.type === "roleplay" && play.turnIndex < scene.turns.length - 1) {
      play.turnIndex += 1;
      play.hint = 0;
      play.helpOpen = false;
      play.feedback = "Lovely. Next line!";
      render();
      return;
    }
    goNext();
  }

  function goBack() {
    const scene = currentScene();
    if (scene && scene.type === "roleplay" && play.turnIndex > 0) {
      play.turnIndex -= 1;
      play.hint = 0;
      play.helpOpen = false;
      play.feedback = "";
      render();
      return;
    }
    if (scene && scene.type === "buildsay" && play.builtDone) {
      play.builtDone = false;
      play.feedback = "";
      render();
      return;
    }
    if (play.index <= 0) {
      speech.stop();
      view = { name: "map" };
      render();
      return;
    }
    play.index -= 1;
    resetSceneState();
    store.lastScene = play.index;
    save();
    render();
  }

  function finishChapter() {
    store.completed[play.id] = true;
    store.stars[play.id] = 3;
    if (!store.stickers.includes(play.id)) store.stickers.push(play.id);
    store.lastScene = 0;
    save();
    view = { name: "win" };
    render();
  }

  function burst() {
    confettiEl.innerHTML = "";
    for (let i = 0; i < 28; i += 1) {
      const bit = document.createElement("span");
      bit.style.left = Math.random() * 100 + "%";
      bit.style.background = ["#f59e0b", "#ef4444", "#10b981", "#3b82f6", "#a855f7"][i % 5];
      bit.style.animationDelay = Math.random() * 0.4 + "s";
      confettiEl.appendChild(bit);
    }
    setTimeout(() => { confettiEl.innerHTML = ""; }, 1800);
  }

  function showFeedback(text) {
    if (play) play.feedback = text;
    const el = document.getElementById("feedback");
    if (!el) return;
    el.hidden = false;
    el.className = "feedback ok";
    el.textContent = text;
  }

  function goHome() {
    speech.stop();
    view = { name: "home" };
    render();
  }

  function goMap() {
    speech.stop();
    view = { name: "map" };
    render();
  }

  app.addEventListener("click", async (event) => {
    speech.unlock();
    const btn = event.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.getAttribute("data-action");

    if (action === "start") {
      const input = document.getElementById("player-name");
      store.playerName = (input && input.value.trim()) || store.playerName;
      save();
      view = { name: "map" };
      render();
      return;
    }
    if (action === "home") { goHome(); return; }
    if (action === "map") { goMap(); return; }
    if (action === "stickers") { view = { name: "stickers" }; render(); return; }
    if (action === "reset") {
      if (confirm("Start the adventure over? Stickers will hide until you earn them again.")) {
        store = storeApi.reset();
        view = { name: "home" };
        render();
      }
      return;
    }
    if (action === "open-chapter") {
      const id = btn.getAttribute("data-id");
      if (id) startChapter(id);
      return;
    }
    if (action === "next" || action === "said-it") { goForward(); return; }
    if (action === "back") { goBack(); return; }

    if (action === "hear") {
      await speech.speak(btn.getAttribute("data-text"));
      return;
    }
    if (action === "hear-slow") {
      await speech.speak(btn.getAttribute("data-text"), { rate: 0.7 });
      return;
    }
    if (action === "with-appu") {
      showFeedback("Say it with Appu. You can talk along.");
      await speech.speak(btn.getAttribute("data-text"), { rate: 0.85 });
      return;
    }
    if (action === "chunks") {
      const line = targetLine(currentScene());
      const parts = chunksOf(line.ml);
      showFeedback("Listen to each piece, then say them together.");
      await speech.speakChunks(parts, { rate: 0.75 });
      return;
    }
    if (action === "back-chunk") {
      const line = targetLine(currentScene());
      const parts = chunksOf(line.ml);
      const count = Number(btn.getAttribute("data-count") || 1);
      const slice = parts.slice(-count);
      showFeedback("Say this piece: " + slice.join(" "));
      await speech.speakChunks(slice, { rate: 0.75 });
      return;
    }
    if (action === "toggle-help") {
      play.helpOpen = !play.helpOpen;
      render({ scroll: false });
      return;
    }
    if (action === "hint") {
      play.hint = Math.max(play.hint, Number(btn.getAttribute("data-level")));
      play.helpOpen = true;
      render({ scroll: false });
      if (play.hint >= 2) {
        const line = targetLine(currentScene());
        await speech.speakChunks(chunksOf(line.ml), { rate: 0.7 });
      }
      return;
    }
    if (action === "warmup") {
      if (btn.getAttribute("data-correct") === "1") {
        showFeedback("Yes! Tap Next when you are ready.");
      } else {
        showFeedback("Almost! Try with me, or tap Next.");
      }
      return;
    }
    if (action === "tile") {
      play.built.push(btn.getAttribute("data-key"));
      play.feedback = "";
      render({ scroll: false });
      return;
    }
    if (action === "clear-build") {
      play.built = [];
      play.feedback = "";
      render({ scroll: false });
      return;
    }
    if (action === "check-build") {
      const scene = currentScene();
      const built = play.built.map((key) => key.split(":").slice(1).join(":"));
      const ok = built.length === scene.answer.length && built.every((tile, i) => tile === scene.answer[i]);
      if (ok) {
        play.builtDone = true;
        play.feedback = "";
        render();
      } else {
        showFeedback("Almost! Try with me. You can clear and build again.");
      }
      return;
    }
    if (action === "record") {
      try {
        if (!play.recording) {
          const started = await speech.startRecording();
          if (!started.ok) {
            play.feedback = "Recording is optional. You can still say it and tap Next.";
            render({ scroll: false });
          } else {
            play.recording = true;
            play.feedback = "";
            render({ scroll: false });
          }
        } else {
          await speech.stopRecording();
          play.recording = false;
          play.feedback = "Nice. Play your voice and compare.";
          render({ scroll: false });
        }
      } catch (err) {
        play.recording = false;
        play.feedback = "Mic permission is optional. You can still tap I said it.";
        render({ scroll: false });
      }
      return;
    }
    if (action === "play-mine") {
      const ok = await speech.playRecording();
      if (!ok) showFeedback("Record first, then play your voice.");
      return;
    }
    if (action === "listen-me") {
      showFeedback("Listening is optional. You can always tap I said it.");
      const result = await speech.listenOnce();
      if (result.ok) showFeedback("I heard you. Lovely try!");
      else showFeedback("No worries. Tap I said it when you are ready.");
      return;
    }
  });

  window.THATHA_TALK = { getStore: () => store, startChapter, expandChapter, course, speech };
  render();
})();
