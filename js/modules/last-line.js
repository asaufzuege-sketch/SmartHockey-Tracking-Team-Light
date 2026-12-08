// Letzte Linie: markiert im Game Center die Spieler, deren Eiszeit-Timer zuletzt gestoppt wurden.
// So findet man nach einem Unterbruch die richtigen Spieler sofort wieder.
// - Timer gestoppt  -> Spieler wird vorne in die Liste aufgenommen (max. MAX_PLAYERS)
// - Timer gestartet -> Spieler wird aus der Liste entfernt
// Die Liste wird pro Team gespeichert und übersteht ein Neuladen der App.

App.lastLine = {
  MAX_PLAYERS: 5,
  CSS_CLASS: "last-line-player",

  storageKey() {
    return `lastLinePlayers_${App.helpers.getCurrentTeamId()}`;
  },

  get() {
    try {
      const list = JSON.parse(AppStorage.getItem(this.storageKey()) || "[]");
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  },

  set(list) {
    try {
      AppStorage.setItem(this.storageKey(), JSON.stringify(list.slice(0, this.MAX_PLAYERS)));
    } catch (e) {}
  },

  onStop(playerName) {
    if (!playerName) return;
    const list = this.get().filter(n => n !== playerName);
    list.unshift(playerName);
    this.set(list);
    this.apply();
  },

  onStart(playerName) {
    if (!playerName) return;
    const list = this.get();
    if (!list.includes(playerName)) return;
    this.set(list.filter(n => n !== playerName));
    this.apply();
  },

  clear() {
    try { AppStorage.removeItem(this.storageKey()); } catch (e) {}
    this.apply();
  },

  // Markierung im Game Center aktualisieren
  apply() {
    this.ensureStyles();
    const list = this.get();
    const running = App.data?.activeTimers || {};
    document.querySelectorAll("tr[data-player]").forEach(tr => {
      const name = tr.dataset.player;
      const mark = list.includes(name) && !running[name];
      tr.classList.toggle(this.CSS_CLASS, mark);
    });
  },

  ensureStyles() {
    if (document.getElementById("lastLineStyles")) return;
    const style = document.createElement("style");
    style.id = "lastLineStyles";
    style.textContent = `
      tr.last-line-player > td:nth-child(2) {
        box-shadow: inset 6px 0 0 #2ecc71;
        background-color: rgba(46, 204, 113, 0.25);
      }
    `;
    document.head.appendChild(style);
  }
};

// Nach jedem Neuzeichnen des Game Centers die Markierung wieder anbringen,
// und beim Zurücksetzen der Spieldaten die Liste leeren.
(function () {
  const st = App.statsTable;
  if (!st) return;
  if (typeof st.render === "function") {
    const origRender = st.render;
    st.render = function (...args) {
      const result = origRender.apply(this, args);
      try { App.lastLine.apply(); } catch (e) {}
      return result;
    };
  }
  if (typeof st.reset === "function") {
    const origReset = st.reset;
    st.reset = function (...args) {
      const result = origReset.apply(this, args);
      // Nur leeren, wenn der Reset bestätigt wurde (Spieldaten sind dann leer)
      if (Object.keys(App.data?.statsData || {}).length === 0) {
        try { App.lastLine.clear(); } catch (e) {}
      }
      return result;
    };
  }
})();
