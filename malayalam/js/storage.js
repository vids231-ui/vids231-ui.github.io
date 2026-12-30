(function (global) {
  const KEY = "thatha-talk-progress-v2";

  const empty = () => ({
    playerName: "",
    completed: {},
    stars: {},
    stickers: [],
    lastId: null,
    lastScene: 0,
  });

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return empty();
      return Object.assign(empty(), JSON.parse(raw));
    } catch (err) {
      return empty();
    }
  }

  function save(state) {
    localStorage.setItem(KEY, JSON.stringify(state));
  }

  function reset() {
    localStorage.removeItem(KEY);
    return empty();
  }

  global.MalayalamStore = { KEY, load, save, reset, empty };
})(window);
