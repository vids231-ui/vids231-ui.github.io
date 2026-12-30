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
  speech.onVoices = function () {
    if (view.name === "home" || view.name === "map") render();
  };

  function save() {
    storeApi.save(store);
  }

  function chapterList() {
    return course.order.map((id) => course.chapters[id]);
  }

  function isUnlocked(id) {
    const idx = course.order.indexOf(id);
    if (idx <= 0) return true;
    const prev = course.order[idx - 1];
    return Boolean(store.completed[prev]);
  }

  function worldUnlocked(world) {
    return isUnlocked(world.chapterIds[0]);
  }

  function wordsFromIds(ids) {
    const bag = [];
    ids.forEach((id) => {
      const ch = course.chapters[id];
      (ch.words || []).forEach((w) => bag.push(w));
    });
    return bag;
  }

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function pickDistractors(pool, correct, n) {
    return shuffle(pool.filter((w) => w.ml !== correct.ml)).slice(0, n);
  }

  function expandChapter(chapter) {
    const scenes = [];
    (chapter.story || []).forEach((beat) => scenes.push({ type: "story", ...beat }));

    if (chapter.kind === "review") {
      const pool = wordsFromIds(chapter.reviewOf || []);
      shuffle(pool).slice(0, 6).forEach((word, i) => {
        if (i % 2 === 0) scenes.push(makeTap(word, pool));
        else scenes.push(makeListen(word, pool));
      });
      if (pool.length >= 4) scenes.push(makeMatch(shuffle(pool).slice(0, 4)));
      return scenes;
    }

    const words = chapter.words || [];
    scenes.push({ type: "teach", words });
    if (chapter.choice) scenes.push({ type: "choice", ...chapter.choice });
    if (words[0]) scenes.push(makeTap(words[0], words));
    if (words[1]) scenes.push(makeListen(words[1], words));
    if (words.length >= 3) scenes.push(makeMatch(words.slice(0, Math.min(4, words.length))));
    if (words[2]) scenes.push(makeTap(words[2], words));
    if (chapter.talk) {
      chapter.talk.forEach((item) => scenes.push({ type: "talk", ...item }));
    }
    if (chapter.phrase) scenes.push({ type: "build", ...chapter.phrase, tiles: shuffle(chapter.phrase.tiles) });
    if (words[3]) scenes.push(makeListen(words[3], words));
    if (chapter.speak) scenes.push({ type: "say", ...chapter.speak });
    return scenes;
  }

  function makeTap(word, pool) {
    const options = shuffle([word, ...pickDistractors(pool, word, 2)]).map((w) => ({
      id: w.ml,
      pic: w.pic,
      label: w.en,
      ml: w.ml,
      correct: w.ml === word.ml,
    }));
    return {
      type: "tap",
      prompt: "Tap the picture for: " + word.en,
      speak: word.ml,
      say: word.say,
      correct: word.ml,
      options,
    };
  }

  function makeListen(word, pool) {
    const options = shuffle([word, ...pickDistractors(pool, word, 2)]).map((w) => ({
      id: w.ml,
      label: w.en,
      ml: w.ml,
      pic: w.pic,
      correct: w.ml === word.ml,
    }));
    return {
      type: "listen",
      prompt: "Listen, then tap the meaning",
      speak: word.ml,
      say: word.say,
      correct: word.ml,
      options,
    };
  }

  function makeMatch(words) {
    return {
      type: "match",
      prompt: "Match the Malayalam word to its meaning",
      pairs: words.map((w) => ({ id: w.ml, ml: w.ml, say: w.say, en: w.en, pic: w.pic })),
    };
  }

  function speakerBtn(ml, say) {
    return `<button type="button" class="speak-btn" data-speak="${escapeAttr(ml)}" data-say="${escapeAttr(say || "")}" aria-label="Hear ${escapeAttr(say || ml)}">🔊</button>`;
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
    return course.guide;
  }

  function progressBar(current, total) {
    const pct = Math.round((current / total) * 100);
    return `<div class="progress" aria-hidden="true"><span style="width:${pct}%"></span></div>
      <p class="progress-label">${current} / ${total}</p>`;
  }

  function render() {
    if (view.name === "home") return renderHome();
    if (view.name === "map") return renderMap();
    if (view.name === "stickers") return renderStickers();
    if (view.name === "play") return renderPlay();
    if (view.name === "win") return renderWin();
    renderHome();
  }

  function renderHome() {
    const done = Object.keys(store.completed).length;
    app.innerHTML = `
      <main class="screen home">
        <div class="hero-card">
          <p class="eyebrow">Speak · Play · Explore</p>
          <h1>Thatha Talk</h1>
          <p class="lead">A restless-kid adventure through Kerala. Tap, listen, and speak Malayalam with a parrot and an elephant.</p>
          <div class="hero-pals" aria-hidden="true">
            <span>🦜</span><span>🐘</span><span>🌴</span>
          </div>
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
            <p>${course.storyCount} stories · 5 review games · ${store.stickers.length} ${store.stickers.length === 1 ? "sticker" : "stickers"}</p>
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
        <span class="tile-kicker">${ch.kind === "review" ? "Review game" : "Story"} · ${ch.minutes} min</span>
        <strong>${escapeHtml(ch.title)}</strong>
        <span class="tile-meta">${done ? "★".repeat(stars) + "☆".repeat(3 - stars) : unlocked ? "Play" : "Locked"}</span>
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
        </header>
        <div class="sticker-grid">
          ${all.map((ch) => {
            const got = store.stickers.includes(ch.id);
            return `<div class="sticker ${got ? "got" : "missing"}">
              <span>${got ? ch.sticker.emoji : "❔"}</span>
              <strong>${got ? escapeHtml(ch.sticker.name) : "Keep playing"}</strong>
            </div>`;
          }).join("")}
        </div>
      </main>`;
  }

  function startChapter(id, resume) {
    const chapter = course.chapters[id];
    if (!chapter || !isUnlocked(id)) return;
    const scenes = expandChapter(chapter);
    play = {
      id,
      chapter,
      scenes,
      index: resume && store.lastId === id ? Math.min(store.lastScene || 0, scenes.length - 1) : 0,
      misses: 0,
      matchSel: null,
      matched: {},
      matchRight: null,
      built: [],
    };
    store.lastId = id;
    store.lastScene = play.index;
    save();
    view = { name: "play" };
    render();
    autoSpeak();
  }

  function currentScene() {
    return play.scenes[play.index];
  }

  function autoSpeak() {
    const scene = currentScene();
    if (!scene) return;
    if (scene.ml) speech.speak(scene.ml);
    else if (scene.speak) speech.speak(scene.speak);
  }

  function renderPlay() {
    const scene = currentScene();
    const ch = play.chapter;
    app.innerHTML = `
      <main class="screen play">
        <header class="topbar">
          <button type="button" class="icon-btn" data-action="map" aria-label="Map">🗺️</button>
          <div>
            <h1>${escapeHtml(ch.title)}</h1>
            ${progressBar(play.index + 1, play.scenes.length)}
          </div>
        </header>
        <section class="stage" data-scene="${scene.type}" data-correct="${escapeAttr(scene.correct || "")}">
          ${renderScene(scene)}
        </section>
      </main>`;
  }

  function renderScene(scene) {
    if (scene.type === "story") return renderStory(scene);
    if (scene.type === "teach") return renderTeach(scene);
    if (scene.type === "choice") return renderChoice(scene);
    if (scene.type === "tap" || scene.type === "listen" || scene.type === "talk") return renderQuiz(scene);
    if (scene.type === "match") return renderMatch(scene);
    if (scene.type === "build") return renderBuild(scene);
    if (scene.type === "say") return renderSay(scene);
    return "<p>Keep going!</p>";
  }

  function renderStory(scene) {
    const who = whoMeta(scene.who);
    return `
      <article class="story-card">
        <div class="who"><span>${who.emoji}</span><strong>${who.name}</strong></div>
        <p class="story-en">${escapeHtml(scene.en)}</p>
        ${scene.ml ? `<p class="ml big">${escapeHtml(scene.ml)}</p>
          <p class="say">${escapeHtml(scene.say || "")}</p>
          ${speakerBtn(scene.ml, scene.say)}` : ""}
        <button type="button" class="btn primary huge" data-action="next">Next</button>
      </article>`;
  }

  function renderTeach(scene) {
    return `
      <div class="teach">
        <h2>Tap a card. Hear it. Say it.</h2>
        <div class="word-grid">
          ${scene.words.map((w) => `
            <button type="button" class="word-card" data-speak="${escapeAttr(w.ml)}" data-say="${escapeAttr(w.say)}">
              <span class="pic">${w.pic}</span>
              <span class="ml">${escapeHtml(w.ml)}</span>
              <span class="say">${escapeHtml(w.say)}</span>
              <span class="en">${escapeHtml(w.en)}</span>
              ${w.fa ? `<span class="fa" lang="fa">${escapeHtml(w.fa)}</span>` : ""}
            </button>`).join("")}
        </div>
        <button type="button" class="btn primary huge" data-action="next">I tried them!</button>
      </div>`;
  }

  function renderChoice(scene) {
    return `
      <div class="choice">
        <h2>${escapeHtml(scene.prompt)}</h2>
        <div class="choice-list">
          ${scene.options.map((opt, i) => `
            <button type="button" class="choice-btn" data-action="choose" data-index="${i}">
              <span>${opt.emoji}</span>
              <strong>${escapeHtml(opt.label)}</strong>
            </button>`).join("")}
        </div>
        <p class="choice-reply" id="choice-reply" hidden></p>
      </div>`;
  }

  function renderQuiz(scene) {
    const listenFirst = scene.type === "listen" || scene.type === "talk";
    return `
      <div class="quiz">
        <h2>${escapeHtml(scene.prompt)}</h2>
        ${scene.say && scene.type !== "listen" ? `<p class="say huge-say">${escapeHtml(scene.say)}</p>` : ""}
        ${scene.speak ? speakerBtn(scene.speak, scene.say) : ""}
        ${listenFirst ? `<p class="hint">Tap the speaker if you want to hear it again.</p>` : ""}
        <div class="quiz-grid">
          ${scene.options.map((opt) => `
            <button type="button" class="quiz-btn" data-action="answer" data-correct="${opt.correct ? "1" : "0"}" data-id="${escapeAttr(opt.id || opt.label)}">
              ${opt.pic ? `<span class="pic">${opt.pic}</span>` : ""}
              ${scene.type === "talk" ? `<span class="ml">${escapeHtml(opt.label)}</span>` : `<span>${escapeHtml(opt.label)}</span>`}
            </button>`).join("")}
        </div>
        <p class="feedback" id="feedback" hidden></p>
      </div>`;
  }

  function renderMatch(scene) {
    const left = scene.pairs;
    if (!play.matchRight) play.matchRight = shuffle(scene.pairs);
    const right = play.matchRight;
    return `
      <div class="match">
        <h2>${escapeHtml(scene.prompt)}</h2>
        <div class="match-cols">
          <div>
            ${left.map((p) => `
              <button type="button" class="match-btn ${play.matched[p.id] ? "matched" : ""}" data-action="match-left" data-id="${escapeAttr(p.id)}" ${play.matched[p.id] ? "disabled" : ""}>
                <span class="ml">${escapeHtml(p.ml)}</span>
                <span class="say">${escapeHtml(p.say)}</span>
              </button>`).join("")}
          </div>
          <div>
            ${right.map((p) => `
              <button type="button" class="match-btn ${play.matched[p.id] ? "matched" : ""}" data-action="match-right" data-id="${escapeAttr(p.id)}" ${play.matched[p.id] ? "disabled" : ""}>
                <span class="pic">${p.pic}</span>
                <span>${escapeHtml(p.en)}</span>
              </button>`).join("")}
          </div>
        </div>
        <p class="feedback" id="feedback" hidden></p>
      </div>`;
  }

  function renderBuild(scene) {
    const remaining = scene.tiles.filter((tile, idx) => !play.built.includes(idx + ":" + tile));
    return `
      <div class="build">
        <h2>Tap the tiles to build:</h2>
        <p class="en-prompt">${escapeHtml(scene.en)}</p>
        <p class="say">${escapeHtml(scene.say)}</p>
        <div class="build-tray" id="build-tray">
          ${play.built.map((key) => `<span class="tile used">${escapeHtml(key.split(":").slice(1).join(":"))}</span>`).join("") || "<span class='placeholder'>Your phrase</span>"}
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
          <button type="button" class="btn primary" data-action="check-build">Check</button>
        </div>
        <p class="feedback" id="feedback" hidden></p>
      </div>`;
  }

  function renderSay(scene) {
    return `
      <div class="say-scene">
        <h2>Say it out loud!</h2>
        <p class="ml big">${escapeHtml(scene.ml)}</p>
        <p class="say huge-say">${escapeHtml(scene.say)}</p>
        <p class="en">${escapeHtml(scene.en)}</p>
        ${speakerBtn(scene.ml, scene.say)}
        ${speech.canListen()
          ? `<button type="button" class="btn secondary huge" data-action="listen-me">🎤 I said it</button>
             <p class="hint">The mic is optional. You can always skip.</p>`
          : `<p class="hint">This device cannot check speech. Say it out loud anyway!</p>`}
        <p class="feedback" id="feedback" hidden></p>
        <button type="button" class="btn primary huge" data-action="next">I said it — continue</button>
      </div>`;
  }

  function renderWin() {
    const ch = play.chapter;
    const stars = store.stars[play.id] || 1;
    const nextId = course.order[course.order.indexOf(play.id) + 1];
    app.innerHTML = `
      <main class="screen win">
        <div class="win-card">
          <p class="eyebrow">Chapter complete</p>
          <div class="win-sticker">${ch.sticker.emoji}</div>
          <h1>${escapeHtml(ch.sticker.name)}</h1>
          <p class="stars">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</p>
          <p>You finished <strong>${escapeHtml(ch.title)}</strong>.</p>
          <button type="button" class="btn primary huge" data-action="${nextId ? "open-chapter" : "map"}" data-id="${nextId || ""}">
            ${nextId ? "Next adventure" : "Back to map"}
          </button>
          <button type="button" class="btn ghost" data-action="stickers">See sticker book</button>
        </div>
      </main>`;
    burst();
  }

  function goNext() {
    if (play.index >= play.scenes.length - 1) {
      finishChapter();
      return;
    }
    play.index += 1;
    play.matchSel = null;
    play.matched = {};
    play.matchRight = null;
    play.built = [];
    store.lastScene = play.index;
    save();
    render();
    autoSpeak();
  }

  function finishChapter() {
    const stars = play.misses === 0 ? 3 : play.misses < 3 ? 2 : 1;
    store.completed[play.id] = true;
    store.stars[play.id] = Math.max(store.stars[play.id] || 0, stars);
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

  function showFeedback(ok, text) {
    const el = document.getElementById("feedback");
    if (!el) return;
    el.hidden = false;
    el.className = "feedback " + (ok ? "ok" : "bad");
    el.textContent = text;
  }

  app.addEventListener("click", async (event) => {
    const speakEl = event.target.closest("[data-speak]");
    if (speakEl && !event.target.closest("[data-action]")) {
      speech.speak(speakEl.getAttribute("data-speak"));
      return;
    }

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
    if (action === "home") { view = { name: "home" }; render(); return; }
    if (action === "map") { speech.stop(); view = { name: "map" }; render(); return; }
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
      if (id) startChapter(id, false);
      return;
    }
    if (action === "next") { goNext(); return; }

    if (action === "choose") {
      const scene = currentScene();
      const opt = scene.options[Number(btn.getAttribute("data-index"))];
      const reply = document.getElementById("choice-reply");
      reply.hidden = false;
      reply.textContent = opt.reply;
      document.querySelectorAll(".choice-btn").forEach((el) => { el.disabled = true; });
      setTimeout(goNext, 900);
      return;
    }

    if (action === "answer") {
      const ok = btn.getAttribute("data-correct") === "1";
      if (ok) {
        btn.classList.add("good");
        showFeedback(true, "Yes! Super speaking ears.");
        setTimeout(goNext, 700);
      } else {
        play.misses += 1;
        btn.classList.add("bad");
        showFeedback(false, "Almost! Try another one.");
      }
      return;
    }

    if (action === "match-left") {
      play.matchSel = btn.getAttribute("data-id");
      document.querySelectorAll("[data-action='match-left']").forEach((el) => el.classList.remove("picked"));
      btn.classList.add("picked");
      speech.speak(play.matchSel);
      return;
    }

    if (action === "match-right") {
      const rightId = btn.getAttribute("data-id");
      if (!play.matchSel) {
        showFeedback(false, "Tap a Malayalam word first.");
        return;
      }
      if (play.matchSel === rightId) {
        play.matched[rightId] = true;
        play.matchSel = null;
        render();
        const scene = currentScene();
        if (Object.keys(play.matched).length === scene.pairs.length) {
          setTimeout(goNext, 450);
        }
      } else {
        play.misses += 1;
        showFeedback(false, "Not that pair. Try again.");
        play.matchSel = null;
      }
      return;
    }

    if (action === "tile") {
      play.built.push(btn.getAttribute("data-key"));
      render();
      return;
    }
    if (action === "clear-build") {
      play.built = [];
      render();
      return;
    }
    if (action === "check-build") {
      const scene = currentScene();
      const built = play.built.map((key) => key.split(":").slice(1).join(":"));
      const ok = built.length === scene.answer.length && built.every((t, i) => t === scene.answer[i]);
      if (ok) {
        showFeedback(true, "You built it!");
        speech.speak(scene.answer.join(" "));
        setTimeout(goNext, 800);
      } else {
        play.misses += 1;
        showFeedback(false, "Try the tiles in a new order.");
      }
      return;
    }

    if (action === "listen-me") {
      showFeedback(true, "Listening… say the Malayalam words.");
      const result = await speech.listenOnce();
      if (result.ok) showFeedback(true, "I heard: " + result.said + " — nice try!");
      else showFeedback(false, "No worries. You can still continue.");
    }
  });

  window.THATHA_TALK = {
    getStore: () => store,
    startChapter,
    expandChapter,
    course,
  };

  render();
})();
