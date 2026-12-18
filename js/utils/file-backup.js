// File Backup & Recovery – identical in SmartHockey Pro, Light and Inline.
//
// Why: the app keeps all data in the browser storage of this device. When the
// browser data is cleared, that storage (and the IndexedDB copy) is gone.
// This module therefore writes a complete backup FILE into the device's
// "Download" folder automatically, and offers to load it when the app starts
// without data.
//
// Automatic backup is written ONLY at these moments (never during the game):
//   - after Export Season / Export Season Map,
//   - right before every Reset,
//   - when leaving player or team selection after changes.
// Where possible ONE file is overwritten (chosen once by the user).
// It never writes a file right after the season data was reset (shrunk to less
// than half), so the newest file in Download is always the complete season.
// The file holds every key of this app 1:1, so a restore is exact.

const FileBackup = (function () {
  const PREFIX = (typeof STORAGE_PREFIX !== 'undefined') ? STORAGE_PREFIX : 'sPro_';
  const APPS = {
    sPro_:    { name: 'SmartHockey-Tracking-Team-Pro',   file: 'SmartHockey_TeamPro',   label: 'SmartHockey Pro' },
    sLight_:  { name: 'SmartHockey-Tracking-Team-Light', file: 'SmartHockey_TeamLight', label: 'SmartHockey Light' },
    sInline_: { name: 'SmartHockey-Tracking-Inline',     file: 'SmartHockey_Inline',    label: 'SmartHockey Inline' }
  };
  const APP = APPS[PREFIX] || APPS.sPro_;
  const FORMAT = 2;
  // Kept outside the app prefix on purpose: it is not part of the backup itself.
  const META_KEY = 'shFileBackupMeta_' + PREFIX;
  const RESTORED_FLAG = 'shFileBackupRestored';
  // Entry page of the app (this file lives in js/utils/). Used after a restore,
  // because some apps put the current page into the address bar.
  const ENTRY = (function () {
    try { return new URL('../../index.html', document.currentScript.src).href.split('?')[0]; } catch (e) { return null; }
  })();

  // Long-lived data. Changes here are worth a backup file.
  const SEASON_RE = /^(seasonData|goalieSeasonData|goalieExportSnapshot|seasonMapMarkers|seasonMapTimeData|seasonMapTimeDataWithPlayers|goalValueData|goalValueBottom|goalValueOpponents|goalValueGameCounts|gameArchive|goalMapExportSnapshot)_/;
  const ROSTER_RE = /^(team\d+$|playerSelectionData_|lineUpData_)/;
  // A season that shrinks below half of the last backup was reset or cleared.
  // No file is written then, so the newest file in Download is always the full season.
  const SHRINK = 0.5;

  // ---------- texts ----------
  const T = {
    de: {
      title: 'Daten fehlen – letztes Backup laden?',
      lead: 'Auf diesem Gerät sind keine Daten von {app} gespeichert.',
      first: 'Erster Start? Dann tippe auf „Ohne Backup starten“.',
      load: '📂 Backup laden', skip: 'Ohne Backup starten',
      infoTitle: 'Warum fehlen die Daten?',
      info: [
        'Die App speichert alle Daten – Teams, Spielerliste, Line-ups, Season, Goal Map, Season Map und Goal Value – nur auf diesem Gerät im Speicher von Chrome.',
        'Wurden in Chrome die Browserdaten gelöscht (z. B. „Cookies und Websitedaten“) oder wurde der Speicher der App geleert, sind diese Daten auf dem Gerät gelöscht worden.',
        'Damit nichts verloren geht, legt die App automatisch eine Backup-Datei im Ordner „Download“ ab: nach jedem Export Season und Export Season Map, vor jedem Reset und nach Änderungen an Teams und Spielern. Diese Dateien bleiben beim Löschen der Browserdaten erhalten.',
        'Tippe auf „Backup laden“ und wähle die neueste Datei „{file}_Backup…“. Alle Daten werden exakt so wiederhergestellt, wie sie beim Backup waren.'
      ],
      sumTitle: 'Backup wiederherstellen?',
      from: 'Backup vom', teams: 'Teams', players: 'Spieler', games: 'gespeicherte Spiele', entries: 'Einträge',
      replace: 'Die Daten werden exakt so wiederhergestellt, wie sie beim Backup waren.',
      restore: '✅ Wiederherstellen', other: 'Andere Datei wählen', back: 'Zurück', cancel: 'Abbrechen', replaceCurrent: 'Die aktuellen Daten auf diesem Gerät werden ersetzt. Sie werden vorher automatisch als eigene Backup-Datei gesichert.',
      badFile: 'Diese Datei ist kein gültiges Backup.',
      otherApp: 'Diese Datei ist ein Backup einer anderen App. Bitte ein Backup von {app} wählen.',
      fail: 'Die Wiederherstellung ist fehlgeschlagen. Es wurden keine Daten verändert. Fehler: ',
      restored: '✅ Daten wiederhergestellt',
      setupTitle: 'Automatisches Backup einrichten', setupText: 'Wähle einmal, wo die Backup-Datei gespeichert wird – am besten im Ordner „Download“. Danach überschreibt die App diese eine Datei automatisch mit dem neuesten Stand.', setupHint: 'Tipp: Im Ordner „Download“ über „Neuer Ordner“ einen Ordner „SmartHockeyBackUp“ anlegen und die Datei dort speichern.', setupChoose: '📁 Speicherort wählen', setupLater: 'Später', updated: '💾 Backup aktualisiert',
      permHint: 'Chrome fragt gleich, ob die App die Backup-Datei aktualisieren darf – bitte „Zulassen“ tippen.', permLater: 'Backup nicht aktualisiert – die App versucht es beim nächsten Export wieder.',
      saved: '💾 Backup gespeichert (Ordner Download)'
    },
    en: {
      title: 'Data missing – load the latest backup?',
      lead: 'There is no {app} data stored on this device.',
      first: 'First start? Then tap “Start without backup”.',
      load: '📂 Load backup', skip: 'Start without backup',
      infoTitle: 'Why is the data missing?',
      info: [
        'The app stores all data – teams, player list, line-ups, season, Goal Map, Season Map and Goal Value – only on this device, in Chrome’s storage.',
        'If Chrome’s browsing data was cleared (e.g. “Cookies and site data”) or the app’s storage was cleared, this data was deleted from the device.',
        'So that nothing gets lost, the app automatically saves a backup file to the “Download” folder: after every Export Season and Export Season Map, before every reset and after changes to teams and players. These files survive clearing the browsing data.',
        'Tap “Load backup” and choose the newest file “{file}_Backup…”. All data is restored exactly as it was when the backup was made.'
      ],
      sumTitle: 'Restore this backup?',
      from: 'Backup from', teams: 'teams', players: 'players', games: 'saved games', entries: 'entries',
      replace: 'The data is restored exactly as it was when the backup was made.',
      restore: '✅ Restore', other: 'Choose another file', back: 'Back', cancel: 'Cancel', replaceCurrent: 'The current data on this device will be replaced. It is saved to its own backup file first.',
      badFile: 'This file is not a valid backup.',
      otherApp: 'This file is a backup of another app. Please choose a backup of {app}.',
      fail: 'Restoring failed. No data was changed. Error: ',
      restored: '✅ Data restored',
      setupTitle: 'Set up automatic backup', setupText: 'Choose once where the backup file is saved – ideally the “Download” folder. After that, the app automatically overwrites this one file with the latest data.', setupHint: 'Tip: in the “Download” folder, use “New folder” to create a folder “SmartHockeyBackUp” and save the file there.', setupChoose: '📁 Choose location', setupLater: 'Later', updated: '💾 Backup updated',
      permHint: 'Chrome will ask whether the app may update the backup file – please tap “Allow”.', permLater: 'Backup not updated – the app will try again at the next export.',
      saved: '💾 Backup saved (Download folder)'
    },
    fr: {
      title: 'Données manquantes – charger la dernière sauvegarde ?',
      lead: 'Aucune donnée de {app} n’est enregistrée sur cet appareil.',
      first: 'Premier démarrage ? Touchez alors « Démarrer sans sauvegarde ».',
      load: '📂 Charger la sauvegarde', skip: 'Démarrer sans sauvegarde',
      infoTitle: 'Pourquoi les données manquent-elles ?',
      info: [
        'L’app enregistre toutes les données – équipes, liste des joueurs, line-ups, saison, Goal Map, Season Map et Goal Value – uniquement sur cet appareil, dans le stockage de Chrome.',
        'Si les données de navigation de Chrome ont été effacées (p. ex. « Cookies et données de sites ») ou si le stockage de l’app a été vidé, ces données ont été supprimées de l’appareil.',
        'Pour que rien ne se perde, l’app enregistre automatiquement un fichier de sauvegarde dans le dossier « Download » : après chaque Export Season et Export Season Map, avant chaque réinitialisation et après des modifications des équipes et des joueurs. Ces fichiers restent intacts quand on efface les données de navigation.',
        'Touchez « Charger la sauvegarde » et choisissez le fichier le plus récent « {file}_Backup… ». Toutes les données sont restaurées exactement comme au moment de la sauvegarde.'
      ],
      sumTitle: 'Restaurer cette sauvegarde ?',
      from: 'Sauvegarde du', teams: 'équipes', players: 'joueurs', games: 'matchs enregistrés', entries: 'entrées',
      replace: 'Les données sont restaurées exactement comme au moment de la sauvegarde.',
      restore: '✅ Restaurer', other: 'Choisir un autre fichier', back: 'Retour', cancel: 'Annuler', replaceCurrent: 'Les données actuelles de cet appareil seront remplacées. Elles sont d’abord enregistrées dans un fichier de sauvegarde séparé.',
      badFile: 'Ce fichier n’est pas une sauvegarde valide.',
      otherApp: 'Ce fichier est la sauvegarde d’une autre app. Choisissez une sauvegarde de {app}.',
      fail: 'La restauration a échoué. Aucune donnée n’a été modifiée. Erreur : ',
      restored: '✅ Données restaurées',
      setupTitle: 'Configurer la sauvegarde automatique', setupText: 'Choisissez une fois où le fichier de sauvegarde est enregistré – idéalement dans le dossier « Download ». Ensuite, l’app remplace automatiquement ce fichier unique par les données les plus récentes.', setupHint: 'Astuce : dans le dossier « Download », créez avec « Nouveau dossier » un dossier « SmartHockeyBackUp » et enregistrez-y le fichier.', setupChoose: '📁 Choisir l’emplacement', setupLater: 'Plus tard', updated: '💾 Sauvegarde mise à jour',
      permHint: 'Chrome va demander si l’app peut mettre à jour le fichier de sauvegarde – touchez « Autoriser ».', permLater: 'Sauvegarde non mise à jour – l’app réessaiera au prochain export.',
      saved: '💾 Sauvegarde enregistrée (dossier Download)'
    },
    ru: {
      title: 'Данные отсутствуют – загрузить последнюю резервную копию?',
      lead: 'На этом устройстве нет сохранённых данных {app}.',
      first: 'Первый запуск? Тогда нажмите «Начать без копии».',
      load: '📂 Загрузить копию', skip: 'Начать без копии',
      infoTitle: 'Почему данные отсутствуют?',
      info: [
        'Приложение хранит все данные – команды, список игроков, составы, сезон, Goal Map, Season Map и Goal Value – только на этом устройстве, в памяти Chrome.',
        'Если в Chrome были удалены данные браузера (например, «Файлы cookie и данные сайтов») или очищена память приложения, эти данные были удалены с устройства.',
        'Чтобы ничего не потерялось, приложение автоматически сохраняет файл резервной копии в папку «Download»: после каждого Export Season и Export Season Map, перед каждым сбросом и после изменений команд и игроков. Эти файлы сохраняются при удалении данных браузера.',
        'Нажмите «Загрузить копию» и выберите самый новый файл «{file}_Backup…». Все данные будут восстановлены точно в том виде, в каком они были при создании копии.'
      ],
      sumTitle: 'Восстановить эту копию?',
      from: 'Копия от', teams: 'команды', players: 'игроков', games: 'сохранённых игр', entries: 'записей',
      replace: 'Данные будут восстановлены точно в том виде, в каком они были при создании копии.',
      restore: '✅ Восстановить', other: 'Выбрать другой файл', back: 'Назад', cancel: 'Отмена', replaceCurrent: 'Текущие данные на этом устройстве будут заменены. Перед этим они автоматически сохраняются в отдельный файл.',
      badFile: 'Этот файл не является резервной копией.',
      otherApp: 'Это копия другого приложения. Выберите копию {app}.',
      fail: 'Восстановление не удалось. Данные не изменены. Ошибка: ',
      restored: '✅ Данные восстановлены',
      setupTitle: 'Настроить автоматическое резервное копирование', setupText: 'Один раз выберите, где сохранять файл резервной копии – лучше всего в папке «Download». После этого приложение автоматически перезаписывает этот один файл актуальными данными.', setupHint: 'Совет: в папке «Download» создайте через «Новая папка» папку «SmartHockeyBackUp» и сохраните файл в ней.', setupChoose: '📁 Выбрать место', setupLater: 'Позже', updated: '💾 Копия обновлена',
      permHint: 'Chrome спросит, может ли приложение обновить файл копии, – нажмите «Разрешить».', permLater: 'Копия не обновлена – приложение попробует снова при следующем экспорте.',
      saved: '💾 Копия сохранена (папка Download)'
    },
    sv: {
      title: 'Data saknas – ladda den senaste säkerhetskopian?',
      lead: 'Det finns inga data från {app} sparade på den här enheten.',
      first: 'Första starten? Tryck då på ”Starta utan säkerhetskopia”.',
      load: '📂 Ladda säkerhetskopia', skip: 'Starta utan säkerhetskopia',
      infoTitle: 'Varför saknas data?',
      info: [
        'Appen sparar alla data – lag, spelarlista, uppställningar, säsong, Goal Map, Season Map och Goal Value – bara på den här enheten, i Chromes lagring.',
        'Om webbinformationen i Chrome har rensats (t.ex. ”Cookies och webbplatsdata”) eller appens lagring har tömts, har dessa data raderats från enheten.',
        'För att inget ska gå förlorat sparar appen automatiskt en säkerhetskopia i mappen ”Download”: efter varje Export Season och Export Season Map, före varje återställning och efter ändringar av lag och spelare. Filerna finns kvar när webbinformationen rensas.',
        'Tryck på ”Ladda säkerhetskopia” och välj den nyaste filen ”{file}_Backup…”. Alla data återställs exakt som de var när kopian gjordes.'
      ],
      sumTitle: 'Återställa den här kopian?',
      from: 'Säkerhetskopia från', teams: 'lag', players: 'spelare', games: 'sparade matcher', entries: 'poster',
      replace: 'Data återställs exakt som de var när kopian gjordes.',
      restore: '✅ Återställ', other: 'Välj en annan fil', back: 'Tillbaka', cancel: 'Avbryt', replaceCurrent: 'Nuvarande data på enheten ersätts. De sparas först automatiskt i en egen säkerhetskopia.',
      badFile: 'Filen är ingen giltig säkerhetskopia.',
      otherApp: 'Filen är en säkerhetskopia från en annan app. Välj en kopia från {app}.',
      fail: 'Återställningen misslyckades. Inga data ändrades. Fel: ',
      restored: '✅ Data återställda',
      setupTitle: 'Ställ in automatisk säkerhetskopia', setupText: 'Välj en gång var säkerhetskopian ska sparas – helst i mappen ”Download”. Därefter skriver appen automatiskt över just den filen med de senaste uppgifterna.', setupHint: 'Tips: skapa i mappen ”Download” en ny mapp ”SmartHockeyBackUp” via ”Ny mapp” och spara filen där.', setupChoose: '📁 Välj plats', setupLater: 'Senare', updated: '💾 Säkerhetskopia uppdaterad',
      permHint: 'Chrome frågar om appen får uppdatera säkerhetskopian – tryck på ”Tillåt”.', permLater: 'Säkerhetskopian uppdaterades inte – appen försöker igen vid nästa export.',
      saved: '💾 Säkerhetskopia sparad (mappen Download)'
    },
    fi: {
      title: 'Tiedot puuttuvat – ladataanko viimeisin varmuuskopio?',
      lead: 'Tälle laitteelle ei ole tallennettu {app}-tietoja.',
      first: 'Ensimmäinen käynnistys? Napauta silloin ”Aloita ilman varmuuskopiota”.',
      load: '📂 Lataa varmuuskopio', skip: 'Aloita ilman varmuuskopiota',
      infoTitle: 'Miksi tiedot puuttuvat?',
      info: [
        'Sovellus tallentaa kaikki tiedot – joukkueet, pelaajalistan, kokoonpanot, kauden, Goal Mapin, Season Mapin ja Goal Valuen – vain tälle laitteelle Chromen tallennustilaan.',
        'Jos Chromen selaustiedot on poistettu (esim. ”Evästeet ja sivustotiedot”) tai sovelluksen tallennustila on tyhjennetty, nämä tiedot on poistettu laitteelta.',
        'Jotta mitään ei katoa, sovellus tallentaa automaattisesti varmuuskopiotiedoston kansioon ”Download”: jokaisen Export Seasonin ja Export Season Mapin jälkeen, ennen jokaista nollausta ja kun joukkueita tai pelaajia muutetaan. Tiedostot säilyvät, kun selaustiedot poistetaan.',
        'Napauta ”Lataa varmuuskopio” ja valitse uusin tiedosto ”{file}_Backup…”. Kaikki tiedot palautetaan täsmälleen sellaisina kuin ne olivat varmuuskopioitaessa.'
      ],
      sumTitle: 'Palautetaanko tämä varmuuskopio?',
      from: 'Varmuuskopio', teams: 'joukkuetta', players: 'pelaajaa', games: 'tallennettua ottelua', entries: 'merkintää',
      replace: 'Tiedot palautetaan täsmälleen sellaisina kuin ne olivat varmuuskopioitaessa.',
      restore: '✅ Palauta', other: 'Valitse toinen tiedosto', back: 'Takaisin', cancel: 'Peruuta', replaceCurrent: 'Laitteen nykyiset tiedot korvataan. Ne tallennetaan ensin automaattisesti omaan varmuuskopiotiedostoon.',
      badFile: 'Tiedosto ei ole kelvollinen varmuuskopio.',
      otherApp: 'Tiedosto on toisen sovelluksen varmuuskopio. Valitse {app}-varmuuskopio.',
      fail: 'Palautus epäonnistui. Tietoja ei muutettu. Virhe: ',
      restored: '✅ Tiedot palautettu',
      setupTitle: 'Ota automaattinen varmuuskopio käyttöön', setupText: 'Valitse kerran, minne varmuuskopiotiedosto tallennetaan – mieluiten kansioon ”Download”. Sen jälkeen sovellus korvaa automaattisesti tämän yhden tiedoston uusimmilla tiedoilla.', setupHint: 'Vinkki: luo kansioon ”Download” kohdasta ”Uusi kansio” kansio ”SmartHockeyBackUp” ja tallenna tiedosto sinne.', setupChoose: '📁 Valitse sijainti', setupLater: 'Myöhemmin', updated: '💾 Varmuuskopio päivitetty',
      permHint: 'Chrome kysyy, saako sovellus päivittää varmuuskopiotiedoston – napauta ”Salli”.', permLater: 'Varmuuskopiota ei päivitetty – sovellus yrittää uudelleen seuraavassa viennissä.',
      saved: '💾 Varmuuskopio tallennettu (kansio Download)'
    }
  };

  function lang() {
    let l = null;
    try { l = localStorage.getItem(PREFIX + 'infoLanguage'); } catch (e) {}
    if (!l) l = (navigator.language || 'de').slice(0, 2).toLowerCase();
    return T[l] ? l : 'en';
  }
  function t(k) {
    const s = (T[lang()] || T.en)[k];
    return typeof s === 'string' ? s.replace('{app}', APP.label).replace('{file}', APP.file) : s;
  }

  // ---------- data ----------
  function appKeys() {
    const out = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(PREFIX)) out.push(k);
    }
    return out.sort();
  }

  function collectAll() {
    const data = {};
    appKeys().forEach(k => { data[k] = localStorage.getItem(k); });
    return data;
  }

  // FNV-1a hash + total length of one group of keys
  function snap(re) {
    let h = 0x811c9dc5, len = 0;
    appKeys().forEach(k => {
      const short = k.slice(PREFIX.length);
      if (!re.test(short)) return;
      const s = short + '=' + localStorage.getItem(k) + '\n';
      len += s.length;
      for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    });
    return { h: h.toString(16), len };
  }

  // True when there is something worth saving: season data, named players,
  // a line-up or a renamed team. Fresh default teams alone do not count.
  function hasUserData() {
    return appKeys().some(k => {
      const short = k.slice(PREFIX.length);
      if (SEASON_RE.test(short)) return true;
      const v = localStorage.getItem(k) || '';
      if (/^playerSelectionData_/.test(short)) {
        try { const a = JSON.parse(v); return Array.isArray(a) && a.some(p => p && (String(p.name || '').trim() || String(p.number || '').trim())); } catch (e) { return v.length > 2; }
      }
      if (/^lineUpData_/.test(short)) return v.length > 2;
      if (/^team\d+$/.test(short)) {
        try { const o = JSON.parse(v); return !!o && ((o.name && !/^Team \d+$/.test(o.name)) || (Array.isArray(o.players) && o.players.length > 0)); } catch (e) { return false; }
      }
      return false;
    });
  }

  // No team was ever created on this device (or the browser data was cleared).
  function isFreshStart() {
    return !appKeys().some(k => {
      const short = k.slice(PREFIX.length);
      return ROSTER_RE.test(short) || SEASON_RE.test(short);
    });
  }

  function readMeta() {
    try { return JSON.parse(localStorage.getItem(META_KEY) || 'null'); } catch (e) { return null; }
  }
  function writeMeta(s, r) {
    try { localStorage.setItem(META_KEY, JSON.stringify({ s, r, at: new Date().toISOString() })); } catch (e) {}
  }

  // ---------- writing the file ----------
  function stamp(d) {
    const p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}_${p(d.getHours())}-${p(d.getMinutes())}-${p(d.getSeconds())}`;
  }

  const CAN_GZIP = typeof CompressionStream === 'function' && typeof Response === 'function';

  function saveBlob(blob, name) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 60000);
  }

  // ---------- one file that is overwritten (File System Access API) ----------
  // Chrome (also on Android) lets the user pick a file once; afterwards the app
  // may overwrite that same file. The file handle is kept in IndexedDB.
  const CAN_PICK_SAVE = typeof window.showSaveFilePicker === 'function';
  const CAN_PICK_OPEN = typeof window.showOpenFilePicker === 'function';
  const HANDLE_DB = 'SmartHockeyFileBackup';
  const LOG_KEY = 'shFileBackupLog_' + PREFIX;
  // Short history of backup results (for support): FileBackup.log()
  function logEvent(msg) {
    try {
      const a = JSON.parse(localStorage.getItem(LOG_KEY) || '[]');
      a.push(new Date().toISOString().slice(0, 19) + ' ' + msg);
      localStorage.setItem(LOG_KEY, JSON.stringify(a.slice(-20)));
    } catch (e) {}
  }
  const FILE_TYPES = [{ description: 'SmartHockey Backup', accept: { 'application/gzip': ['.gz'], 'application/json': ['.json'] } }];

  function handleStore(mode, fn) {
    return new Promise((resolve, reject) => {
      let req;
      try { req = indexedDB.open(HANDLE_DB, 1); } catch (e) { return reject(e); }
      req.onupgradeneeded = () => req.result.createObjectStore('h');
      req.onerror = () => reject(req.error);
      req.onsuccess = () => {
        const db = req.result;
        const tx = db.transaction('h', mode);
        const r = fn(tx.objectStore('h'));
        tx.oncomplete = () => { db.close(); resolve(r && 'result' in r ? r.result : undefined); };
        tx.onerror = () => { db.close(); reject(tx.error); };
      };
    });
  }
  const loadHandle = () => handleStore('readonly', st => st.get(PREFIX)).catch(() => null);
  const saveHandle = h => handleStore('readwrite', st => st.put(h, PREFIX)).catch(() => {});
  const clearHandle = () => handleStore('readwrite', st => st.delete(PREFIX)).catch(() => {});

  // A tap that just happened allows permission prompts and the save dialog.
  function userActive() {
    try { return !document.hidden && (!navigator.userActivation || navigator.userActivation.isActive); } catch (e) { return false; }
  }

  // 'granted' | 'prompt' | 'denied'
  async function permState(h) {
    try { return h.queryPermission ? await h.queryPermission({ mode: 'readwrite' }) : 'granted'; } catch (e) { return 'prompt'; }
  }
  async function hasWritePermission(h, ask) {
    if ((await permState(h)) === 'granted') return true;
    try { return ask && h.requestPermission ? (await h.requestPermission({ mode: 'readwrite' })) === 'granted' : false; } catch (e) { return false; }
  }

  // Overwrites the file. Returns '' on success, otherwise a short reason.
  // Android may report the new size with a delay, so a size check that does not
  // match right away is retried before it counts as a failure.
  async function writeToHandle(h, blob) {
    let step = 'open';
    try {
      const w = await h.createWritable();
      step = 'write';
      await w.write(blob);
      step = 'close';
      await w.close();
    } catch (e) {
      console.warn('[FileBackup] overwrite failed at', step, e);
      return (e && e.name ? e.name : 'Error') + '@' + step;
    }
    for (let i = 0; i < 4; i++) {
      try {
        const f = await h.getFile();
        if (f.size === blob.size) return '';
      } catch (e) { /* reading back is not possible everywhere */ break; }
      await new Promise(r => setTimeout(r, 250));
    }
    // close() succeeded: the system accepted the data. Note it, but do not
    // create an extra file because of a delayed size report.
    logEvent('verify-pending');
    return '';
  }

  // Explains once why a save location is needed, then opens the system dialog.
  function askLocation(fixedName) {
    return new Promise(resolve => {
      const overlay = el('div', 'position:fixed;inset:0;z-index:99999;background:rgba(2,6,23,.6);display:flex;align-items:center;justify-content:center;padding:16px;');
      overlay.id = 'fileBackupSetup';
      const box = el('div', 'background:#fff;color:#0f172a;border-radius:16px;max-width:440px;width:100%;padding:22px 20px 18px;box-shadow:0 20px 50px rgba(0,0,0,.45);font:15px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;');
      box.appendChild(el('h2', 'margin:0 0 10px;font-size:20px;color:#0f172a;', esc(t('setupTitle'))));
      box.appendChild(el('p', 'margin:0 0 8px;', esc(t('setupText'))));
      box.appendChild(el('p', 'margin:0 0 8px;padding:10px 12px;border-radius:10px;background:#eff6ff;color:#1e3a8a;font-size:14px;', '📁 ' + esc(t('setupHint'))));
      box.appendChild(el('p', 'margin:0 0 4px;color:#475569;font-size:14px;word-break:break-all;', '📄 ' + esc(fixedName)));
      const choose = el('button', PRIMARY, esc(t('setupChoose'))); choose.type = 'button'; choose.id = 'fileBackupSetupChoose';
      const later = el('button', SECOND, esc(t('setupLater'))); later.type = 'button'; later.id = 'fileBackupSetupLater';
      box.appendChild(choose); box.appendChild(later);
      overlay.appendChild(box);
      document.body.appendChild(overlay);
      choose.addEventListener('click', async () => {
        try {
          const h = await window.showSaveFilePicker({ suggestedName: fixedName, types: FILE_TYPES, startIn: 'downloads' });
          overlay.remove();
          resolve(h);
        } catch (e) {
          // picker closed: keep the dialog so the user can try again or choose "later"
        }
      });
      later.addEventListener('click', () => {
        overlay.remove();
        resolve(null);
      });
    });
  }

  // '' = the one backup file was overwritten, 'later-tap' = needs a tap first
  // (permission prompt or first setup), otherwise the reason it was not written.
  async function writeFixedFile(blob, fixedName) {
    if (!CAN_PICK_SAVE) return 'no-api';
    let h = await loadHandle();
    if (h) {
      // Chrome on Android forgets the permission after the app was in the background.
      // Writing never asks by itself: the question comes only when "Export" or "Reset" is tapped.
      if ((await permState(h)) !== 'granted') return 'later-tap';
      if (h) {
        const r = await writeToHandle(h, blob);
        if (!r) return '';
        logEvent('stored file failed: ' + r);
        await clearHandle(); // file moved/deleted: choose it again
      }
    }
    if (document.hidden) return 'later-tap';
    h = await askLocation(fixedName);
    if (!h) return 'later';
    const r2 = await writeToHandle(h, blob);
    if (r2) return r2;
    await saveHandle(h);
    return '';
  }

  function makeBlob(json) {
    if (!CAN_GZIP) return Promise.resolve({ blob: new Blob([json], { type: 'application/json' }), gz: false });
    try {
      const gz = new Blob([json]).stream().pipeThrough(new CompressionStream('gzip'));
      return new Response(gz).blob()
        .then(b => ({ blob: new Blob([b], { type: 'application/gzip' }), gz: true }))
        .catch(() => ({ blob: new Blob([json], { type: 'application/json' }), gz: false }));
    } catch (e) {
      return Promise.resolve({ blob: new Blob([json], { type: 'application/json' }), gz: false });
    }
  }

  // Backups are written one after another, never two at the same time into one file.
  let queue = Promise.resolve();
  let inflight = null;   // state that is being written right now
  let saveTimer = null;  // waits until an export has finished changing data
  let saveTimerHash = null;
  const SETTLE = 2500;   // ms without further changes = export finished
  const DEFER_KEY = 'shFileBackupDeferred_' + PREFIX;
  function setDeferred(on) { try { on ? localStorage.setItem(DEFER_KEY, '1') : localStorage.removeItem(DEFER_KEY); } catch (e) {} }
  function isDeferred() { try { return localStorage.getItem(DEFER_KEY) === '1'; } catch (e) { return false; } }

  // A backup that is ready but waits for Chrome's permission (newest one wins)
  let pendingWrite = null;
  async function flushPending() {
    const p = pendingWrite;
    if (!p) return;
    const h = await loadHandle();
    if (!h || (await permState(h)) !== 'granted') return;
    const r = await writeToHandle(h, p.blob);
    if (r) { logEvent('pending write failed: ' + r); return; }
    if (pendingWrite === p) pendingWrite = null;
    writeMeta(p.s, p.r);
    setDeferred(false);
    logEvent(p.reason + ' -> overwritten (after permission)');
    console.log(`[FileBackup] ${p.reason}: ${p.keyCount} keys → ${p.fixedName} (overwritten after permission)`);
  }

  // Asks Chrome for permission – only called from a tap on Export or Reset.
  let permRefusedAt = 0, permHintShown = false;
  async function askPermissionNow() {
    if (!CAN_PICK_SAVE) return;
    const h = await loadHandle();
    if (!h || (await permState(h)) === 'granted') { queue = queue.then(flushPending).catch(() => {}); return; }
    if (Date.now() - permRefusedAt < 60000) return; // just refused: do not ask again right away
    if (!permHintShown) { permHintShown = true; toast(t('permHint')); }
    const ok = await hasWritePermission(h, true);
    logEvent(ok ? 'permission granted' : 'permission refused');
    if (ok) queue = queue.then(flushPending).catch(() => {});
    else { permRefusedAt = Date.now(); toast(t('permLater')); }
  }

  // Writes the complete backup. Automatic backups overwrite ONE file
  // ("..._Backup.json.gz") when the browser allows it; otherwise, and for the
  // manual "Download Backup" button, a new file with date and time is saved.
  // Compressed (.json.gz, about 5–10x smaller) where supported. Both formats can be restored.
  // The state only counts as saved once the file is really written.
  function download(reason) {
    const data = collectAll();
    const keyCount = Object.keys(data).length;
    if (keyCount === 0) return false;
    const s = snap(SEASON_RE), r = snap(ROSTER_RE);
    const stateKey = s.h + '|' + r.h;
    if (reason !== 'manual' && inflight === stateKey) return false;
    inflight = stateKey;
    clearTimeout(saveTimer); saveTimer = null; saveTimerHash = null;
    const now = new Date();
    const json = JSON.stringify({ appName: APP.name, backupFormat: FORMAT, exportDate: now.toISOString(), reason: reason || 'manual', keyCount, data });
    queue = queue.then(async () => {
      const { blob, gz } = await makeBlob(json);
      const ext = gz ? '.json.gz' : '.json';
      const fixedName = `${APP.file}_Backup${ext}`;
      const datedName = `${APP.file}_Backup_${stamp(now)}${ext}`;
      let why = 'manual';
      if (reason !== 'manual') {
        why = await writeFixedFile(blob, fixedName);
        if (!why) {
          // overwritten silently in the background – no message during the game
          pendingWrite = null; // an older waiting backup must not overwrite this one
          writeMeta(s, r); setDeferred(false);
          logEvent(reason + ' -> overwritten');
          console.log(`[FileBackup] ${reason}: ${keyCount} keys → ${fixedName} (overwritten)`);
          return;
        }
        if (why === 'later-tap') {
          // permission must be confirmed first: keep exactly this backup (e.g. the state before a reset)
          pendingWrite = { blob, fixedName, s, r, reason, keyCount };
          setDeferred(true);
          logEvent(reason + ' -> waiting for permission');
          return;
        }
      }
      if (document.hidden && reason !== 'manual') { setDeferred(true); logEvent(reason + ' -> waiting (hidden)'); return; }
      saveBlob(blob, datedName);
      writeMeta(s, r); setDeferred(false);
      toast(why === 'manual' || why === 'later' || why === 'no-api' ? t('saved') : t('saved') + ' · ' + why);
      logEvent(reason + ' -> new file (' + why + ')');
      console.log(`[FileBackup] ${reason}: ${keyCount} keys → ${datedName} (${why})`);
    }).catch(e => console.warn('[FileBackup] backup failed', e))
      .then(() => { if (inflight === stateKey) inflight = null; });
    if (typeof IDBBackup !== 'undefined' && IDBBackup.saveFullBackup) {
      try { Promise.resolve(IDBBackup.saveFullBackup()).catch(() => {}); } catch (e) {}
    }
    return true;
  }

  function changes() {
    const m = readMeta();
    const s = snap(SEASON_RE);
    const r = snap(ROSTER_RE);
    return { m, s, r, sChanged: !m || !m.s || m.s.h !== s.h, rChanged: !m || !m.r || m.r.h !== r.h,
             shrunk: !!(m && m.s && s.len < m.s.len * SHRINK) };
  }

  // kind 'export': after an Export button – written as soon as the data stopped changing
  // kind 'roster': leaving player or team selection (season + roster)
  // kind 'reset' : right before a reset
  // kind 'leave' : app goes to the background / is closed – save unsaved changes now
  function check(kind) {
    try {
      if (!hasUserData()) return false;
      const c = changes();
      if (kind === 'reset') {
        if (!c.sChanged && !c.rChanged) return false;
        return download('before-reset');
      }
      if (c.shrunk) { writeMeta(c.s, c.m.r || c.r); return false; } // season was reset – keep the full file as the newest one
      if (kind === 'export') {
        if (!c.sChanged) return false;
        // wait until the export dialogs are done (no further change for SETTLE ms), then write – no tap needed.
        // A tap without new changes does not delay the backup.
        const h0 = c.s.h;
        if (saveTimer && saveTimerHash === h0) return false;
        clearTimeout(saveTimer);
        saveTimerHash = h0;
        saveTimer = setTimeout(() => {
          saveTimer = null; saveTimerHash = null;
          if (snap(SEASON_RE).h === h0) download('season'); else check('export');
        }, SETTLE);
        return false;
      }
      if (!c.sChanged && !c.rChanged) return false;
      return download(kind === 'leave' ? 'leave' : (c.rChanged && !c.sChanged ? 'roster' : 'season'));
    } catch (e) {
      console.warn('[FileBackup] check failed', e);
      return false;
    }
  }

  // ---------- small UI helpers ----------
  function el(tag, css, html) {
    const e = document.createElement(tag);
    if (css) e.style.cssText = css;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

  function toast(msg) {
    try {
      const d = el('div', 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:100000;background:#0f172a;color:#fff;padding:10px 16px;border-radius:10px;font:600 14px/1.3 system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.35);max-width:90vw;text-align:center;opacity:0;transition:opacity .25s', esc(msg));
      d.setAttribute('role', 'status');
      document.body.appendChild(d);
      requestAnimationFrame(() => { d.style.opacity = '1'; });
      setTimeout(() => { d.style.opacity = '0'; setTimeout(() => d.remove(), 400); }, 2600);
    } catch (e) {}
  }

  const BTN = 'display:block;width:100%;margin:10px 0 0;padding:14px 16px;border-radius:12px;border:0;font:700 16px/1.2 system-ui,sans-serif;cursor:pointer;';
  const PRIMARY = BTN + 'background:#2563eb;color:#fff;';
  const SECOND = BTN + 'background:#e2e8f0;color:#0f172a;';

  // ---------- reading a file ----------
  async function pickFile() {
    if (CAN_PICK_OPEN) {
      try {
        const [h] = await window.showOpenFilePicker({ types: FILE_TYPES, startIn: 'downloads' });
        const f = await h.getFile();
        let text = '';
        try { text = await readBackupFile(f); } catch (e) {}
        return { name: f.name, text, handle: h };
      } catch (e) {
        if (e && e.name === 'AbortError') return null;
        // otherwise fall back to the classic file chooser
      }
    }
    return pickFileInput();
  }

  function pickFileInput() {
    return new Promise(resolve => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.json,.gz,application/json,application/gzip,application/x-gzip,text/plain,application/octet-stream';
      input.style.display = 'none';
      document.body.appendChild(input);
      input.addEventListener('cancel', () => { input.remove(); resolve(null); });
      input.addEventListener('change', () => {
        const f = input.files && input.files[0];
        input.remove();
        if (!f) return resolve(null);
        readBackupFile(f).then(text => resolve({ name: f.name, text })).catch(() => resolve({ name: f.name, text: '' }));
      });
      input.click();
    });
  }

  // Reads a .json or .json.gz backup file as text.
  async function readBackupFile(file) {
    const buf = new Uint8Array(await file.arrayBuffer());
    if (buf.length > 2 && buf[0] === 0x1f && buf[1] === 0x8b) {
      if (typeof DecompressionStream !== 'function') throw new Error('gzip not supported');
      const stream = new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'));
      return await new Response(stream).text();
    }
    return new TextDecoder('utf-8').decode(buf);
  }

  // Returns {data, date, summary} or throws a user-readable message.
  function parseBackup(text) {
    let obj;
    try { obj = JSON.parse(text); } catch (e) { throw t('badFile'); }
    if (!obj || typeof obj !== 'object' || !obj.data || typeof obj.data !== 'object') throw t('badFile');
    if (obj.appName && obj.appName !== APP.name) throw t('otherApp');
    const data = {};
    Object.keys(obj.data).forEach(k => {
      if (k.startsWith(PREFIX) && typeof obj.data[k] === 'string') data[k] = obj.data[k];
    });
    if (Object.keys(data).length === 0) throw (Object.keys(obj.data).length ? t('otherApp') : t('badFile'));
    let teams = 0, players = 0, games = 0;
    Object.keys(data).forEach(k => {
      const short = k.slice(PREFIX.length);
      if (/^team\d+$/.test(short)) teams++;
      try {
        if (/^playerSelectionData_/.test(short)) { const v = JSON.parse(data[k]); if (Array.isArray(v)) players += v.filter(p => p && (String(p.name || '').trim() || String(p.number || '').trim())).length; }
        if (/^gameArchive_/.test(short)) { const v = JSON.parse(data[k]); if (Array.isArray(v)) games += v.length; }
      } catch (e) {}
    });
    return { data, date: obj.exportDate ? new Date(obj.exportDate) : null, summary: { teams, players, games, entries: Object.keys(data).length } };
  }

  // Writes exactly the backup's keys and verifies every value.
  function applyBackup(data) {
    const before = collectAll();
    try {
      appKeys().forEach(k => localStorage.removeItem(k));
      Object.keys(data).forEach(k => localStorage.setItem(k, data[k]));
      const bad = Object.keys(data).filter(k => localStorage.getItem(k) !== data[k]);
      if (bad.length) throw new Error(bad.length + ' keys differ');
    } catch (e) {
      // put the previous state back
      try {
        appKeys().forEach(k => localStorage.removeItem(k));
        Object.keys(before).forEach(k => localStorage.setItem(k, before[k]));
      } catch (e2) {}
      throw e;
    }
    // the restored file is the current baseline – no new file needed right away
    writeMeta(snap(SEASON_RE), snap(ROSTER_RE));
  }

  async function saveIdbCopy() {
    if (typeof IDBBackup !== 'undefined' && IDBBackup.saveFullBackup) {
      try { await Promise.race([Promise.resolve(IDBBackup.saveFullBackup()), new Promise(r => setTimeout(r, 1500))]); } catch (e) {}
    }
  }

  // ---------- startup dialog ----------

  // mode 'startup': app has no data. mode 'manual': "Restore Backup" button.
  function showRecoveryDialog(mode) {
    mode = mode || 'startup';
    return new Promise(resolve => {
      const overlay = el('div', 'position:fixed;inset:0;z-index:99999;background:rgba(2,6,23,.72);display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto;');
      overlay.id = 'fileBackupRecovery';
      const box = el('div', 'background:#fff;color:#0f172a;border-radius:16px;max-width:460px;width:100%;padding:22px 20px 18px;box-shadow:0 20px 50px rgba(0,0,0,.45);font:15px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-height:calc(100vh - 32px);overflow:auto;');
      overlay.appendChild(box);
      document.body.appendChild(overlay);

      function close(result) { overlay.remove(); resolve(result); }

      function home(errorMsg) {
        if (mode === 'manual') {
          if (!errorMsg) return close('cancelled');
          box.innerHTML = '';
          box.appendChild(el('p', 'margin:0 0 6px;padding:10px 12px;border-radius:10px;background:#fef2f2;color:#b91c1c;font-size:14px;', esc(errorMsg)));
          const again = el('button', PRIMARY, esc(t('other'))); again.type = 'button';
          const cancel = el('button', SECOND, esc(t('cancel'))); cancel.type = 'button';
          box.appendChild(again); box.appendChild(cancel);
          again.addEventListener('click', choose);
          cancel.addEventListener('click', () => close('cancelled'));
          return;
        }
        box.innerHTML = '';
        const head = el('div', 'display:flex;align-items:flex-start;gap:10px;');
        head.appendChild(el('h2', 'margin:0;font-size:20px;line-height:1.25;flex:1;color:#0f172a;', esc(t('title'))));
        const infoBtn = el('button', 'flex:none;width:34px;height:34px;border-radius:50%;border:2px solid #2563eb;background:#eff6ff;color:#2563eb;font:700 18px/1 Georgia,serif;cursor:pointer;', 'i');
        infoBtn.type = 'button';
        infoBtn.id = 'fileBackupInfoBtn';
        infoBtn.setAttribute('aria-label', t('infoTitle'));
        infoBtn.setAttribute('aria-expanded', 'false');
        head.appendChild(infoBtn);
        box.appendChild(head);
        const info = el('div', 'display:none;margin:14px 0 4px;padding:12px 14px;border-radius:12px;background:#eff6ff;border:1px solid #bfdbfe;font-size:14px;color:#1e293b;');
        info.id = 'fileBackupInfo';
        info.appendChild(el('strong', 'display:block;margin-bottom:6px;', esc(t('infoTitle'))));
        t('info').forEach(p => info.appendChild(el('p', 'margin:0 0 8px;', esc(p.replace('{app}', APP.label).replace('{file}', APP.file)))));
        box.appendChild(info);
        infoBtn.addEventListener('click', () => {
          const open = info.style.display === 'none';
          info.style.display = open ? 'block' : 'none';
          infoBtn.setAttribute('aria-expanded', String(open));
        });
        box.appendChild(el('p', 'margin:14px 0 4px;', esc(t('lead'))));
        box.appendChild(el('p', 'margin:0 0 6px;color:#475569;font-size:14px;', esc(t('first'))));
        if (errorMsg) box.appendChild(el('p', 'margin:10px 0 0;padding:10px 12px;border-radius:10px;background:#fef2f2;color:#b91c1c;font-size:14px;', esc(errorMsg)));
        const load = el('button', PRIMARY, esc(t('load'))); load.type = 'button'; load.id = 'fileBackupLoadBtn';
        const skip = el('button', SECOND, esc(t('skip'))); skip.type = 'button'; skip.id = 'fileBackupSkipBtn';
        box.appendChild(load); box.appendChild(skip);
        load.addEventListener('click', choose);
        skip.addEventListener('click', () => close('skipped'));
      }

      async function choose() {
        const f = await pickFile();
        if (!f) { if (mode === 'manual') close('cancelled'); return; }
        let parsed;
        try { parsed = parseBackup(f.text); } catch (msg) { return home(String(msg)); }
        confirmScreen(parsed, f.name, f.handle);
      }

      function confirmScreen(p, fileName, handle) {
        box.innerHTML = '';
        box.appendChild(el('h2', 'margin:0 0 12px;font-size:20px;color:#0f172a;', esc(t('sumTitle'))));
        const dt = p.date && !isNaN(p.date) ? p.date.toLocaleString(lang() === 'en' ? 'en-GB' : lang(), { dateStyle: 'medium', timeStyle: 'short' }) : '–';
        const s = p.summary;
        const lines = [
          `<strong>${esc(t('from'))}:</strong> ${esc(dt)}`,
          `${s.teams} ${esc(t('teams'))} · ${s.players} ${esc(t('players'))} · ${s.games} ${esc(t('games'))}`,
          `<span style="color:#64748b;font-size:13px;word-break:break-all;">${esc(fileName)} · ${s.entries} ${esc(t('entries'))}</span>`
        ];
        box.appendChild(el('div', 'padding:12px 14px;border-radius:12px;background:#f1f5f9;margin-bottom:10px;', lines.map(l => `<div style="margin:2px 0">${l}</div>`).join('')));
        box.appendChild(el('p', 'margin:0 0 4px;font-size:14px;color:#475569;', esc(t('replace'))));
        if (mode === 'manual') box.appendChild(el('p', 'margin:6px 0 4px;font-size:14px;color:#475569;', esc(t('replaceCurrent'))));
        const ok = el('button', PRIMARY, esc(t('restore'))); ok.type = 'button'; ok.id = 'fileBackupRestoreBtn';
        const other = el('button', SECOND, esc(t('other'))); other.type = 'button';
        const back = el('button', SECOND, esc(mode === 'manual' ? t('cancel') : t('back'))); back.type = 'button';
        box.appendChild(ok); box.appendChild(other); box.appendChild(back);
        other.addEventListener('click', choose);
        back.addEventListener('click', () => (mode === 'manual' ? close('cancelled') : home()));
        ok.addEventListener('click', async () => {
          ok.disabled = true;
          // current data first goes into its own file, so nothing can get lost
          if (mode === 'manual') check('reset');
          try {
            applyBackup(p.data);
          } catch (e) {
            ok.disabled = false;
            return home(t('fail') + (e && e.message ? e.message : e));
          }
          await saveIdbCopy();
          // the restored file becomes the backup file that is overwritten from now on
          if (handle && /_Backup\.json(\.gz)?$/.test(fileName) && (await hasWritePermission(handle, true))) await saveHandle(handle);
          try { sessionStorage.setItem(RESTORED_FLAG, '1'); sessionStorage.setItem('smarthockey_restored', '1'); } catch (e) {}
          overlay.remove();
          resolve('restored');
          if (ENTRY) window.location.replace(ENTRY); else window.location.reload();
        });
      }

      if (mode === 'manual') {
        const c = el('button', SECOND, esc(t('cancel'))); c.type = 'button';
        box.appendChild(el('p', 'margin:0;color:#475569;', esc(t('load'))));
        box.appendChild(c);
        c.addEventListener('click', () => close('cancelled'));
        choose();
      }
      else home();
    });
  }

  // Called during app start, BEFORE the default teams are created.
  // Resolves 'has-data' | 'skipped' | 'restored'.
  async function startupCheck() {
    if (!isFreshStart()) return 'has-data';
    return showRecoveryDialog();
  }

  // Called at the end of app start.
  function attach() {
    try {
      if (sessionStorage.getItem(RESTORED_FLAG)) {
        sessionStorage.removeItem(RESTORED_FLAG);
        setTimeout(() => toast(t('restored')), 400);
      }
    } catch (e) {}

    // Before any reset: save the current state first.
    document.addEventListener('click', ev => {
      const b = ev.target && ev.target.closest && ev.target.closest('[id^="reset"],[id^="Reset"]');
      if (b) { check('reset'); askPermissionNow(); }
    }, true);

    // After Export Season / Export Season Map: every tap of the export dialogs is
    // followed by a check; once the data stops changing the backup is written by
    // itself – no further tap needed. Nothing is checked during the game.
    let armedUntil = 0;
    document.addEventListener('click', ev => {
      const b = ev.target && ev.target.closest && ev.target.closest('[id^="export"],[id^="Export"]');
      if (b) { armedUntil = Date.now() + 3 * 60 * 1000; askPermissionNow(); }
      // a backup that had to wait (background, permission) is written with this tap
      if (isDeferred() && !saveTimer && !b) {
        // retry silently, but only if Chrome still allows writing – never a question in between
        loadHandle().then(h => h ? permState(h) : (CAN_PICK_SAVE ? 'none' : 'granted')).then(st => {
          if (st !== 'granted') return;
          if (pendingWrite) queue = queue.then(flushPending).catch(() => {});
          else { setDeferred(false); check('leave'); }
        }).catch(() => {});
      }
      if (Date.now() < armedUntil) {
        setTimeout(() => {
          check('export');
          if (saveTimer) armedUntil = Math.max(armedUntil, Date.now() + 3 * 60 * 1000);
        }, 700);
      }
    }, true);

    // App goes to the background or is closed (e.g. to open the Chrome settings):
    // unsaved season or roster changes are written immediately.
    const flush = () => {
      if (!saveTimer && !(Date.now() < armedUntil) && !isDeferred()) {
        const c = changes();
        if (!(c.sChanged || c.rChanged)) return;
      }
      clearTimeout(saveTimer); saveTimer = null; saveTimerHash = null;
      check('leave');
    };
    document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
    window.addEventListener('pagehide', flush);

    // Changes that were not written last time (app closed too early): write them at the first tap.
    try {
      const c0 = changes();
      if (hasUserData() && c0.m && (c0.sChanged || c0.rChanged) && !c0.shrunk) setDeferred(true);
    } catch (e) {}

    // Leaving player selection or team selection: save changes to teams and players.
    // Only changes made while the user was on that page count.
    const ROSTER_PAGES = ['selection', 'teamSelection'];
    let lastPage = null;
    try { lastPage = localStorage.getItem(PREFIX + 'currentPage'); } catch (e) {}
    let rosterOnEnter = null;
    setTimeout(() => { rosterOnEnter = snap(ROSTER_RE).h; }, 300);
    if (typeof App !== 'undefined' && typeof App.showPage === 'function' && !App.showPage._fileBackup) {
      const orig = App.showPage;
      const wrapped = function (page) {
        const changedPage = page !== lastPage;
        if (changedPage && ROSTER_PAGES.indexOf(lastPage) !== -1 && snap(ROSTER_RE).h !== rosterOnEnter) check('roster');
        lastPage = page;
        const out = orig.apply(this, arguments);
        // reference state is taken after the page has been built (it may save while building)
        if (changedPage && ROSTER_PAGES.indexOf(page) !== -1) setTimeout(() => { rosterOnEnter = snap(ROSTER_RE).h; }, 300);
        return out;
      };
      wrapped._fileBackup = true;
      App.showPage = wrapped;
    }

    // The manual "Download Backup" button uses the same file format and resets the baseline.
    const dl = document.getElementById('downloadBackupBtn');
    if (dl) dl.addEventListener('click', ev => { ev.stopImmediatePropagation(); ev.preventDefault(); download('manual'); }, true);

    // The manual "Restore Backup" button: same checks, overview and exact restore (.json and .json.gz).
    const up = document.getElementById('uploadBackupBtn');
    if (up) up.addEventListener('click', ev => { ev.stopImmediatePropagation(); ev.preventDefault(); showRecoveryDialog('manual'); }, true);
  }

  return { log: () => { try { return JSON.parse(localStorage.getItem(LOG_KEY) || '[]'); } catch (e) { return []; } }, startupCheck, attach, download, check, restoreDialog: () => showRecoveryDialog('manual'), parseBackup, applyBackup, collectAll, _snap: snap, _SEASON_RE: SEASON_RE, _ROSTER_RE: ROSTER_RE, PREFIX, APP };
})();
