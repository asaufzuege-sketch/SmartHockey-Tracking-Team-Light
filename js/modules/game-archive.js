// Spiel-Archiv: Beim Export eines Spiels (Game Center -> Season) wird das Spiel beim
// jeweiligen Gegner in Goal Value abgelegt. In Goal Value kann es später wieder ins
// Game Center (inkl. Goal Map) geladen werden, um es anzusehen.
// Ein geladenes Spiel gilt als "bereits exportiert": ein erneuter Export löst die
// Doppel-Export-Warnung aus, damit es nicht doppelt in die Season gezählt wird.

App.gameArchive = {
  MAX_GAMES: 200,
  GAME_KEYS: ["statsData", "playerTimes", "opponentShots", "shotsForOnIce", "shotsAgainstOnIce"],
  GOAL_MAP_KEYS: ["goalMapMarkers", "timeData", "timeDataWithPlayers", "goalMapData", "goalMapTimeMode"],
  // Goal-Map-Zwischenstand vom Season-Map-Export wird höchstens so lange verwendet
  SNAPSHOT_MAX_AGE_MS: 24 * 60 * 60 * 1000,

  teamId() {
    return App.helpers.getCurrentTeamId();
  },

  archiveKey() {
    return `gameArchive_${this.teamId()}`;
  },

  snapshotKey() {
    return `goalMapExportSnapshot_${this.teamId()}`;
  },

  getAll() {
    try {
      const list = JSON.parse(AppStorage.getItem(this.archiveKey()) || "[]");
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  },

  setAll(list) {
    try {
      AppStorage.setItem(this.archiveKey(), JSON.stringify(list.slice(-this.MAX_GAMES)));
      return true;
    } catch (e) {
      console.warn("[Game Archive] Speichern fehlgeschlagen:", e);
      alert("Das Spiel konnte nicht im Archiv gespeichert werden (Speicher voll?).");
      return false;
    }
  },

  normalize(name) {
    return String(name || "").trim().toLowerCase();
  },

  listFor(opponentName) {
    const key = this.normalize(opponentName);
    if (!key) return [];
    return this.getAll()
      .filter(g => this.normalize(g.opponent) === key)
      .sort((a, b) => (b.date || 0) - (a.date || 0));
  },

  readKeys(keys) {
    const teamId = this.teamId();
    const out = {};
    keys.forEach(k => {
      const v = AppStorage.getItem(`${k}_${teamId}`);
      if (v !== null && v !== undefined) out[k] = v;
    });
    return out;
  },

  hasGoalMapContent(gm) {
    if (!gm) return false;
    try {
      const markers = JSON.parse(gm.goalMapMarkers || "[]");
      if (Array.isArray(markers) && markers.some(b => Array.isArray(b) && b.length)) return true;
    } catch (e) {}
    try {
      const td = JSON.parse(gm.timeDataWithPlayers || "{}");
      if (td && Object.keys(td).length) return true;
    } catch (e) {}
    return false;
  },

  // Beim Export Goal Map -> Season Map aufrufen (bevor die Goal Map geleert wird)
  captureGoalMapSnapshot() {
    const gm = this.readKeys(this.GOAL_MAP_KEYS);
    if (!this.hasGoalMapContent(gm)) return;
    try {
      AppStorage.setItem(this.snapshotKey(), JSON.stringify({ date: Date.now(), data: gm }));
    } catch (e) {}
  },

  // Beim Export Game Center -> Season aufrufen
  archiveCurrentGame(opponent) {
    if (!opponent || !opponent.name) return;
    const teamId = this.teamId();

    let goalMap = this.readKeys(this.GOAL_MAP_KEYS);
    if (!this.hasGoalMapContent(goalMap)) {
      // Goal Map wurde evtl. schon beim Season-Map-Export geleert -> Zwischenstand verwenden
      try {
        const snap = JSON.parse(AppStorage.getItem(this.snapshotKey()) || "null");
        if (snap && snap.data && Date.now() - (snap.date || 0) <= this.SNAPSHOT_MAX_AGE_MS) {
          goalMap = snap.data;
        }
      } catch (e) {}
    }

    const game = {
      id: `g${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      opponent: opponent.name,
      stars: opponent.stars || 0,
      date: Date.now(),
      game: this.readKeys(this.GAME_KEYS),
      goalMap: goalMap,
      selectedPlayers: AppStorage.getItem(`selectedPlayers_${teamId}`) || "[]"
    };

    const list = this.getAll();
    list.push(game);
    if (this.setAll(list)) {
      try { AppStorage.removeItem(this.snapshotKey()); } catch (e) {}
      console.log("[Game Archive] Spiel gespeichert bei", opponent.name);
    }
  },

  deleteGame(id) {
    this.setAll(this.getAll().filter(g => g.id !== id));
  },

  summary(g) {
    let goalsFor = 0;
    try {
      const stats = JSON.parse(g.game?.statsData || "{}");
      Object.values(stats).forEach(s => { goalsFor += Number(s?.Goals || 0); });
    } catch (e) {}
    let goalsAgainst = 0;
    try {
      const gmData = JSON.parse(g.goalMap?.goalMapData || "{}");
      Object.values(gmData).forEach(events => {
        (events || []).forEach(ev => {
          if (ev && ev.eventType === "goal" && ev.workflowType === "conceded") goalsAgainst += 1;
        });
      });
    } catch (e) {}
    const d = new Date(g.date || Date.now());
    const pad = n => String(n).padStart(2, "0");
    const date = `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    return { date, goalsFor, goalsAgainst };
  },

  currentGameHasData() {
    const g = this.readKeys(["statsData", "playerTimes"]);
    try {
      const stats = JSON.parse(g.statsData || "{}");
      if (Object.values(stats).some(s => s && Object.values(s).some(v => Number(v) !== 0))) return true;
    } catch (e) {}
    try {
      const times = JSON.parse(g.playerTimes || "{}");
      if (Object.values(times).some(v => Number(v) > 0)) return true;
    } catch (e) {}
    return this.hasGoalMapContent(this.readKeys(this.GOAL_MAP_KEYS));
  },

  // Archiviertes Spiel ins Game Center und in die Goal Map laden (nur zum Ansehen)
  loadGame(id) {
    const g = this.getAll().find(x => x.id === id);
    if (!g) return;
    const msg = this.currentGameHasData()
      ? `Spiel gegen ${g.opponent} ins Game Center laden?\n\n⚠️ Die aktuellen Daten in Game Center und Goal Map werden dabei ersetzt.`
      : `Spiel gegen ${g.opponent} ins Game Center laden?`;
    if (!confirm(msg)) return;

    const teamId = this.teamId();

    // Laufende Eiszeit-Timer stoppen
    try {
      Object.values(App.data.activeTimers || {}).forEach(t => { if (t) clearInterval(t); });
      App.data.activeTimers = {};
      AppStorage.setItem(`activeTimerPlayers_${teamId}`, "[]");
      AppStorage.setItem("activeTimerPlayers", "[]");
    } catch (e) {}

    // Spieldaten ersetzen
    [...this.GAME_KEYS, ...this.GOAL_MAP_KEYS].forEach(k => {
      const v = (g.game && g.game[k] !== undefined) ? g.game[k]
              : (g.goalMap && g.goalMap[k] !== undefined) ? g.goalMap[k]
              : null;
      if (k === "goalMapTimeMode" && v === null) return; // Einstellung nicht löschen
      if (v === null) AppStorage.removeItem(`${k}_${teamId}`);
      else AppStorage.setItem(`${k}_${teamId}`, v);
    });

    // Spieler des archivierten Spiels ergänzen, die aktuell nicht ausgewählt sind
    try {
      const current = JSON.parse(AppStorage.getItem(`selectedPlayers_${teamId}`) || "[]");
      const archived = JSON.parse(g.selectedPlayers || "[]");
      const names = new Set(current.map(p => p.name));
      archived.forEach(p => { if (p && p.name && !names.has(p.name)) current.push(p); });
      AppStorage.setItem(`selectedPlayers_${teamId}`, JSON.stringify(current));
    } catch (e) {}

    // Als bereits exportiert markieren -> erneuter Export löst Warnung aus
    AppStorage.setItem(`gameExportedToSeason_${teamId}`, "1");
    AppStorage.setItem(`goalMapExportedToSeason_${teamId}`, "1");
    try { AppStorage.removeItem(`lastLinePlayers_${teamId}`); } catch (e) {}

    // Auch im Speicher übernehmen: Die App speichert beim Neuladen ihre aktuellen Daten
    // (beforeunload/pagehide) – sonst würden die geladenen Werte wieder überschrieben.
    const parse = (raw, fallback) => { try { return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; } };
    App.data.statsData = parse(AppStorage.getItem(`statsData_${teamId}`), {});
    App.data.playerTimes = parse(AppStorage.getItem(`playerTimes_${teamId}`), {});
    if ("shotsForOnIce" in App.data) App.data.shotsForOnIce = parse(AppStorage.getItem(`shotsForOnIce_${teamId}`), {});
    if ("shotsAgainstOnIce" in App.data) App.data.shotsAgainstOnIce = parse(AppStorage.getItem(`shotsAgainstOnIce_${teamId}`), {});
    App.data.selectedPlayers = parse(AppStorage.getItem(`selectedPlayers_${teamId}`), App.data.selectedPlayers || []);
    if (App.data.goalMapData !== undefined) App.data.goalMapData = parse(AppStorage.getItem(`goalMapData_${teamId}`), {});

    // App neu laden, damit alle Seiten die geladenen Daten sauber anzeigen
    try { App.storage.setCurrentPage("stats"); } catch (e) {}
    location.reload();
  },

  // Button im Gegner-Kopf von Goal Value
  decorateHeader(th, opponentName) {
    const games = this.listFor(opponentName);
    if (!games.length) return;
    this.ensureStyles();
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "game-archive-btn";
    btn.textContent = `📁 ${games.length}`;
    btn.title = "Gespeicherte Spiele";
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.showList(opponentName);
    });
    th.appendChild(btn);
  },

  showList(opponentName) {
    this.ensureStyles();
    document.getElementById("gameArchiveModal")?.remove();
    const games = this.listFor(opponentName);

    const overlay = document.createElement("div");
    overlay.id = "gameArchiveModal";
    overlay.className = "game-archive-overlay";

    const box = document.createElement("div");
    box.className = "game-archive-box";

    const title = document.createElement("h3");
    title.textContent = `Spiele gegen ${opponentName}`;
    box.appendChild(title);

    if (!games.length) {
      const p = document.createElement("p");
      p.textContent = "Keine gespeicherten Spiele.";
      box.appendChild(p);
    }

    games.forEach(g => {
      const s = this.summary(g);
      const row = document.createElement("div");
      row.className = "game-archive-row";

      const info = document.createElement("span");
      info.className = "game-archive-info";
      info.textContent = `${s.date}  ·  ${s.goalsFor}:${s.goalsAgainst}`;
      row.appendChild(info);

      const loadBtn = document.createElement("button");
      loadBtn.type = "button";
      loadBtn.className = "top-btn";
      loadBtn.textContent = "Laden";
      loadBtn.addEventListener("click", () => this.loadGame(g.id));
      row.appendChild(loadBtn);

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "top-btn danger-btn";
      delBtn.textContent = "🗑";
      delBtn.title = "Spiel aus dem Archiv löschen";
      delBtn.addEventListener("click", () => {
        if (!confirm(`Gespeichertes Spiel vom ${s.date} löschen?`)) return;
        this.deleteGame(g.id);
        this.showList(opponentName);
        App.goalValue?.render?.();
      });
      row.appendChild(delBtn);

      box.appendChild(row);
    });

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "top-btn game-archive-close";
    closeBtn.textContent = "Schliessen";
    closeBtn.addEventListener("click", () => overlay.remove());
    box.appendChild(closeBtn);

    overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.remove(); });
    overlay.appendChild(box);
    document.body.appendChild(overlay);
  },

  ensureStyles() {
    if (document.getElementById("gameArchiveStyles")) return;
    const style = document.createElement("style");
    style.id = "gameArchiveStyles";
    style.textContent = `
      .game-archive-btn {
        display: block; margin: 4px auto 0; padding: 2px 8px; font-size: 12px;
        border: 1px solid #ffc107; border-radius: 10px; background: transparent;
        color: inherit; cursor: pointer;
      }
      .game-archive-overlay {
        position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 10000;
        display: flex; align-items: center; justify-content: center; padding: 16px;
      }
      .game-archive-box {
        background: #1e1e1e; color: #fff; border-radius: 10px; padding: 16px;
        width: 100%; max-width: 420px; max-height: 80vh; overflow-y: auto;
      }
      .game-archive-box h3 { margin: 0 0 12px; font-size: 18px; }
      .game-archive-row {
        display: flex; align-items: center; gap: 8px; padding: 8px 0;
        border-bottom: 1px solid rgba(255,255,255,0.15);
      }
      .game-archive-info { flex: 1; font-variant-numeric: tabular-nums; }
      .game-archive-close { margin-top: 12px; width: 100%; }
    `;
    document.head.appendChild(style);
  }
};
