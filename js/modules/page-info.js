// Page-Specific Info Module

App.pageInfo = (function() {
    console.log('Page Info Module loading...');
    
    // Page-specific info content for all languages
    const pageInfos = {
        'team-selection': {
            de: `📋 Team Selection

👥 Teams
• 1 Team-Platz (Pro-Version: 3 Teams)
• **Select**: Team wählen → Player Selection
• **✏️**: Teamnamen ändern → **Save** / **Cancel**
• Anzeige: Anzahl erfasster Spieler

💡 Ablauf Spiel
1. Team wählen
2. Player Selection: Spieler erfassen, für Spiel anhaken
3. Line Up (optional): Linien erstellen
4. Game Center: Spiel live erfassen
5. Goal Map: Goalie wählen, Schüsse/Tore verorten
6. Nach Spiel: **Export Season Map** (Goal Map), dann **Export Season** (Game Center)
7. Auswerten: Season, Season Map, Goal Value
8. Backup erstellen, Game Center + Goal Map **Reset**

📊 Seitenübersicht
• **Game Center**: laufendes Spiel
• **Goal Map**: Schuss-/Torpositionen, Torzeiten des Spiels
• **Season**: Summe aller exportierten Spiele, MVP
• **Season Map**: Summe aller Goal Maps, Momentum-Grafik
• **Goal Value**: Tore pro Gegner, gewichtet; gespeicherte Spiele (📁)
• Info je Seite: Seitentitel antippen

📁 Gespeicherte Spiele
• Jedes Spiel wird bei **Export Season** beim Gegner in Goal Value gespeichert
• **📁 Anzahl** im Gegner-Kopf → Liste mit Datum und Resultat
• **Load**: Spiel zurück in Game Center + Goal Map (ersetzt aktuelle Daten)
• **🗑**: Spiel löschen
• Geladenes Spiel ist bereits in Season → erneuter Export = Warnung

🔄 Reset – was wird gelöscht
• **Game Center**: aktuelles Spiel (Statistik, Eiszeit, Gegnerschüsse)
• **Goal Map**: Punkte + Zeiten des aktuellen Spiels
• **Season**: alle Season-Daten
• **Season Map**: alle Punkte, Zeiten, Momentum-Grafik
• **Goal Value**: Werte, Skala, Gegnernamen (gespeicherte Spiele bleiben)
• **Player Selection**: alle Spieler + Goalies des Teams
• Immer mit Rückfrage; **Abbrechen** = keine Änderung

⚠️ Doppelt zählen vermeiden
• Nach Export „Keep data?": **OK** = Daten behalten, **Abbrechen** = Daten leeren
• Bereits exportiertes Spiel → Warnung vor erneutem Export

📥 Backup
**⚠️ Keine Haftung für verlorene Daten.**
• **Nach jedem Spiel Backup erstellen.**
• Daten nur auf diesem Gerät. Browserdaten löschen oder App deinstallieren = alle Daten weg.
• **📥 Download Backup**: alle Daten als JSON in „Downloads"
• **📤 Restore Backup**: JSON-Datei laden, ersetzt aktuelle Daten
• Gerätewechsel: Backup auf altem Gerät, Restore auf neuem

💡 Bedienung allgemein
• Tippen: +1
• Doppeltippen: –1
• Lange drücken: Sonderfunktion (Zeit eingeben, verschieben)
• **← Back**: vorherige Seite
• **☀️/🌙**: Light/Dark Mode
• Wiederöffnen innerhalb 10 Min.: App startet auf letzter Seite

⭐ Weitere Buttons
• **Privacy Policy**, **Terms of Service**
• **⭐ Rate App**: Bewertung im Play Store
• **⭐ Get Pro**: Pro-Version im Play Store (mehr Teams, Goalie-Statistik, Downloads, Spieluhr)

________________________________________

👥 Player Selection

📋 Felder
• **Nr.**: Rückennummer
• **Name**: eindeutig, Statistiken werden über Namen zugeordnet
• **Pos.**: Center / Wing / Defense (für Line Up und Season-Filter)
• Goalie-Zeilen: Position G fest
• **Häkchen**: Spieler im Spiel dabei (Line Up, Game Center, Goalie-Filter)

💡 Hinweise
• Fehlender Spieler: abhaken statt löschen, Season-Daten bleiben
• Namensänderung = neuer Spieler in der Statistik

🔄 Buttons
• **← Team Selection**: zurück
• **Line Up**: zur Aufstellung
• **Game Center**: zur Spielerfassung
• **Reset**: alle Spieler + Goalies löschen (Season bleibt)

________________________________________

📋 Line Up

🏒 Modi (**Change Line** wechselt)
• **BALANCED**: ausgeglichene Linien, automatisch (Season-Statistik, MVP)
• **POWER**: stärkste Linien, automatisch
• **MANUELL**: Position antippen → Spieler wählen
• BALANCED/POWER: bei jedem Wechsel neu berechnet
• MANUELL: bleibt gespeichert

✏️ Position (Modus MANUELL)
• Spieler wählen
• **Clear Position**: Position leeren
• **Cancel**: schliessen

⏱️ Player out
• **Player out** → Spieler wählen = OUT (Strafe), Aufstellung passt sich an
• Erneut wählen = wieder aktiv

🔄 Buttons
• **Player Selection**: Spielerliste
• **Game Center**: Spielerfassung

________________________________________

📊 Season

✏️ Bedienung
• Tippen: +1, Doppeltippen: –1 (+/- auch negativ)
• Time-Zelle lange drücken: Zeit eingeben → **Add** / **Cancel**
• **Pos.**: Filter Center / Wing / Defense
• Spaltenkopf tippen: sortieren auf/ab

🏒 Player Stats
• Games: Spiele
• Goals: Tore
• Assists: Vorlagen
• Points: Goals + Assists
• +/-: Tore für – Tore gegen bei Eiszeit
• Ø +/-: +/- pro Spiel
• Shots: Torschüsse
• Shots/Game: Schüsse pro Spiel
• Shots %: Goals ÷ Shots
• Goals/Game: Tore pro Spiel
• Points/Game: Punkte pro Spiel
• Penalty: Strafen
• Goal Value: Tore gewichtet nach Gegnerstärke
• FaceOffs / Won / %: Bullys, gewonnen, Quote
• Time: Eiszeit
• MVP / MVP Points: Rang / Punkte (Tore, Assists, +/-, Shots %, Goal Value, Eiszeit)

💡 Auswertung
• Klasse: Points/Game, Shots %
• Teambeitrag: +/-, Ø +/-
• Gegnerqualität: Goal Value
• Gesamt: MVP Points

🔄 Buttons
• **← Back**: Game Center
• **Reset**: alle Season-Daten löschen – vorher Backup

________________________________________

🏒 Game Center

👥 Eiszeit
• Name tippen: Timer Start/Stop, laufend = grün
• **Hellgrüne Markierung**: letzte 5 gestoppte Spieler (letzte Linie); verschwindet beim Start
• Zeit tippen: +10 s
• Zeit doppeltippen: –10 s
• Zeitfarbe: grün = obere Hälfte (meiste Eiszeit), rot = untere Hälfte
• **⋮⋮** lange drücken + ziehen: Reihenfolge ändern

📊 Statistik
• Tippen: +1, Doppeltippen: –1
• **+/-**: auch negativ
• **Goals +1**: Goal Map öffnet (Feld → Tor → Zeit), zählt Goal + Shot
• **Shot +1**: Goal Map öffnet (Feld), danach automatisch zurück
• Korrektur: Doppeltippen im Game Center

🥅 Gegnerschüsse (Total-Zeile, Spalte Shot: „eigene vs Gegner")
• Tippen: Gegnerschuss in Goal Map erfassen (Goalie muss gewählt sein)
• Doppeltippen: –1
• Gegentor in Goal Map = automatisch +1 Gegnerschuss

📈 Total-Zeile
• Summe aller Spieler
• FaceOffs Won: inkl. Quote %
• Zeit: Ø Eiszeit

📤 Export Season
1. **Export Season**
2. Gegnername + Stärke (Sterne 0.5–5.0)
3. Bestätigen → Season aktualisiert, Spiel in Goal Value gespeichert (📁)
4. „Keep data?": **OK** = behalten, **Abbrechen** = Game Center leeren
• Bereits exportiert → Warnung

🔄 Buttons
• **Select Players**: Player Selection
• **Goal Map**, **Goal Value**, **Season**, **Season Map**, **Line Up**: zur Seite
• **Reset**: aktuelles Spiel löschen (Season, Goal Value, gespeicherte Spiele bleiben)
• **☀️/🌙**: Light/Dark Mode

________________________________________

📈 Goal Value

📊 Tabelle
• Zeilen: Spieler, Spalten: Gegner
• Zelle: Tore gegen diesen Gegner (automatisch bei Export Season)
• Tippen: +1, Doppeltippen: –1
• Gegnername: antippen, ändern
• Unterste Zeile: Gegnerstärke 0–5.0 (Ø der Sterne aller Spiele, manuell änderbar)
• **Value**: Summe Tore × Gegnerstärke → Goal Value in Season und MVP

📁 Gespeicherte Spiele
• **📁 Anzahl** im Gegner-Kopf → Liste mit Datum und Resultat
• **Load**: Spiel in Game Center + Goal Map (ersetzt aktuelle Daten)
• **🗑**: Spiel löschen (Season bleibt unverändert)
• Geladenes Spiel erneut exportieren = doppelt gezählt → Warnung

🔄 Buttons
• **← Back**: Game Center
• **Add +**: neue Gegner-Spalte
• **Reset**: Werte, Skala, Gegnernamen löschen (gespeicherte Spiele bleiben, erscheinen bei gleichem Gegnernamen wieder)

________________________________________

🎯 Goal Map

🗺️ Aufbau
• Feld oben grün: eigene Abschlüsse
• Feld unten rot: gegnerische Abschlüsse
• Grünes Tor: eigene Tore, rotes Tor: Gegentore
• Zeit-Buttons pro Drittel: oben eigene Tore, unten Gegentore (Restzeit 19–15 / 14–10 / 9–5 / 4–0)
• Punkte: grün = eigener Schuss, rot = Gegnerschuss, grau = Tor

🥅 Goalie
• **Goalie-Filter**: aktiven Goalie wählen
• Ohne Goalie: keine Gegentore möglich

🎯 Tor (Start: Goals +1 im Game Center)
1. Grauer Punkt in grüne Hälfte
2. Punkt in grünes Tor
3. Grüner Zeit-Button
• Danach zurück zu Game Center

🎯 Schuss (Start: Shot +1 im Game Center)
1. Punkt in grüne Hälfte → automatisch zurück

🥅 Gegentor
1. Rote Hälfte lange drücken (grauer Punkt) oder Start aus Game Center
2. Punkt in rotes Tor
3. Roter Zeit-Button
• Zählt als Gegnerschuss, wird aktivem Goalie zugeordnet

🥅 Gegnerschuss
• Game Center: Shot-Zelle in Total-Zeile tippen → Punkt in rote Hälfte

✏️ Korrigieren
• Punkt tippen: löschen
• Zeit-Button: Tippen +1, Doppeltippen –1
• Zeit-Buttons zeigen Summe aller Spieler
• +1/–1 gilt für Spieler im **Player-Filter** (ohne Filter: „anonymous")

🔍 Filter
• **Player-Filter**: nur Punkte/Zeiten dieses Spielers
• **Goalie-Filter**: nur Gegentore/Gegnerschüsse dieses Goalies, setzt aktiven Goalie

🔄 Buttons
• **← Back**: Game Center
• **Export Season Map**: Punkte + Zeiten zur Season Map addieren; „Keep data?": **OK** = behalten, **Abbrechen** = leeren (Gegnerschüsse im Game Center bleiben)
• **Reset**: Punkte + Zeiten löschen

________________________________________

🗺️ Season Map

📊 Inhalt (nur Anzeige)
• Feld + Tore: alle Schüsse/Tore der Saison
• Tore: Anzahl + % pro Torbereich
• Zeit-Buttons: Tore pro Spielabschnitt
• Momentum-Grafik: eigene Tore (grün) / Gegentore (rot) pro Abschnitt

🔍 Filter
• **Player-Filter**: nur dieser Spieler (grüne Werte)
• **Goalie-Filter**: nur dieser Goalie (rote Werte)
• Ohne Filter: ganzes Team
• Momentum-Grafik folgt dem Filter

💡 Auswertung
• Häufungen im Feld: gefährliche Zonen (eigene / gegnerische)
• Torbereiche: Schwachstellen Goalie, bevorzugte Ecken der Schützen
• Momentum: starke und schwache Spielphasen

🔄 Buttons
• **← Back**: Game Center
• **Reset**: Punkte, Zeiten, Momentum-Grafik löschen`,

            en: `📋 Team Selection

👥 Teams
• 1 team slot (Pro version: 3 teams)
• **Select**: choose team → Player Selection
• **✏️**: rename team → **Save** / **Cancel**
• Shows: number of players entered

💡 Game workflow
1. Select team
2. Player Selection: enter players, tick for the game
3. Line Up (optional): create lines
4. Game Center: track the game live
5. Goal Map: select goalie, place shots/goals
6. After the game: **Export Season Map** (Goal Map), then **Export Season** (Game Center)
7. Analyse: Season, Season Map, Goal Value
8. Create backup, **Reset** Game Center + Goal Map

📊 Page overview
• **Game Center**: current game
• **Goal Map**: shot/goal positions, goal times of the game
• **Season**: total of all exported games, MVP
• **Season Map**: total of all Goal Maps, momentum chart
• **Goal Value**: goals per opponent, weighted; saved games (📁)
• Info per page: tap the page title

📁 Saved games
• Every game is saved with the opponent in Goal Value on **Export Season**
• **📁 count** in the opponent header → list with date and score
• **Load**: game back into Game Center + Goal Map (replaces current data)
• **🗑**: delete game
• Loaded game is already in Season → exporting again = warning

🔄 Reset – what is deleted
• **Game Center**: current game (stats, ice time, opponent shots)
• **Goal Map**: points + times of the current game
• **Season**: all season data
• **Season Map**: all points, times, momentum chart
• **Goal Value**: values, scale, opponent names (saved games are kept)
• **Player Selection**: all players + goalies of the team
• Always with confirmation; **Cancel** = no change

⚠️ Avoid double counting
• After export "Keep data?": **OK** = keep data, **Cancel** = clear data
• Game already exported → warning before exporting again

📥 Backup
**⚠️ No liability for lost data.**
• **Create a backup after every game.**
• Data is stored on this device only. Clearing browser data or uninstalling the app = all data lost.
• **📥 Download Backup**: all data as JSON in "Downloads"
• **📤 Restore Backup**: load JSON file, replaces current data
• New device: backup on old device, restore on new one

💡 General controls
• Tap: +1
• Double tap: –1
• Long press: special function (enter time, reorder)
• **← Back**: previous page
• **☀️/🌙**: light/dark mode
• Reopened within 10 min: app starts on the last page

⭐ More buttons
• **Privacy Policy**, **Terms of Service**
• **⭐ Rate App**: rate in the Play Store
• **⭐ Get Pro**: Pro version in the Play Store (more teams, goalie stats, downloads, game clock)

________________________________________

👥 Player Selection

📋 Fields
• **Nr.**: jersey number
• **Name**: unique, stats are linked by name
• **Pos.**: Center / Wing / Defense (for Line Up and Season filter)
• Goalie rows: position G fixed
• **Checkbox**: player takes part in the game (Line Up, Game Center, goalie filter)

💡 Notes
• Missing player: untick instead of deleting, season data is kept
• Renaming = new player in the stats

🔄 Buttons
• **← Team Selection**: back
• **Line Up**: to the lineup
• **Game Center**: to game tracking
• **Reset**: delete all players + goalies (Season is kept)

________________________________________

📋 Line Up

🏒 Modes (**Change Line** switches)
• **BALANCED**: balanced lines, automatic (season stats, MVP)
• **POWER**: strongest lines, automatic
• **MANUELL**: tap position → choose player
• BALANCED/POWER: recalculated on every switch
• MANUELL: stays saved

✏️ Position (MANUELL mode)
• Choose player
• **Clear Position**: empty position
• **Cancel**: close

⏱️ Player out
• **Player out** → choose player = OUT (penalty), lineup adjusts
• Choose again = active again

🔄 Buttons
• **Player Selection**: player list
• **Game Center**: game tracking

________________________________________

📊 Season

✏️ Controls
• Tap: +1, double tap: –1 (+/- can be negative)
• Long press Time cell: enter time → **Add** / **Cancel**
• **Pos.**: filter Center / Wing / Defense
• Tap column header: sort up/down

🏒 Player stats
• Games: games
• Goals: goals
• Assists: assists
• Points: Goals + Assists
• +/-: goals for – goals against during ice time
• Ø +/-: +/- per game
• Shots: shots on goal
• Shots/Game: shots per game
• Shots %: Goals ÷ Shots
• Goals/Game: goals per game
• Points/Game: points per game
• Penalty: penalties
• Goal Value: goals weighted by opponent strength
• FaceOffs / Won / %: face-offs, won, rate
• Time: ice time
• MVP / MVP Points: rank / points (goals, assists, +/-, Shots %, Goal Value, ice time)

💡 Analysis
• Class: Points/Game, Shots %
• Team contribution: +/-, Ø +/-
• Opponent quality: Goal Value
• Overall: MVP Points

🔄 Buttons
• **← Back**: Game Center
• **Reset**: delete all season data – backup first

________________________________________

🏒 Game Center

👥 Ice time
• Tap name: timer start/stop, running = green
• **Light green mark**: last 5 stopped players (last line); disappears on start
• Tap time: +10 s
• Double tap time: –10 s
• Time colour: green = upper half (most ice time), red = lower half
• **⋮⋮** long press + drag: change order

📊 Stats
• Tap: +1, double tap: –1
• **+/-**: can be negative
• **Goals +1**: Goal Map opens (field → goal → time), counts Goal + Shot
• **Shot +1**: Goal Map opens (field), then back automatically
• Correction: double tap in Game Center

🥅 Opponent shots (Total row, Shot column: "own vs opponent")
• Tap: record opponent shot in Goal Map (goalie must be selected)
• Double tap: –1
• Goal against in Goal Map = automatically +1 opponent shot

📈 Total row
• Sum of all players
• FaceOffs Won: incl. rate %
• Time: Ø ice time

📤 Export Season
1. **Export Season**
2. Opponent name + strength (stars 0.5–5.0)
3. Confirm → Season updated, game saved in Goal Value (📁)
4. "Keep data?": **OK** = keep, **Cancel** = clear Game Center
• Already exported → warning

🔄 Buttons
• **Select Players**: Player Selection
• **Goal Map**, **Goal Value**, **Season**, **Season Map**, **Line Up**: to the page
• **Reset**: delete current game (Season, Goal Value, saved games are kept)
• **☀️/🌙**: light/dark mode

________________________________________

📈 Goal Value

📊 Table
• Rows: players, columns: opponents
• Cell: goals against this opponent (automatic on Export Season)
• Tap: +1, double tap: –1
• Opponent name: tap, edit
• Bottom row: opponent strength 0–5.0 (Ø of the stars of all games, editable)
• **Value**: sum of goals × opponent strength → Goal Value in Season and MVP

📁 Saved games
• **📁 count** in the opponent header → list with date and score
• **Load**: game into Game Center + Goal Map (replaces current data)
• **🗑**: delete game (Season stays unchanged)
• Exporting a loaded game again = counted twice → warning

🔄 Buttons
• **← Back**: Game Center
• **Add +**: new opponent column
• **Reset**: delete values, scale, opponent names (saved games are kept and reappear with the same opponent name)

________________________________________

🎯 Goal Map

🗺️ Layout
• Upper field green: own attempts
• Lower field red: opponent attempts
• Green goal: own goals, red goal: goals against
• Time buttons per period: top own goals, bottom goals against (time left 19–15 / 14–10 / 9–5 / 4–0)
• Points: green = own shot, red = opponent shot, grey = goal

🥅 Goalie
• **Goalie filter**: select active goalie
• Without goalie: no goals against possible

🎯 Goal (start: Goals +1 in Game Center)
1. Grey point in green half
2. Point in green goal
3. Green time button
• Then back to Game Center

🎯 Shot (start: Shot +1 in Game Center)
1. Point in green half → back automatically

🥅 Goal against
1. Long press red half (grey point) or start from Game Center
2. Point in red goal
3. Red time button
• Counts as opponent shot, assigned to the active goalie

🥅 Opponent shot
• Game Center: tap Shot cell in Total row → point in red half

✏️ Correct
• Tap point: delete
• Time button: tap +1, double tap –1
• Time buttons show the sum of all players
• +1/–1 applies to the player in the **player filter** (no filter: "anonymous")

🔍 Filters
• **Player filter**: only points/times of this player
• **Goalie filter**: only goals against/opponent shots of this goalie, sets active goalie

🔄 Buttons
• **← Back**: Game Center
• **Export Season Map**: add points + times to the Season Map; "Keep data?": **OK** = keep, **Cancel** = clear (opponent shots in Game Center are kept)
• **Reset**: delete points + times

________________________________________

🗺️ Season Map

📊 Content (view only)
• Field + goals: all shots/goals of the season
• Goals: count + % per goal area
• Time buttons: goals per game section
• Momentum chart: own goals (green) / goals against (red) per section

🔍 Filters
• **Player filter**: only this player (green values)
• **Goalie filter**: only this goalie (red values)
• No filter: whole team
• Momentum chart follows the filter

💡 Analysis
• Clusters on the field: dangerous zones (own / opponent)
• Goal areas: goalie weak spots, shooters' favourite corners
• Momentum: strong and weak game phases

🔄 Buttons
• **← Back**: Game Center
• **Reset**: delete points, times, momentum chart`,

            ru: `📋 Team Selection

👥 Команды
• 1 слот для команды (версия Pro: 3 команды)
• **Select**: выбрать команду → Player Selection
• **✏️**: изменить название команды → **Save** / **Cancel**
• Показано: количество введённых игроков

💡 Порядок работы в игре
1. Выбрать команду
2. Player Selection: ввести игроков, отметить участников игры
3. Line Up (по желанию): составить звенья
4. Game Center: вести игру в реальном времени
5. Goal Map: выбрать вратаря, отметить броски/голы
6. После игры: **Export Season Map** (Goal Map), затем **Export Season** (Game Center)
7. Анализ: Season, Season Map, Goal Value
8. Создать резервную копию, **Reset** в Game Center + Goal Map

📊 Обзор страниц
• **Game Center**: текущая игра
• **Goal Map**: позиции бросков/голов, время голов в игре
• **Season**: сумма всех экспортированных игр, MVP
• **Season Map**: сумма всех Goal Map, график Momentum
• **Goal Value**: голы против каждого соперника с весом; сохранённые игры (📁)
• Info на каждой странице: нажать на заголовок страницы

📁 Сохранённые игры
• Каждая игра при **Export Season** сохраняется у соперника в Goal Value
• **📁 число** в заголовке соперника → список с датой и счётом
• **Load**: вернуть игру в Game Center + Goal Map (заменяет текущие данные)
• **🗑**: удалить игру
• Загруженная игра уже есть в Season → повторный экспорт = предупреждение

🔄 Reset – что удаляется
• **Game Center**: текущая игра (статистика, время на льду, броски соперника)
• **Goal Map**: точки + время текущей игры
• **Season**: все данные сезона
• **Season Map**: все точки, время, график Momentum
• **Goal Value**: значения, шкала, названия соперников (сохранённые игры остаются)
• **Player Selection**: все игроки + вратари команды
• Всегда с подтверждением; **Cancel** = без изменений

⚠️ Избегать двойного подсчёта
• После экспорта «Keep data?»: **OK** = сохранить данные, **Cancel** = очистить данные
• Игра уже экспортирована → предупреждение перед повторным экспортом

📥 Резервная копия
**⚠️ Мы не несём ответственности за потерянные данные.**
• **Создавайте резервную копию после каждой игры.**
• Данные хранятся только на этом устройстве. Очистка данных браузера или удаление приложения = все данные потеряны.
• **📥 Download Backup**: все данные в формате JSON в папку «Загрузки»
• **📤 Restore Backup**: загрузить файл JSON, заменяет текущие данные
• Новое устройство: резервная копия на старом, восстановление на новом

💡 Общее управление
• Нажатие: +1
• Двойное нажатие: –1
• Долгое нажатие: особая функция (ввод времени, перемещение)
• **← Back**: предыдущая страница
• **☀️/🌙**: светлая/тёмная тема
• Повторное открытие в течение 10 мин.: приложение откроется на последней странице

⭐ Другие кнопки
• **Privacy Policy**, **Terms of Service**
• **⭐ Rate App**: оценить в Play Store
• **⭐ Get Pro**: версия Pro в Play Store (больше команд, статистика вратарей, загрузки, игровые часы)

________________________________________

👥 Player Selection

📋 Поля
• **Nr.**: игровой номер
• **Name**: уникальное, статистика привязана к имени
• **Pos.**: Center / Wing / Defense (для Line Up и фильтра в Season)
• Строки вратарей: позиция G фиксирована
• **Галочка**: игрок участвует в игре (Line Up, Game Center, фильтр вратарей)

💡 Примечания
• Отсутствующий игрок: снять галочку вместо удаления, данные сезона сохраняются
• Изменение имени = новый игрок в статистике

🔄 Кнопки
• **← Team Selection**: назад
• **Line Up**: к составу
• **Game Center**: к записи игры
• **Reset**: удалить всех игроков + вратарей (Season сохраняется)

________________________________________

📋 Line Up

🏒 Режимы (переключение **Change Line**)
• **BALANCED**: сбалансированные звенья, автоматически (статистика сезона, MVP)
• **POWER**: сильнейшие звенья, автоматически
• **MANUELL**: нажать позицию → выбрать игрока
• BALANCED/POWER: пересчитываются при каждом переключении
• MANUELL: сохраняется

✏️ Позиция (режим MANUELL)
• Выбрать игрока
• **Clear Position**: очистить позицию
• **Cancel**: закрыть

⏱️ Player out
• **Player out** → выбрать игрока = OUT (удаление), состав подстраивается
• Выбрать снова = снова активен

🔄 Кнопки
• **Player Selection**: список игроков
• **Game Center**: запись игры

________________________________________

📊 Season

✏️ Управление
• Нажатие: +1, двойное нажатие: –1 (+/- может быть отрицательным)
• Долгое нажатие на ячейку Time: ввести время → **Add** / **Cancel**
• **Pos.**: фильтр Center / Wing / Defense
• Нажать заголовок столбца: сортировка по возрастанию/убыванию

🏒 Статистика игроков
• Games: игры
• Goals: голы
• Assists: передачи
• Points: Goals + Assists
• +/-: голы забитые – пропущенные во время смены
• Ø +/-: +/- за игру
• Shots: броски в створ
• Shots/Game: броски за игру
• Shots %: Goals ÷ Shots
• Goals/Game: голы за игру
• Points/Game: очки за игру
• Penalty: штрафы
• Goal Value: голы с учётом силы соперника
• FaceOffs / Won / %: вбрасывания, выиграно, процент
• Time: время на льду
• MVP / MVP Points: место / очки (голы, передачи, +/-, Shots %, Goal Value, время на льду)

💡 Анализ
• Класс: Points/Game, Shots %
• Вклад в команду: +/-, Ø +/-
• Качество соперника: Goal Value
• Итог: MVP Points

🔄 Кнопки
• **← Back**: Game Center
• **Reset**: удалить все данные сезона – сначала резервная копия

________________________________________

🏒 Game Center

👥 Время на льду
• Нажать на имя: таймер старт/стоп, активный = зелёный
• **Светло-зелёная отметка**: последние 5 остановленных игроков (последнее звено); исчезает при старте
• Нажать на время: +10 с
• Двойное нажатие на время: –10 с
• Цвет времени: зелёный = верхняя половина (больше всего времени), красный = нижняя половина
• **⋮⋮** долгое нажатие + перетаскивание: изменить порядок

📊 Статистика
• Нажатие: +1, двойное нажатие: –1
• **+/-**: может быть отрицательным
• **Goals +1**: открывается Goal Map (поле → ворота → время), засчитывается Goal + Shot
• **Shot +1**: открывается Goal Map (поле), затем автоматический возврат
• Исправление: двойное нажатие в Game Center

🥅 Броски соперника (строка Total, столбец Shot: «свои vs соперник»)
• Нажатие: записать бросок соперника в Goal Map (вратарь должен быть выбран)
• Двойное нажатие: –1
• Пропущенный гол в Goal Map = автоматически +1 бросок соперника

📈 Строка Total
• Сумма всех игроков
• FaceOffs Won: вкл. процент
• Время: Ø время на льду

📤 Export Season
1. **Export Season**
2. Название соперника + сила (звёзды 0.5–5.0)
3. Подтвердить → Season обновлена, игра сохранена в Goal Value (📁)
4. «Keep data?»: **OK** = сохранить, **Cancel** = очистить Game Center
• Уже экспортировано → предупреждение

🔄 Кнопки
• **Select Players**: Player Selection
• **Goal Map**, **Goal Value**, **Season**, **Season Map**, **Line Up**: к странице
• **Reset**: удалить текущую игру (Season, Goal Value, сохранённые игры остаются)
• **☀️/🌙**: светлая/тёмная тема

________________________________________

📈 Goal Value

📊 Таблица
• Строки: игроки, столбцы: соперники
• Ячейка: голы против этого соперника (автоматически при Export Season)
• Нажатие: +1, двойное нажатие: –1
• Название соперника: нажать, изменить
• Нижняя строка: сила соперника 0–5.0 (Ø звёзд всех игр, можно изменить)
• **Value**: сумма голы × сила соперника → Goal Value в Season и MVP

📁 Сохранённые игры
• **📁 число** в заголовке соперника → список с датой и счётом
• **Load**: игра в Game Center + Goal Map (заменяет текущие данные)
• **🗑**: удалить игру (Season не меняется)
• Повторный экспорт загруженной игры = двойной подсчёт → предупреждение

🔄 Кнопки
• **← Back**: Game Center
• **Add +**: новый столбец соперника
• **Reset**: удалить значения, шкалу, названия соперников (сохранённые игры остаются и появляются снова при том же названии)

________________________________________

🎯 Goal Map

🗺️ Устройство
• Верхнее поле зелёное: свои атаки
• Нижнее поле красное: атаки соперника
• Зелёные ворота: свои голы, красные ворота: пропущенные голы
• Кнопки времени по периодам: сверху свои голы, снизу пропущенные (оставшееся время 19–15 / 14–10 / 9–5 / 4–0)
• Точки: зелёная = свой бросок, красная = бросок соперника, серая = гол

🥅 Вратарь
• **Фильтр вратарей**: выбрать активного вратаря
• Без вратаря: пропущенные голы невозможны

🎯 Гол (старт: Goals +1 в Game Center)
1. Серая точка в зелёной половине
2. Точка в зелёных воротах
3. Зелёная кнопка времени
• Затем возврат в Game Center

🎯 Бросок (старт: Shot +1 в Game Center)
1. Точка в зелёной половине → автоматический возврат

🥅 Пропущенный гол
1. Долгое нажатие на красную половину (серая точка) или старт из Game Center
2. Точка в красных воротах
3. Красная кнопка времени
• Считается броском соперника, привязывается к активному вратарю

🥅 Бросок соперника
• Game Center: нажать ячейку Shot в строке Total → точка в красной половине

✏️ Исправление
• Нажать на точку: удалить
• Кнопка времени: нажатие +1, двойное нажатие –1
• Кнопки времени показывают сумму всех игроков
• +1/–1 относится к игроку в **фильтре игроков** (без фильтра: «anonymous»)

🔍 Фильтры
• **Фильтр игроков**: только точки/время этого игрока
• **Фильтр вратарей**: только пропущенные голы/броски соперника этого вратаря, задаёт активного вратаря

🔄 Кнопки
• **← Back**: Game Center
• **Export Season Map**: добавить точки + время в Season Map; «Keep data?»: **OK** = сохранить, **Cancel** = очистить (броски соперника в Game Center сохраняются)
• **Reset**: удалить точки + время

________________________________________

🗺️ Season Map

📊 Содержание (только просмотр)
• Поле + ворота: все броски/голы сезона
• Ворота: количество + % по зонам ворот
• Кнопки времени: голы по отрезкам игры
• График Momentum: свои голы (зелёный) / пропущенные (красный) по отрезкам

🔍 Фильтры
• **Фильтр игроков**: только этот игрок (зелёные значения)
• **Фильтр вратарей**: только этот вратарь (красные значения)
• Без фильтра: вся команда
• График Momentum следует фильтру

💡 Анализ
• Скопления на поле: опасные зоны (свои / соперника)
• Зоны ворот: слабые места вратаря, любимые углы бомбардиров
• Momentum: сильные и слабые фазы игры

🔄 Кнопки
• **← Back**: Game Center
• **Reset**: удалить точки, время, график Momentum`,

            sv: `📋 Team Selection

👥 Lag
• 1 lagplats (Pro-version: 3 lag)
• **Select**: välj lag → Player Selection
• **✏️**: byt lagnamn → **Save** / **Cancel**
• Visar: antal registrerade spelare

💡 Matchförlopp
1. Välj lag
2. Player Selection: registrera spelare, bocka för matchen
3. Line Up (valfritt): skapa kedjor
4. Game Center: registrera matchen live
5. Goal Map: välj målvakt, placera skott/mål
6. Efter matchen: **Export Season Map** (Goal Map), sedan **Export Season** (Game Center)
7. Analysera: Season, Season Map, Goal Value
8. Skapa backup, **Reset** i Game Center + Goal Map

📊 Sidöversikt
• **Game Center**: pågående match
• **Goal Map**: skott-/målpositioner, måltider i matchen
• **Season**: summa av alla exporterade matcher, MVP
• **Season Map**: summa av alla Goal Maps, momentum-diagram
• **Goal Value**: mål per motståndare, viktade; sparade matcher (📁)
• Info per sida: tryck på sidtiteln

📁 Sparade matcher
• Varje match sparas vid **Export Season** hos motståndaren i Goal Value
• **📁 antal** i motståndarens rubrik → lista med datum och resultat
• **Load**: matchen tillbaka till Game Center + Goal Map (ersätter aktuell data)
• **🗑**: radera match
• Laddad match finns redan i Season → ny export = varning

🔄 Reset – vad raderas
• **Game Center**: aktuell match (statistik, istid, motståndarskott)
• **Goal Map**: punkter + tider för aktuell match
• **Season**: all säsongsdata
• **Season Map**: alla punkter, tider, momentum-diagram
• **Goal Value**: värden, skala, motståndarnamn (sparade matcher finns kvar)
• **Player Selection**: alla spelare + målvakter i laget
• Alltid med bekräftelse; **Cancel** = ingen ändring

⚠️ Undvik dubbelräkning
• Efter export "Keep data?": **OK** = behåll data, **Cancel** = töm data
• Match redan exporterad → varning före ny export

📥 Backup
**⚠️ Vi tar inget ansvar för förlorad data.**
• **Skapa backup efter varje match.**
• Data sparas bara på den här enheten. Rensa webbläsardata eller avinstallera appen = all data borta.
• **📥 Download Backup**: all data som JSON i "Nedladdningar"
• **📤 Restore Backup**: ladda JSON-fil, ersätter aktuell data
• Ny enhet: backup på gamla enheten, restore på nya

💡 Allmän användning
• Tryck: +1
• Dubbeltryck: –1
• Långt tryck: specialfunktion (ange tid, flytta)
• **← Back**: föregående sida
• **☀️/🌙**: ljust/mörkt läge
• Öppnas igen inom 10 min: appen startar på senaste sidan

⭐ Fler knappar
• **Privacy Policy**, **Terms of Service**
• **⭐ Rate App**: betygsätt i Play Store
• **⭐ Get Pro**: Pro-version i Play Store (fler lag, målvaktsstatistik, nedladdningar, matchklocka)

________________________________________

👥 Player Selection

📋 Fält
• **Nr.**: tröjnummer
• **Name**: unikt, statistiken kopplas via namnet
• **Pos.**: Center / Wing / Defense (för Line Up och Season-filter)
• Målvaktsrader: position G fast
• **Bock**: spelaren är med i matchen (Line Up, Game Center, målvaktsfilter)

💡 Tips
• Saknad spelare: avbocka i stället för att radera, säsongsdata finns kvar
• Namnbyte = ny spelare i statistiken

🔄 Knappar
• **← Team Selection**: tillbaka
• **Line Up**: till uppställningen
• **Game Center**: till matchregistrering
• **Reset**: radera alla spelare + målvakter (Season finns kvar)

________________________________________

📋 Line Up

🏒 Lägen (**Change Line** växlar)
• **BALANCED**: jämna kedjor, automatiskt (säsongsstatistik, MVP)
• **POWER**: starkaste kedjorna, automatiskt
• **MANUELL**: tryck på position → välj spelare
• BALANCED/POWER: beräknas om vid varje byte
• MANUELL: sparas

✏️ Position (läge MANUELL)
• Välj spelare
• **Clear Position**: töm position
• **Cancel**: stäng

⏱️ Player out
• **Player out** → välj spelare = OUT (utvisning), uppställningen anpassas
• Välj igen = aktiv igen

🔄 Knappar
• **Player Selection**: spelarlista
• **Game Center**: matchregistrering

________________________________________

📊 Season

✏️ Användning
• Tryck: +1, dubbeltryck: –1 (+/- kan bli negativt)
• Långt tryck på Time-cellen: ange tid → **Add** / **Cancel**
• **Pos.**: filter Center / Wing / Defense
• Tryck på kolumnrubrik: sortera stigande/fallande

🏒 Spelarstatistik
• Games: matcher
• Goals: mål
• Assists: assist
• Points: Goals + Assists
• +/-: mål för – mål emot under istiden
• Ø +/-: +/- per match
• Shots: skott på mål
• Shots/Game: skott per match
• Shots %: Goals ÷ Shots
• Goals/Game: mål per match
• Points/Game: poäng per match
• Penalty: utvisningar
• Goal Value: mål viktade efter motståndarens styrka
• FaceOffs / Won / %: tekningar, vunna, andel
• Time: istid
• MVP / MVP Points: placering / poäng (mål, assist, +/-, Shots %, Goal Value, istid)

💡 Analys
• Klass: Points/Game, Shots %
• Lagbidrag: +/-, Ø +/-
• Motståndarkvalitet: Goal Value
• Totalt: MVP Points

🔄 Knappar
• **← Back**: Game Center
• **Reset**: radera all säsongsdata – backup först

________________________________________

🏒 Game Center

👥 Istid
• Tryck på namnet: timer start/stopp, igång = grön
• **Ljusgrön markering**: de 5 senast stoppade spelarna (senaste kedjan); försvinner vid start
• Tryck på tiden: +10 s
• Dubbeltryck på tiden: –10 s
• Tidsfärg: grön = övre halvan (mest istid), röd = nedre halvan
• **⋮⋮** långt tryck + dra: ändra ordning

📊 Statistik
• Tryck: +1, dubbeltryck: –1
• **+/-**: kan bli negativt
• **Goals +1**: Goal Map öppnas (plan → mål → tid), räknar Goal + Shot
• **Shot +1**: Goal Map öppnas (plan), sedan automatiskt tillbaka
• Korrigering: dubbeltryck i Game Center

🥅 Motståndarskott (Total-raden, kolumn Shot: "egna vs motståndare")
• Tryck: registrera motståndarskott i Goal Map (målvakt måste vara vald)
• Dubbeltryck: –1
• Insläppt mål i Goal Map = automatiskt +1 motståndarskott

📈 Total-raden
• Summa av alla spelare
• FaceOffs Won: inkl. andel %
• Tid: Ø istid

📤 Export Season
1. **Export Season**
2. Motståndarnamn + styrka (stjärnor 0.5–5.0)
3. Bekräfta → Season uppdaterad, matchen sparad i Goal Value (📁)
4. "Keep data?": **OK** = behåll, **Cancel** = töm Game Center
• Redan exporterad → varning

🔄 Knappar
• **Select Players**: Player Selection
• **Goal Map**, **Goal Value**, **Season**, **Season Map**, **Line Up**: till sidan
• **Reset**: radera aktuell match (Season, Goal Value, sparade matcher finns kvar)
• **☀️/🌙**: ljust/mörkt läge

________________________________________

📈 Goal Value

📊 Tabell
• Rader: spelare, kolumner: motståndare
• Cell: mål mot denna motståndare (automatiskt vid Export Season)
• Tryck: +1, dubbeltryck: –1
• Motståndarnamn: tryck, ändra
• Nedersta raden: motståndarens styrka 0–5.0 (Ø av stjärnorna i alla matcher, kan ändras)
• **Value**: summa mål × motståndarstyrka → Goal Value i Season och MVP

📁 Sparade matcher
• **📁 antal** i motståndarens rubrik → lista med datum och resultat
• **Load**: matchen till Game Center + Goal Map (ersätter aktuell data)
• **🗑**: radera match (Season ändras inte)
• Laddad match exporterad igen = räknas dubbelt → varning

🔄 Knappar
• **← Back**: Game Center
• **Add +**: ny motståndarkolumn
• **Reset**: radera värden, skala, motståndarnamn (sparade matcher finns kvar och visas igen med samma motståndarnamn)

________________________________________

🎯 Goal Map

🗺️ Uppbyggnad
• Övre planhalvan grön: egna avslut
• Nedre planhalvan röd: motståndarens avslut
• Grönt mål: egna mål, rött mål: insläppta mål
• Tidsknappar per period: överst egna mål, nederst insläppta (återstående tid 19–15 / 14–10 / 9–5 / 4–0)
• Punkter: grön = eget skott, röd = motståndarskott, grå = mål

🥅 Målvakt
• **Målvaktsfilter**: välj aktiv målvakt
• Utan målvakt: inga insläppta mål möjliga

🎯 Mål (start: Goals +1 i Game Center)
1. Grå punkt i gröna halvan
2. Punkt i gröna målet
3. Grön tidsknapp
• Sedan tillbaka till Game Center

🎯 Skott (start: Shot +1 i Game Center)
1. Punkt i gröna halvan → automatiskt tillbaka

🥅 Insläppt mål
1. Långt tryck på röda halvan (grå punkt) eller start från Game Center
2. Punkt i röda målet
3. Röd tidsknapp
• Räknas som motståndarskott, kopplas till aktiv målvakt

🥅 Motståndarskott
• Game Center: tryck på Shot-cellen i Total-raden → punkt i röda halvan

✏️ Korrigera
• Tryck på punkt: radera
• Tidsknapp: tryck +1, dubbeltryck –1
• Tidsknapparna visar summan av alla spelare
• +1/–1 gäller spelaren i **spelarfiltret** (utan filter: "anonymous")

🔍 Filter
• **Spelarfilter**: bara punkter/tider för denna spelare
• **Målvaktsfilter**: bara insläppta mål/motståndarskott för denna målvakt, sätter aktiv målvakt

🔄 Knappar
• **← Back**: Game Center
• **Export Season Map**: lägg till punkter + tider i Season Map; "Keep data?": **OK** = behåll, **Cancel** = töm (motståndarskott i Game Center finns kvar)
• **Reset**: radera punkter + tider

________________________________________

🗺️ Season Map

📊 Innehåll (endast visning)
• Plan + mål: alla skott/mål under säsongen
• Mål: antal + % per målområde
• Tidsknappar: mål per matchavsnitt
• Momentum-diagram: egna mål (grönt) / insläppta (rött) per avsnitt

🔍 Filter
• **Spelarfilter**: bara denna spelare (gröna värden)
• **Målvaktsfilter**: bara denna målvakt (röda värden)
• Utan filter: hela laget
• Momentum-diagrammet följer filtret

💡 Analys
• Ansamlingar på planen: farliga zoner (egna / motståndarens)
• Målområden: målvaktens svagheter, skyttarnas favorithörn
• Momentum: starka och svaga matchfaser

🔄 Knappar
• **← Back**: Game Center
• **Reset**: radera punkter, tider, momentum-diagram`,

            fi: `📋 Team Selection

👥 Joukkueet
• 1 joukkuepaikka (Pro-versio: 3 joukkuetta)
• **Select**: valitse joukkue → Player Selection
• **✏️**: muuta joukkueen nimeä → **Save** / **Cancel**
• Näyttää: syötettyjen pelaajien määrän

💡 Pelin kulku
1. Valitse joukkue
2. Player Selection: syötä pelaajat, rastita peliin osallistuvat
3. Line Up (valinnainen): luo ketjut
4. Game Center: kirjaa peli reaaliajassa
5. Goal Map: valitse maalivahti, merkitse laukaukset/maalit
6. Pelin jälkeen: **Export Season Map** (Goal Map), sitten **Export Season** (Game Center)
7. Analysoi: Season, Season Map, Goal Value
8. Luo varmuuskopio, **Reset** Game Centerissä + Goal Mapissa

📊 Sivujen yleiskatsaus
• **Game Center**: käynnissä oleva peli
• **Goal Map**: laukaus-/maalisijainnit, pelin maaliajat
• **Season**: kaikkien vietyjen pelien summa, MVP
• **Season Map**: kaikkien Goal Mapien summa, momentum-kaavio
• **Goal Value**: maalit vastustajittain painotettuina; tallennetut pelit (📁)
• Info joka sivulla: napauta sivun otsikkoa

📁 Tallennetut pelit
• Jokainen peli tallennetaan **Export Seasonissa** vastustajan kohdalle Goal Valueen
• **📁 määrä** vastustajan otsikossa → lista päivämäärällä ja tuloksella
• **Load**: peli takaisin Game Centeriin + Goal Mapiin (korvaa nykyiset tiedot)
• **🗑**: poista peli
• Ladattu peli on jo Seasonissa → uusi vienti = varoitus

🔄 Reset – mitä poistetaan
• **Game Center**: nykyinen peli (tilastot, peliaika, vastustajan laukaukset)
• **Goal Map**: nykyisen pelin pisteet + ajat
• **Season**: kaikki kauden tiedot
• **Season Map**: kaikki pisteet, ajat, momentum-kaavio
• **Goal Value**: arvot, asteikko, vastustajien nimet (tallennetut pelit säilyvät)
• **Player Selection**: joukkueen kaikki pelaajat + maalivahdit
• Aina vahvistuksella; **Cancel** = ei muutosta

⚠️ Vältä tuplalaskenta
• Viennin jälkeen "Keep data?": **OK** = säilytä tiedot, **Cancel** = tyhjennä tiedot
• Peli jo viety → varoitus ennen uutta vientiä

📥 Varmuuskopio
**⚠️ Emme vastaa kadonneista tiedoista.**
• **Luo varmuuskopio jokaisen pelin jälkeen.**
• Tiedot ovat vain tällä laitteella. Selaimen tietojen tyhjennys tai sovelluksen poisto = kaikki tiedot menetetään.
• **📥 Download Backup**: kaikki tiedot JSON-tiedostona "Lataukset"-kansioon
• **📤 Restore Backup**: lataa JSON-tiedosto, korvaa nykyiset tiedot
• Uusi laite: varmuuskopio vanhalla laitteella, palautus uudella

💡 Yleinen käyttö
• Napautus: +1
• Kaksoisnapautus: –1
• Pitkä painallus: erikoistoiminto (ajan syöttö, siirto)
• **← Back**: edellinen sivu
• **☀️/🌙**: vaalea/tumma tila
• Avataan uudelleen 10 min sisällä: sovellus aukeaa viimeisimmälle sivulle

⭐ Muut painikkeet
• **Privacy Policy**, **Terms of Service**
• **⭐ Rate App**: arvostele Play Kaupassa
• **⭐ Get Pro**: Pro-versio Play Kaupassa (enemmän joukkueita, maalivahtitilastot, lataukset, pelikello)

________________________________________

👥 Player Selection

📋 Kentät
• **Nr.**: pelinumero
• **Name**: yksilöllinen, tilastot yhdistetään nimeen
• **Pos.**: Center / Wing / Defense (Line Upia ja Season-suodatinta varten)
• Maalivahtirivit: pelipaikka G kiinteä
• **Rasti**: pelaaja mukana pelissä (Line Up, Game Center, maalivahtisuodatin)

💡 Huomiot
• Puuttuva pelaaja: poista rasti poistamisen sijaan, kauden tiedot säilyvät
• Nimen muutos = uusi pelaaja tilastoissa

🔄 Painikkeet
• **← Team Selection**: takaisin
• **Line Up**: kokoonpanoon
• **Game Center**: pelin kirjaukseen
• **Reset**: poista kaikki pelaajat + maalivahdit (Season säilyy)

________________________________________

📋 Line Up

🏒 Tilat (**Change Line** vaihtaa)
• **BALANCED**: tasaiset ketjut, automaattisesti (kauden tilastot, MVP)
• **POWER**: vahvimmat ketjut, automaattisesti
• **MANUELL**: napauta pelipaikkaa → valitse pelaaja
• BALANCED/POWER: lasketaan uudelleen joka vaihdossa
• MANUELL: säilyy tallennettuna

✏️ Pelipaikka (tila MANUELL)
• Valitse pelaaja
• **Clear Position**: tyhjennä pelipaikka
• **Cancel**: sulje

⏱️ Player out
• **Player out** → valitse pelaaja = OUT (jäähy), kokoonpano mukautuu
• Valitse uudelleen = taas aktiivinen

🔄 Painikkeet
• **Player Selection**: pelaajalista
• **Game Center**: pelin kirjaus

________________________________________

📊 Season

✏️ Käyttö
• Napautus: +1, kaksoisnapautus: –1 (+/- voi olla negatiivinen)
• Pitkä painallus Time-soluun: syötä aika → **Add** / **Cancel**
• **Pos.**: suodatin Center / Wing / Defense
• Napauta sarakeotsikkoa: lajittele nouseva/laskeva

🏒 Pelaajatilastot
• Games: pelit
• Goals: maalit
• Assists: syötöt
• Points: Goals + Assists
• +/-: tehdyt – päästetyt maalit peliajalla
• Ø +/-: +/- per peli
• Shots: laukaukset maalia kohti
• Shots/Game: laukaukset per peli
• Shots %: Goals ÷ Shots
• Goals/Game: maalit per peli
• Points/Game: pisteet per peli
• Penalty: jäähyt
• Goal Value: maalit painotettuna vastustajan vahvuudella
• FaceOffs / Won / %: aloitukset, voitetut, prosentti
• Time: peliaika
• MVP / MVP Points: sijoitus / pisteet (maalit, syötöt, +/-, Shots %, Goal Value, peliaika)

💡 Analyysi
• Taso: Points/Game, Shots %
• Joukkuepanos: +/-, Ø +/-
• Vastustajan taso: Goal Value
• Kokonaisuus: MVP Points

🔄 Painikkeet
• **← Back**: Game Center
• **Reset**: poista kaikki kauden tiedot – ensin varmuuskopio

________________________________________

🏒 Game Center

👥 Peliaika
• Napauta nimeä: ajastin käyntiin/seis, käynnissä = vihreä
• **Vaaleanvihreä merkintä**: 5 viimeksi pysäytettyä pelaajaa (viimeisin ketju); katoaa käynnistettäessä
• Napauta aikaa: +10 s
• Kaksoisnapauta aikaa: –10 s
• Ajan väri: vihreä = yläpuolisko (eniten peliaikaa), punainen = alapuolisko
• **⋮⋮** pitkä painallus + veto: muuta järjestystä

📊 Tilastot
• Napautus: +1, kaksoisnapautus: –1
• **+/-**: voi olla negatiivinen
• **Goals +1**: Goal Map aukeaa (kenttä → maali → aika), laskee Goal + Shot
• **Shot +1**: Goal Map aukeaa (kenttä), sitten automaattisesti takaisin
• Korjaus: kaksoisnapautus Game Centerissä

🥅 Vastustajan laukaukset (Total-rivi, sarake Shot: "omat vs vastustaja")
• Napautus: kirjaa vastustajan laukaus Goal Mapiin (maalivahti oltava valittuna)
• Kaksoisnapautus: –1
• Päästetty maali Goal Mapissa = automaattisesti +1 vastustajan laukaus

📈 Total-rivi
• Kaikkien pelaajien summa
• FaceOffs Won: sis. prosentin
• Aika: Ø peliaika

📤 Export Season
1. **Export Season**
2. Vastustajan nimi + vahvuus (tähdet 0.5–5.0)
3. Vahvista → Season päivitetty, peli tallennettu Goal Valueen (📁)
4. "Keep data?": **OK** = säilytä, **Cancel** = tyhjennä Game Center
• Jo viety → varoitus

🔄 Painikkeet
• **Select Players**: Player Selection
• **Goal Map**, **Goal Value**, **Season**, **Season Map**, **Line Up**: sivulle
• **Reset**: poista nykyinen peli (Season, Goal Value, tallennetut pelit säilyvät)
• **☀️/🌙**: vaalea/tumma tila

________________________________________

📈 Goal Value

📊 Taulukko
• Rivit: pelaajat, sarakkeet: vastustajat
• Solu: maalit tätä vastustajaa vastaan (automaattisesti Export Seasonissa)
• Napautus: +1, kaksoisnapautus: –1
• Vastustajan nimi: napauta, muokkaa
• Alin rivi: vastustajan vahvuus 0–5.0 (kaikkien pelien tähtien Ø, muokattavissa)
• **Value**: maalien summa × vastustajan vahvuus → Goal Value Seasonissa ja MVP:ssä

📁 Tallennetut pelit
• **📁 määrä** vastustajan otsikossa → lista päivämäärällä ja tuloksella
• **Load**: peli Game Centeriin + Goal Mapiin (korvaa nykyiset tiedot)
• **🗑**: poista peli (Season ei muutu)
• Ladatun pelin uusi vienti = lasketaan kahdesti → varoitus

🔄 Painikkeet
• **← Back**: Game Center
• **Add +**: uusi vastustajasarake
• **Reset**: poista arvot, asteikko, vastustajien nimet (tallennetut pelit säilyvät ja näkyvät taas samalla vastustajan nimellä)

________________________________________

🎯 Goal Map

🗺️ Rakenne
• Kentän yläosa vihreä: omat yritykset
• Kentän alaosa punainen: vastustajan yritykset
• Vihreä maali: omat maalit, punainen maali: päästetyt maalit
• Aikapainikkeet erittäin: ylhäällä omat maalit, alhaalla päästetyt (jäljellä oleva aika 19–15 / 14–10 / 9–5 / 4–0)
• Pisteet: vihreä = oma laukaus, punainen = vastustajan laukaus, harmaa = maali

🥅 Maalivahti
• **Maalivahtisuodatin**: valitse aktiivinen maalivahti
• Ilman maalivahtia: päästettyjä maaleja ei voi kirjata

🎯 Maali (aloitus: Goals +1 Game Centerissä)
1. Harmaa piste vihreälle puoliskolle
2. Piste vihreään maaliin
3. Vihreä aikapainike
• Sitten takaisin Game Centeriin

🎯 Laukaus (aloitus: Shot +1 Game Centerissä)
1. Piste vihreälle puoliskolle → automaattisesti takaisin

🥅 Päästetty maali
1. Pitkä painallus punaiselle puoliskolle (harmaa piste) tai aloitus Game Centeristä
2. Piste punaiseen maaliin
3. Punainen aikapainike
• Lasketaan vastustajan laukaukseksi, kohdistetaan aktiiviselle maalivahdille

🥅 Vastustajan laukaus
• Game Center: napauta Shot-solua Total-rivillä → piste punaiselle puoliskolle

✏️ Korjaus
• Napauta pistettä: poista
• Aikapainike: napautus +1, kaksoisnapautus –1
• Aikapainikkeet näyttävät kaikkien pelaajien summan
• +1/–1 koskee **pelaajasuodattimessa** valittua pelaajaa (ilman suodatinta: "anonymous")

🔍 Suodattimet
• **Pelaajasuodatin**: vain tämän pelaajan pisteet/ajat
• **Maalivahtisuodatin**: vain tämän maalivahdin päästetyt maalit/vastustajan laukaukset, asettaa aktiivisen maalivahdin

🔄 Painikkeet
• **← Back**: Game Center
• **Export Season Map**: lisää pisteet + ajat Season Mapiin; "Keep data?": **OK** = säilytä, **Cancel** = tyhjennä (vastustajan laukaukset Game Centerissä säilyvät)
• **Reset**: poista pisteet + ajat

________________________________________

🗺️ Season Map

📊 Sisältö (vain katselu)
• Kenttä + maalit: kauden kaikki laukaukset/maalit
• Maalit: määrä + % maalialueittain
• Aikapainikkeet: maalit pelijaksoittain
• Momentum-kaavio: omat maalit (vihreä) / päästetyt (punainen) jaksoittain

🔍 Suodattimet
• **Pelaajasuodatin**: vain tämä pelaaja (vihreät arvot)
• **Maalivahtisuodatin**: vain tämä maalivahti (punaiset arvot)
• Ilman suodatinta: koko joukkue
• Momentum-kaavio seuraa suodatinta

💡 Analyysi
• Kasaumat kentällä: vaaralliset alueet (omat / vastustajan)
• Maalialueet: maalivahdin heikkoudet, ampujien suosikkikulmat
• Momentum: vahvat ja heikot pelivaiheet

🔄 Painikkeet
• **← Back**: Game Center
• **Reset**: poista pisteet, ajat, momentum-kaavio`,

            fr: `📋 Team Selection

👥 Équipes
• 1 emplacement d'équipe (version Pro : 3 équipes)
• **Select** : choisir l'équipe → Player Selection
• **✏️** : renommer l'équipe → **Save** / **Cancel**
• Affiche : nombre de joueurs saisis

💡 Déroulement d'un match
1. Choisir l'équipe
2. Player Selection : saisir les joueurs, cocher pour le match
3. Line Up (facultatif) : créer les lignes
4. Game Center : saisir le match en direct
5. Goal Map : choisir le gardien, placer tirs/buts
6. Après le match : **Export Season Map** (Goal Map), puis **Export Season** (Game Center)
7. Analyser : Season, Season Map, Goal Value
8. Créer une sauvegarde, **Reset** Game Center + Goal Map

📊 Aperçu des pages
• **Game Center** : match en cours
• **Goal Map** : positions des tirs/buts, minutes des buts du match
• **Season** : total de tous les matchs exportés, MVP
• **Season Map** : total de toutes les Goal Maps, graphique Momentum
• **Goal Value** : buts par adversaire, pondérés ; matchs enregistrés (📁)
• Info par page : toucher le titre de la page

📁 Matchs enregistrés
• Chaque match est enregistré chez l'adversaire dans Goal Value lors de l'**Export Season**
• **📁 nombre** dans l'en-tête de l'adversaire → liste avec date et score
• **Load** : match de retour dans Game Center + Goal Map (remplace les données actuelles)
• **🗑** : supprimer le match
• Match chargé déjà dans Season → nouvel export = avertissement

🔄 Reset – ce qui est supprimé
• **Game Center** : match en cours (statistiques, temps de glace, tirs adverses)
• **Goal Map** : points + temps du match en cours
• **Season** : toutes les données de saison
• **Season Map** : tous les points, temps, graphique Momentum
• **Goal Value** : valeurs, échelle, noms des adversaires (les matchs enregistrés sont conservés)
• **Player Selection** : tous les joueurs + gardiens de l'équipe
• Toujours avec confirmation ; **Cancel** = aucun changement

⚠️ Éviter le double comptage
• Après l'export « Keep data? » : **OK** = garder les données, **Cancel** = vider les données
• Match déjà exporté → avertissement avant un nouvel export

📥 Sauvegarde
**⚠️ Nous déclinons toute responsabilité en cas de perte de données.**
• **Créer une sauvegarde après chaque match.**
• Données uniquement sur cet appareil. Effacer les données du navigateur ou désinstaller l'app = toutes les données perdues.
• **📥 Download Backup** : toutes les données en JSON dans « Téléchargements »
• **📤 Restore Backup** : charger le fichier JSON, remplace les données actuelles
• Nouvel appareil : sauvegarde sur l'ancien, restauration sur le nouveau

💡 Utilisation générale
• Toucher : +1
• Double toucher : –1
• Appui long : fonction spéciale (saisir un temps, déplacer)
• **← Back** : page précédente
• **☀️/🌙** : mode clair/sombre
• Réouverture dans les 10 min : l'app démarre sur la dernière page

⭐ Autres boutons
• **Privacy Policy**, **Terms of Service**
• **⭐ Rate App** : noter dans le Play Store
• **⭐ Get Pro** : version Pro dans le Play Store (plus d'équipes, stats gardiens, téléchargements, horloge de match)

________________________________________

👥 Player Selection

📋 Champs
• **Nr.** : numéro de maillot
• **Name** : unique, les statistiques sont liées au nom
• **Pos.** : Center / Wing / Defense (pour Line Up et filtre Season)
• Lignes gardien : position G fixe
• **Case cochée** : joueur présent au match (Line Up, Game Center, filtre gardien)

💡 Remarques
• Joueur absent : décocher au lieu de supprimer, les données de saison restent
• Changement de nom = nouveau joueur dans les statistiques

🔄 Boutons
• **← Team Selection** : retour
• **Line Up** : vers la composition
• **Game Center** : vers la saisie du match
• **Reset** : supprimer tous les joueurs + gardiens (Season conservée)

________________________________________

📋 Line Up

🏒 Modes (**Change Line** change)
• **BALANCED** : lignes équilibrées, automatique (stats de saison, MVP)
• **POWER** : lignes les plus fortes, automatique
• **MANUELL** : toucher une position → choisir un joueur
• BALANCED/POWER : recalculés à chaque changement
• MANUELL : reste enregistré

✏️ Position (mode MANUELL)
• Choisir un joueur
• **Clear Position** : vider la position
• **Cancel** : fermer

⏱️ Player out
• **Player out** → choisir un joueur = OUT (pénalité), la composition s'adapte
• Choisir à nouveau = de nouveau actif

🔄 Boutons
• **Player Selection** : liste des joueurs
• **Game Center** : saisie du match

________________________________________

📊 Season

✏️ Utilisation
• Toucher : +1, double toucher : –1 (+/- peut être négatif)
• Appui long sur la cellule Time : saisir un temps → **Add** / **Cancel**
• **Pos.** : filtre Center / Wing / Defense
• Toucher l'en-tête de colonne : trier croissant/décroissant

🏒 Stats joueurs
• Games : matchs
• Goals : buts
• Assists : passes décisives
• Points : Goals + Assists
• +/- : buts pour – buts contre pendant le temps de glace
• Ø +/- : +/- par match
• Shots : tirs cadrés
• Shots/Game : tirs par match
• Shots % : Goals ÷ Shots
• Goals/Game : buts par match
• Points/Game : points par match
• Penalty : pénalités
• Goal Value : buts pondérés selon la force de l'adversaire
• FaceOffs / Won / % : mises au jeu, gagnées, pourcentage
• Time : temps de glace
• MVP / MVP Points : rang / points (buts, passes, +/-, Shots %, Goal Value, temps de glace)

💡 Analyse
• Niveau : Points/Game, Shots %
• Apport à l'équipe : +/-, Ø +/-
• Qualité de l'adversaire : Goal Value
• Global : MVP Points

🔄 Boutons
• **← Back** : Game Center
• **Reset** : supprimer toutes les données de saison – sauvegarde d'abord

________________________________________

🏒 Game Center

👥 Temps de glace
• Toucher le nom : chrono démarrer/arrêter, en cours = vert
• **Marque vert clair** : les 5 derniers joueurs arrêtés (dernière ligne) ; disparaît au démarrage
• Toucher le temps : +10 s
• Double toucher le temps : –10 s
• Couleur du temps : vert = moitié supérieure (le plus de temps), rouge = moitié inférieure
• **⋮⋮** appui long + glisser : changer l'ordre

📊 Statistiques
• Toucher : +1, double toucher : –1
• **+/-** : peut être négatif
• **Goals +1** : Goal Map s'ouvre (terrain → but → temps), compte Goal + Shot
• **Shot +1** : Goal Map s'ouvre (terrain), puis retour automatique
• Correction : double toucher dans Game Center

🥅 Tirs adverses (ligne Total, colonne Shot : « nous vs adversaire »)
• Toucher : saisir un tir adverse dans Goal Map (gardien doit être choisi)
• Double toucher : –1
• But encaissé dans Goal Map = automatiquement +1 tir adverse

📈 Ligne Total
• Somme de tous les joueurs
• FaceOffs Won : avec pourcentage
• Temps : Ø temps de glace

📤 Export Season
1. **Export Season**
2. Nom de l'adversaire + force (étoiles 0.5–5.0)
3. Confirmer → Season mise à jour, match enregistré dans Goal Value (📁)
4. « Keep data? » : **OK** = garder, **Cancel** = vider Game Center
• Déjà exporté → avertissement

🔄 Boutons
• **Select Players** : Player Selection
• **Goal Map**, **Goal Value**, **Season**, **Season Map**, **Line Up** : vers la page
• **Reset** : supprimer le match en cours (Season, Goal Value, matchs enregistrés conservés)
• **☀️/🌙** : mode clair/sombre

________________________________________

📈 Goal Value

📊 Tableau
• Lignes : joueurs, colonnes : adversaires
• Cellule : buts contre cet adversaire (automatique lors de l'Export Season)
• Toucher : +1, double toucher : –1
• Nom de l'adversaire : toucher, modifier
• Dernière ligne : force de l'adversaire 0–5.0 (Ø des étoiles de tous les matchs, modifiable)
• **Value** : somme buts × force de l'adversaire → Goal Value dans Season et MVP

📁 Matchs enregistrés
• **📁 nombre** dans l'en-tête de l'adversaire → liste avec date et score
• **Load** : match dans Game Center + Goal Map (remplace les données actuelles)
• **🗑** : supprimer le match (Season inchangée)
• Réexporter un match chargé = compté deux fois → avertissement

🔄 Boutons
• **← Back** : Game Center
• **Add +** : nouvelle colonne adversaire
• **Reset** : supprimer valeurs, échelle, noms des adversaires (les matchs enregistrés restent et réapparaissent avec le même nom d'adversaire)

________________________________________

🎯 Goal Map

🗺️ Structure
• Terrain haut vert : nos tentatives
• Terrain bas rouge : tentatives adverses
• But vert : nos buts, but rouge : buts encaissés
• Boutons de temps par période : en haut nos buts, en bas buts encaissés (temps restant 19–15 / 14–10 / 9–5 / 4–0)
• Points : vert = notre tir, rouge = tir adverse, gris = but

🥅 Gardien
• **Filtre gardien** : choisir le gardien actif
• Sans gardien : aucun but encaissé possible

🎯 But (départ : Goals +1 dans Game Center)
1. Point gris dans la moitié verte
2. Point dans le but vert
3. Bouton de temps vert
• Puis retour au Game Center

🎯 Tir (départ : Shot +1 dans Game Center)
1. Point dans la moitié verte → retour automatique

🥅 But encaissé
1. Appui long sur la moitié rouge (point gris) ou départ depuis Game Center
2. Point dans le but rouge
3. Bouton de temps rouge
• Compte comme tir adverse, attribué au gardien actif

🥅 Tir adverse
• Game Center : toucher la cellule Shot de la ligne Total → point dans la moitié rouge

✏️ Corriger
• Toucher un point : supprimer
• Bouton de temps : toucher +1, double toucher –1
• Les boutons de temps affichent la somme de tous les joueurs
• +1/–1 s'applique au joueur du **filtre joueur** (sans filtre : « anonymous »)

🔍 Filtres
• **Filtre joueur** : seulement points/temps de ce joueur
• **Filtre gardien** : seulement buts encaissés/tirs adverses de ce gardien, définit le gardien actif

🔄 Boutons
• **← Back** : Game Center
• **Export Season Map** : ajouter points + temps à la Season Map ; « Keep data? » : **OK** = garder, **Cancel** = vider (les tirs adverses dans Game Center restent)
• **Reset** : supprimer points + temps

________________________________________

🗺️ Season Map

📊 Contenu (affichage seul)
• Terrain + buts : tous les tirs/buts de la saison
• Buts : nombre + % par zone du but
• Boutons de temps : buts par segment de jeu
• Graphique Momentum : nos buts (vert) / buts encaissés (rouge) par segment

🔍 Filtres
• **Filtre joueur** : seulement ce joueur (valeurs vertes)
• **Filtre gardien** : seulement ce gardien (valeurs rouges)
• Sans filtre : toute l'équipe
• Le graphique Momentum suit le filtre

💡 Analyse
• Concentrations sur le terrain : zones dangereuses (les nôtres / adverses)
• Zones du but : points faibles du gardien, coins préférés des tireurs
• Momentum : phases fortes et faibles du match

🔄 Boutons
• **← Back** : Game Center
• **Reset** : supprimer points, temps, graphique Momentum`
        },

        'player-selection': {
            de: `👥 Player Selection

📋 Felder
• **Nr.**: Rückennummer
• **Name**: eindeutig, Statistiken werden über Namen zugeordnet
• **Pos.**: Center / Wing / Defense (für Line Up und Season-Filter)
• Goalie-Zeilen: Position G fest
• **Häkchen**: Spieler im Spiel dabei (Line Up, Game Center, Goalie-Filter)

💡 Hinweise
• Fehlender Spieler: abhaken statt löschen, Season-Daten bleiben
• Namensänderung = neuer Spieler in der Statistik

🔄 Buttons
• **← Team Selection**: zurück
• **Line Up**: zur Aufstellung
• **Game Center**: zur Spielerfassung
• **Reset**: alle Spieler + Goalies löschen (Season bleibt)`,

            en: `👥 Player Selection

📋 Fields
• **Nr.**: jersey number
• **Name**: unique, stats are linked by name
• **Pos.**: Center / Wing / Defense (for Line Up and Season filter)
• Goalie rows: position G fixed
• **Checkbox**: player takes part in the game (Line Up, Game Center, goalie filter)

💡 Notes
• Missing player: untick instead of deleting, season data is kept
• Renaming = new player in the stats

🔄 Buttons
• **← Team Selection**: back
• **Line Up**: to the lineup
• **Game Center**: to game tracking
• **Reset**: delete all players + goalies (Season is kept)`,

            ru: `👥 Player Selection

📋 Поля
• **Nr.**: игровой номер
• **Name**: уникальное, статистика привязана к имени
• **Pos.**: Center / Wing / Defense (для Line Up и фильтра в Season)
• Строки вратарей: позиция G фиксирована
• **Галочка**: игрок участвует в игре (Line Up, Game Center, фильтр вратарей)

💡 Примечания
• Отсутствующий игрок: снять галочку вместо удаления, данные сезона сохраняются
• Изменение имени = новый игрок в статистике

🔄 Кнопки
• **← Team Selection**: назад
• **Line Up**: к составу
• **Game Center**: к записи игры
• **Reset**: удалить всех игроков + вратарей (Season сохраняется)`,

            sv: `👥 Player Selection

📋 Fält
• **Nr.**: tröjnummer
• **Name**: unikt, statistiken kopplas via namnet
• **Pos.**: Center / Wing / Defense (för Line Up och Season-filter)
• Målvaktsrader: position G fast
• **Bock**: spelaren är med i matchen (Line Up, Game Center, målvaktsfilter)

💡 Tips
• Saknad spelare: avbocka i stället för att radera, säsongsdata finns kvar
• Namnbyte = ny spelare i statistiken

🔄 Knappar
• **← Team Selection**: tillbaka
• **Line Up**: till uppställningen
• **Game Center**: till matchregistrering
• **Reset**: radera alla spelare + målvakter (Season finns kvar)`,

            fi: `👥 Player Selection

📋 Kentät
• **Nr.**: pelinumero
• **Name**: yksilöllinen, tilastot yhdistetään nimeen
• **Pos.**: Center / Wing / Defense (Line Upia ja Season-suodatinta varten)
• Maalivahtirivit: pelipaikka G kiinteä
• **Rasti**: pelaaja mukana pelissä (Line Up, Game Center, maalivahtisuodatin)

💡 Huomiot
• Puuttuva pelaaja: poista rasti poistamisen sijaan, kauden tiedot säilyvät
• Nimen muutos = uusi pelaaja tilastoissa

🔄 Painikkeet
• **← Team Selection**: takaisin
• **Line Up**: kokoonpanoon
• **Game Center**: pelin kirjaukseen
• **Reset**: poista kaikki pelaajat + maalivahdit (Season säilyy)`,

            fr: `👥 Player Selection

📋 Champs
• **Nr.** : numéro de maillot
• **Name** : unique, les statistiques sont liées au nom
• **Pos.** : Center / Wing / Defense (pour Line Up et filtre Season)
• Lignes gardien : position G fixe
• **Case cochée** : joueur présent au match (Line Up, Game Center, filtre gardien)

💡 Remarques
• Joueur absent : décocher au lieu de supprimer, les données de saison restent
• Changement de nom = nouveau joueur dans les statistiques

🔄 Boutons
• **← Team Selection** : retour
• **Line Up** : vers la composition
• **Game Center** : vers la saisie du match
• **Reset** : supprimer tous les joueurs + gardiens (Season conservée)`
        },

        'line-up': {
            de: `📋 Line Up

🏒 Modi (**Change Line** wechselt)
• **BALANCED**: ausgeglichene Linien, automatisch (Season-Statistik, MVP)
• **POWER**: stärkste Linien, automatisch
• **MANUELL**: Position antippen → Spieler wählen
• BALANCED/POWER: bei jedem Wechsel neu berechnet
• MANUELL: bleibt gespeichert

✏️ Position (Modus MANUELL)
• Spieler wählen
• **Clear Position**: Position leeren
• **Cancel**: schliessen

⏱️ Player out
• **Player out** → Spieler wählen = OUT (Strafe), Aufstellung passt sich an
• Erneut wählen = wieder aktiv

🔄 Buttons
• **Player Selection**: Spielerliste
• **Game Center**: Spielerfassung`,

            en: `📋 Line Up

🏒 Modes (**Change Line** switches)
• **BALANCED**: balanced lines, automatic (season stats, MVP)
• **POWER**: strongest lines, automatic
• **MANUELL**: tap position → choose player
• BALANCED/POWER: recalculated on every switch
• MANUELL: stays saved

✏️ Position (MANUELL mode)
• Choose player
• **Clear Position**: empty position
• **Cancel**: close

⏱️ Player out
• **Player out** → choose player = OUT (penalty), lineup adjusts
• Choose again = active again

🔄 Buttons
• **Player Selection**: player list
• **Game Center**: game tracking`,

            ru: `📋 Line Up

🏒 Режимы (переключение **Change Line**)
• **BALANCED**: сбалансированные звенья, автоматически (статистика сезона, MVP)
• **POWER**: сильнейшие звенья, автоматически
• **MANUELL**: нажать позицию → выбрать игрока
• BALANCED/POWER: пересчитываются при каждом переключении
• MANUELL: сохраняется

✏️ Позиция (режим MANUELL)
• Выбрать игрока
• **Clear Position**: очистить позицию
• **Cancel**: закрыть

⏱️ Player out
• **Player out** → выбрать игрока = OUT (удаление), состав подстраивается
• Выбрать снова = снова активен

🔄 Кнопки
• **Player Selection**: список игроков
• **Game Center**: запись игры`,

            sv: `📋 Line Up

🏒 Lägen (**Change Line** växlar)
• **BALANCED**: jämna kedjor, automatiskt (säsongsstatistik, MVP)
• **POWER**: starkaste kedjorna, automatiskt
• **MANUELL**: tryck på position → välj spelare
• BALANCED/POWER: beräknas om vid varje byte
• MANUELL: sparas

✏️ Position (läge MANUELL)
• Välj spelare
• **Clear Position**: töm position
• **Cancel**: stäng

⏱️ Player out
• **Player out** → välj spelare = OUT (utvisning), uppställningen anpassas
• Välj igen = aktiv igen

🔄 Knappar
• **Player Selection**: spelarlista
• **Game Center**: matchregistrering`,

            fi: `📋 Line Up

🏒 Tilat (**Change Line** vaihtaa)
• **BALANCED**: tasaiset ketjut, automaattisesti (kauden tilastot, MVP)
• **POWER**: vahvimmat ketjut, automaattisesti
• **MANUELL**: napauta pelipaikkaa → valitse pelaaja
• BALANCED/POWER: lasketaan uudelleen joka vaihdossa
• MANUELL: säilyy tallennettuna

✏️ Pelipaikka (tila MANUELL)
• Valitse pelaaja
• **Clear Position**: tyhjennä pelipaikka
• **Cancel**: sulje

⏱️ Player out
• **Player out** → valitse pelaaja = OUT (jäähy), kokoonpano mukautuu
• Valitse uudelleen = taas aktiivinen

🔄 Painikkeet
• **Player Selection**: pelaajalista
• **Game Center**: pelin kirjaus`,

            fr: `📋 Line Up

🏒 Modes (**Change Line** change)
• **BALANCED** : lignes équilibrées, automatique (stats de saison, MVP)
• **POWER** : lignes les plus fortes, automatique
• **MANUELL** : toucher une position → choisir un joueur
• BALANCED/POWER : recalculés à chaque changement
• MANUELL : reste enregistré

✏️ Position (mode MANUELL)
• Choisir un joueur
• **Clear Position** : vider la position
• **Cancel** : fermer

⏱️ Player out
• **Player out** → choisir un joueur = OUT (pénalité), la composition s'adapte
• Choisir à nouveau = de nouveau actif

🔄 Boutons
• **Player Selection** : liste des joueurs
• **Game Center** : saisie du match`
        },

        'season': {
            de: `📊 Season

✏️ Bedienung
• Tippen: +1, Doppeltippen: –1 (+/- auch negativ)
• Time-Zelle lange drücken: Zeit eingeben → **Add** / **Cancel**
• **Pos.**: Filter Center / Wing / Defense
• Spaltenkopf tippen: sortieren auf/ab

🏒 Player Stats
• Games: Spiele
• Goals: Tore
• Assists: Vorlagen
• Points: Goals + Assists
• +/-: Tore für – Tore gegen bei Eiszeit
• Ø +/-: +/- pro Spiel
• Shots: Torschüsse
• Shots/Game: Schüsse pro Spiel
• Shots %: Goals ÷ Shots
• Goals/Game: Tore pro Spiel
• Points/Game: Punkte pro Spiel
• Penalty: Strafen
• Goal Value: Tore gewichtet nach Gegnerstärke
• FaceOffs / Won / %: Bullys, gewonnen, Quote
• Time: Eiszeit
• MVP / MVP Points: Rang / Punkte (Tore, Assists, +/-, Shots %, Goal Value, Eiszeit)

💡 Auswertung
• Klasse: Points/Game, Shots %
• Teambeitrag: +/-, Ø +/-
• Gegnerqualität: Goal Value
• Gesamt: MVP Points

🔄 Buttons
• **← Back**: Game Center
• **Reset**: alle Season-Daten löschen – vorher Backup`,

            en: `📊 Season

✏️ Controls
• Tap: +1, double tap: –1 (+/- can be negative)
• Long press Time cell: enter time → **Add** / **Cancel**
• **Pos.**: filter Center / Wing / Defense
• Tap column header: sort up/down

🏒 Player stats
• Games: games
• Goals: goals
• Assists: assists
• Points: Goals + Assists
• +/-: goals for – goals against during ice time
• Ø +/-: +/- per game
• Shots: shots on goal
• Shots/Game: shots per game
• Shots %: Goals ÷ Shots
• Goals/Game: goals per game
• Points/Game: points per game
• Penalty: penalties
• Goal Value: goals weighted by opponent strength
• FaceOffs / Won / %: face-offs, won, rate
• Time: ice time
• MVP / MVP Points: rank / points (goals, assists, +/-, Shots %, Goal Value, ice time)

💡 Analysis
• Class: Points/Game, Shots %
• Team contribution: +/-, Ø +/-
• Opponent quality: Goal Value
• Overall: MVP Points

🔄 Buttons
• **← Back**: Game Center
• **Reset**: delete all season data – backup first`,

            ru: `📊 Season

✏️ Управление
• Нажатие: +1, двойное нажатие: –1 (+/- может быть отрицательным)
• Долгое нажатие на ячейку Time: ввести время → **Add** / **Cancel**
• **Pos.**: фильтр Center / Wing / Defense
• Нажать заголовок столбца: сортировка по возрастанию/убыванию

🏒 Статистика игроков
• Games: игры
• Goals: голы
• Assists: передачи
• Points: Goals + Assists
• +/-: голы забитые – пропущенные во время смены
• Ø +/-: +/- за игру
• Shots: броски в створ
• Shots/Game: броски за игру
• Shots %: Goals ÷ Shots
• Goals/Game: голы за игру
• Points/Game: очки за игру
• Penalty: штрафы
• Goal Value: голы с учётом силы соперника
• FaceOffs / Won / %: вбрасывания, выиграно, процент
• Time: время на льду
• MVP / MVP Points: место / очки (голы, передачи, +/-, Shots %, Goal Value, время на льду)

💡 Анализ
• Класс: Points/Game, Shots %
• Вклад в команду: +/-, Ø +/-
• Качество соперника: Goal Value
• Итог: MVP Points

🔄 Кнопки
• **← Back**: Game Center
• **Reset**: удалить все данные сезона – сначала резервная копия`,

            sv: `📊 Season

✏️ Användning
• Tryck: +1, dubbeltryck: –1 (+/- kan bli negativt)
• Långt tryck på Time-cellen: ange tid → **Add** / **Cancel**
• **Pos.**: filter Center / Wing / Defense
• Tryck på kolumnrubrik: sortera stigande/fallande

🏒 Spelarstatistik
• Games: matcher
• Goals: mål
• Assists: assist
• Points: Goals + Assists
• +/-: mål för – mål emot under istiden
• Ø +/-: +/- per match
• Shots: skott på mål
• Shots/Game: skott per match
• Shots %: Goals ÷ Shots
• Goals/Game: mål per match
• Points/Game: poäng per match
• Penalty: utvisningar
• Goal Value: mål viktade efter motståndarens styrka
• FaceOffs / Won / %: tekningar, vunna, andel
• Time: istid
• MVP / MVP Points: placering / poäng (mål, assist, +/-, Shots %, Goal Value, istid)

💡 Analys
• Klass: Points/Game, Shots %
• Lagbidrag: +/-, Ø +/-
• Motståndarkvalitet: Goal Value
• Totalt: MVP Points

🔄 Knappar
• **← Back**: Game Center
• **Reset**: radera all säsongsdata – backup först`,

            fi: `📊 Season

✏️ Käyttö
• Napautus: +1, kaksoisnapautus: –1 (+/- voi olla negatiivinen)
• Pitkä painallus Time-soluun: syötä aika → **Add** / **Cancel**
• **Pos.**: suodatin Center / Wing / Defense
• Napauta sarakeotsikkoa: lajittele nouseva/laskeva

🏒 Pelaajatilastot
• Games: pelit
• Goals: maalit
• Assists: syötöt
• Points: Goals + Assists
• +/-: tehdyt – päästetyt maalit peliajalla
• Ø +/-: +/- per peli
• Shots: laukaukset maalia kohti
• Shots/Game: laukaukset per peli
• Shots %: Goals ÷ Shots
• Goals/Game: maalit per peli
• Points/Game: pisteet per peli
• Penalty: jäähyt
• Goal Value: maalit painotettuna vastustajan vahvuudella
• FaceOffs / Won / %: aloitukset, voitetut, prosentti
• Time: peliaika
• MVP / MVP Points: sijoitus / pisteet (maalit, syötöt, +/-, Shots %, Goal Value, peliaika)

💡 Analyysi
• Taso: Points/Game, Shots %
• Joukkuepanos: +/-, Ø +/-
• Vastustajan taso: Goal Value
• Kokonaisuus: MVP Points

🔄 Painikkeet
• **← Back**: Game Center
• **Reset**: poista kaikki kauden tiedot – ensin varmuuskopio`,

            fr: `📊 Season

✏️ Utilisation
• Toucher : +1, double toucher : –1 (+/- peut être négatif)
• Appui long sur la cellule Time : saisir un temps → **Add** / **Cancel**
• **Pos.** : filtre Center / Wing / Defense
• Toucher l'en-tête de colonne : trier croissant/décroissant

🏒 Stats joueurs
• Games : matchs
• Goals : buts
• Assists : passes décisives
• Points : Goals + Assists
• +/- : buts pour – buts contre pendant le temps de glace
• Ø +/- : +/- par match
• Shots : tirs cadrés
• Shots/Game : tirs par match
• Shots % : Goals ÷ Shots
• Goals/Game : buts par match
• Points/Game : points par match
• Penalty : pénalités
• Goal Value : buts pondérés selon la force de l'adversaire
• FaceOffs / Won / % : mises au jeu, gagnées, pourcentage
• Time : temps de glace
• MVP / MVP Points : rang / points (buts, passes, +/-, Shots %, Goal Value, temps de glace)

💡 Analyse
• Niveau : Points/Game, Shots %
• Apport à l'équipe : +/-, Ø +/-
• Qualité de l'adversaire : Goal Value
• Global : MVP Points

🔄 Boutons
• **← Back** : Game Center
• **Reset** : supprimer toutes les données de saison – sauvegarde d'abord`
        },

        'game-center': {
            de: `🏒 Game Center

👥 Eiszeit
• Name tippen: Timer Start/Stop, laufend = grün
• **Hellgrüne Markierung**: letzte 5 gestoppte Spieler (letzte Linie); verschwindet beim Start
• Zeit tippen: +10 s
• Zeit doppeltippen: –10 s
• Zeitfarbe: grün = obere Hälfte (meiste Eiszeit), rot = untere Hälfte
• **⋮⋮** lange drücken + ziehen: Reihenfolge ändern

📊 Statistik
• Tippen: +1, Doppeltippen: –1
• **+/-**: auch negativ
• **Goals +1**: Goal Map öffnet (Feld → Tor → Zeit), zählt Goal + Shot
• **Shot +1**: Goal Map öffnet (Feld), danach automatisch zurück
• Korrektur: Doppeltippen im Game Center

🥅 Gegnerschüsse (Total-Zeile, Spalte Shot: „eigene vs Gegner")
• Tippen: Gegnerschuss in Goal Map erfassen (Goalie muss gewählt sein)
• Doppeltippen: –1
• Gegentor in Goal Map = automatisch +1 Gegnerschuss

📈 Total-Zeile
• Summe aller Spieler
• FaceOffs Won: inkl. Quote %
• Zeit: Ø Eiszeit

📤 Export Season
1. **Export Season**
2. Gegnername + Stärke (Sterne 0.5–5.0)
3. Bestätigen → Season aktualisiert, Spiel in Goal Value gespeichert (📁)
4. „Keep data?": **OK** = behalten, **Abbrechen** = Game Center leeren
• Bereits exportiert → Warnung

🔄 Buttons
• **Select Players**: Player Selection
• **Goal Map**, **Goal Value**, **Season**, **Season Map**, **Line Up**: zur Seite
• **Reset**: aktuelles Spiel löschen (Season, Goal Value, gespeicherte Spiele bleiben)
• **☀️/🌙**: Light/Dark Mode`,

            en: `🏒 Game Center

👥 Ice time
• Tap name: timer start/stop, running = green
• **Light green mark**: last 5 stopped players (last line); disappears on start
• Tap time: +10 s
• Double tap time: –10 s
• Time colour: green = upper half (most ice time), red = lower half
• **⋮⋮** long press + drag: change order

📊 Stats
• Tap: +1, double tap: –1
• **+/-**: can be negative
• **Goals +1**: Goal Map opens (field → goal → time), counts Goal + Shot
• **Shot +1**: Goal Map opens (field), then back automatically
• Correction: double tap in Game Center

🥅 Opponent shots (Total row, Shot column: "own vs opponent")
• Tap: record opponent shot in Goal Map (goalie must be selected)
• Double tap: –1
• Goal against in Goal Map = automatically +1 opponent shot

📈 Total row
• Sum of all players
• FaceOffs Won: incl. rate %
• Time: Ø ice time

📤 Export Season
1. **Export Season**
2. Opponent name + strength (stars 0.5–5.0)
3. Confirm → Season updated, game saved in Goal Value (📁)
4. "Keep data?": **OK** = keep, **Cancel** = clear Game Center
• Already exported → warning

🔄 Buttons
• **Select Players**: Player Selection
• **Goal Map**, **Goal Value**, **Season**, **Season Map**, **Line Up**: to the page
• **Reset**: delete current game (Season, Goal Value, saved games are kept)
• **☀️/🌙**: light/dark mode`,

            ru: `🏒 Game Center

👥 Время на льду
• Нажать на имя: таймер старт/стоп, активный = зелёный
• **Светло-зелёная отметка**: последние 5 остановленных игроков (последнее звено); исчезает при старте
• Нажать на время: +10 с
• Двойное нажатие на время: –10 с
• Цвет времени: зелёный = верхняя половина (больше всего времени), красный = нижняя половина
• **⋮⋮** долгое нажатие + перетаскивание: изменить порядок

📊 Статистика
• Нажатие: +1, двойное нажатие: –1
• **+/-**: может быть отрицательным
• **Goals +1**: открывается Goal Map (поле → ворота → время), засчитывается Goal + Shot
• **Shot +1**: открывается Goal Map (поле), затем автоматический возврат
• Исправление: двойное нажатие в Game Center

🥅 Броски соперника (строка Total, столбец Shot: «свои vs соперник»)
• Нажатие: записать бросок соперника в Goal Map (вратарь должен быть выбран)
• Двойное нажатие: –1
• Пропущенный гол в Goal Map = автоматически +1 бросок соперника

📈 Строка Total
• Сумма всех игроков
• FaceOffs Won: вкл. процент
• Время: Ø время на льду

📤 Export Season
1. **Export Season**
2. Название соперника + сила (звёзды 0.5–5.0)
3. Подтвердить → Season обновлена, игра сохранена в Goal Value (📁)
4. «Keep data?»: **OK** = сохранить, **Cancel** = очистить Game Center
• Уже экспортировано → предупреждение

🔄 Кнопки
• **Select Players**: Player Selection
• **Goal Map**, **Goal Value**, **Season**, **Season Map**, **Line Up**: к странице
• **Reset**: удалить текущую игру (Season, Goal Value, сохранённые игры остаются)
• **☀️/🌙**: светлая/тёмная тема`,

            sv: `🏒 Game Center

👥 Istid
• Tryck på namnet: timer start/stopp, igång = grön
• **Ljusgrön markering**: de 5 senast stoppade spelarna (senaste kedjan); försvinner vid start
• Tryck på tiden: +10 s
• Dubbeltryck på tiden: –10 s
• Tidsfärg: grön = övre halvan (mest istid), röd = nedre halvan
• **⋮⋮** långt tryck + dra: ändra ordning

📊 Statistik
• Tryck: +1, dubbeltryck: –1
• **+/-**: kan bli negativt
• **Goals +1**: Goal Map öppnas (plan → mål → tid), räknar Goal + Shot
• **Shot +1**: Goal Map öppnas (plan), sedan automatiskt tillbaka
• Korrigering: dubbeltryck i Game Center

🥅 Motståndarskott (Total-raden, kolumn Shot: "egna vs motståndare")
• Tryck: registrera motståndarskott i Goal Map (målvakt måste vara vald)
• Dubbeltryck: –1
• Insläppt mål i Goal Map = automatiskt +1 motståndarskott

📈 Total-raden
• Summa av alla spelare
• FaceOffs Won: inkl. andel %
• Tid: Ø istid

📤 Export Season
1. **Export Season**
2. Motståndarnamn + styrka (stjärnor 0.5–5.0)
3. Bekräfta → Season uppdaterad, matchen sparad i Goal Value (📁)
4. "Keep data?": **OK** = behåll, **Cancel** = töm Game Center
• Redan exporterad → varning

🔄 Knappar
• **Select Players**: Player Selection
• **Goal Map**, **Goal Value**, **Season**, **Season Map**, **Line Up**: till sidan
• **Reset**: radera aktuell match (Season, Goal Value, sparade matcher finns kvar)
• **☀️/🌙**: ljust/mörkt läge`,

            fi: `🏒 Game Center

👥 Peliaika
• Napauta nimeä: ajastin käyntiin/seis, käynnissä = vihreä
• **Vaaleanvihreä merkintä**: 5 viimeksi pysäytettyä pelaajaa (viimeisin ketju); katoaa käynnistettäessä
• Napauta aikaa: +10 s
• Kaksoisnapauta aikaa: –10 s
• Ajan väri: vihreä = yläpuolisko (eniten peliaikaa), punainen = alapuolisko
• **⋮⋮** pitkä painallus + veto: muuta järjestystä

📊 Tilastot
• Napautus: +1, kaksoisnapautus: –1
• **+/-**: voi olla negatiivinen
• **Goals +1**: Goal Map aukeaa (kenttä → maali → aika), laskee Goal + Shot
• **Shot +1**: Goal Map aukeaa (kenttä), sitten automaattisesti takaisin
• Korjaus: kaksoisnapautus Game Centerissä

🥅 Vastustajan laukaukset (Total-rivi, sarake Shot: "omat vs vastustaja")
• Napautus: kirjaa vastustajan laukaus Goal Mapiin (maalivahti oltava valittuna)
• Kaksoisnapautus: –1
• Päästetty maali Goal Mapissa = automaattisesti +1 vastustajan laukaus

📈 Total-rivi
• Kaikkien pelaajien summa
• FaceOffs Won: sis. prosentin
• Aika: Ø peliaika

📤 Export Season
1. **Export Season**
2. Vastustajan nimi + vahvuus (tähdet 0.5–5.0)
3. Vahvista → Season päivitetty, peli tallennettu Goal Valueen (📁)
4. "Keep data?": **OK** = säilytä, **Cancel** = tyhjennä Game Center
• Jo viety → varoitus

🔄 Painikkeet
• **Select Players**: Player Selection
• **Goal Map**, **Goal Value**, **Season**, **Season Map**, **Line Up**: sivulle
• **Reset**: poista nykyinen peli (Season, Goal Value, tallennetut pelit säilyvät)
• **☀️/🌙**: vaalea/tumma tila`,

            fr: `🏒 Game Center

👥 Temps de glace
• Toucher le nom : chrono démarrer/arrêter, en cours = vert
• **Marque vert clair** : les 5 derniers joueurs arrêtés (dernière ligne) ; disparaît au démarrage
• Toucher le temps : +10 s
• Double toucher le temps : –10 s
• Couleur du temps : vert = moitié supérieure (le plus de temps), rouge = moitié inférieure
• **⋮⋮** appui long + glisser : changer l'ordre

📊 Statistiques
• Toucher : +1, double toucher : –1
• **+/-** : peut être négatif
• **Goals +1** : Goal Map s'ouvre (terrain → but → temps), compte Goal + Shot
• **Shot +1** : Goal Map s'ouvre (terrain), puis retour automatique
• Correction : double toucher dans Game Center

🥅 Tirs adverses (ligne Total, colonne Shot : « nous vs adversaire »)
• Toucher : saisir un tir adverse dans Goal Map (gardien doit être choisi)
• Double toucher : –1
• But encaissé dans Goal Map = automatiquement +1 tir adverse

📈 Ligne Total
• Somme de tous les joueurs
• FaceOffs Won : avec pourcentage
• Temps : Ø temps de glace

📤 Export Season
1. **Export Season**
2. Nom de l'adversaire + force (étoiles 0.5–5.0)
3. Confirmer → Season mise à jour, match enregistré dans Goal Value (📁)
4. « Keep data? » : **OK** = garder, **Cancel** = vider Game Center
• Déjà exporté → avertissement

🔄 Boutons
• **Select Players** : Player Selection
• **Goal Map**, **Goal Value**, **Season**, **Season Map**, **Line Up** : vers la page
• **Reset** : supprimer le match en cours (Season, Goal Value, matchs enregistrés conservés)
• **☀️/🌙** : mode clair/sombre`
        },

        'goal-value': {
            de: `📈 Goal Value

📊 Tabelle
• Zeilen: Spieler, Spalten: Gegner
• Zelle: Tore gegen diesen Gegner (automatisch bei Export Season)
• Tippen: +1, Doppeltippen: –1
• Gegnername: antippen, ändern
• Unterste Zeile: Gegnerstärke 0–5.0 (Ø der Sterne aller Spiele, manuell änderbar)
• **Value**: Summe Tore × Gegnerstärke → Goal Value in Season und MVP

📁 Gespeicherte Spiele
• **📁 Anzahl** im Gegner-Kopf → Liste mit Datum und Resultat
• **Load**: Spiel in Game Center + Goal Map (ersetzt aktuelle Daten)
• **🗑**: Spiel löschen (Season bleibt unverändert)
• Geladenes Spiel erneut exportieren = doppelt gezählt → Warnung

🔄 Buttons
• **← Back**: Game Center
• **Add +**: neue Gegner-Spalte
• **Reset**: Werte, Skala, Gegnernamen löschen (gespeicherte Spiele bleiben, erscheinen bei gleichem Gegnernamen wieder)`,

            en: `📈 Goal Value

📊 Table
• Rows: players, columns: opponents
• Cell: goals against this opponent (automatic on Export Season)
• Tap: +1, double tap: –1
• Opponent name: tap, edit
• Bottom row: opponent strength 0–5.0 (Ø of the stars of all games, editable)
• **Value**: sum of goals × opponent strength → Goal Value in Season and MVP

📁 Saved games
• **📁 count** in the opponent header → list with date and score
• **Load**: game into Game Center + Goal Map (replaces current data)
• **🗑**: delete game (Season stays unchanged)
• Exporting a loaded game again = counted twice → warning

🔄 Buttons
• **← Back**: Game Center
• **Add +**: new opponent column
• **Reset**: delete values, scale, opponent names (saved games are kept and reappear with the same opponent name)`,

            ru: `📈 Goal Value

📊 Таблица
• Строки: игроки, столбцы: соперники
• Ячейка: голы против этого соперника (автоматически при Export Season)
• Нажатие: +1, двойное нажатие: –1
• Название соперника: нажать, изменить
• Нижняя строка: сила соперника 0–5.0 (Ø звёзд всех игр, можно изменить)
• **Value**: сумма голы × сила соперника → Goal Value в Season и MVP

📁 Сохранённые игры
• **📁 число** в заголовке соперника → список с датой и счётом
• **Load**: игра в Game Center + Goal Map (заменяет текущие данные)
• **🗑**: удалить игру (Season не меняется)
• Повторный экспорт загруженной игры = двойной подсчёт → предупреждение

🔄 Кнопки
• **← Back**: Game Center
• **Add +**: новый столбец соперника
• **Reset**: удалить значения, шкалу, названия соперников (сохранённые игры остаются и появляются снова при том же названии)`,

            sv: `📈 Goal Value

📊 Tabell
• Rader: spelare, kolumner: motståndare
• Cell: mål mot denna motståndare (automatiskt vid Export Season)
• Tryck: +1, dubbeltryck: –1
• Motståndarnamn: tryck, ändra
• Nedersta raden: motståndarens styrka 0–5.0 (Ø av stjärnorna i alla matcher, kan ändras)
• **Value**: summa mål × motståndarstyrka → Goal Value i Season och MVP

📁 Sparade matcher
• **📁 antal** i motståndarens rubrik → lista med datum och resultat
• **Load**: matchen till Game Center + Goal Map (ersätter aktuell data)
• **🗑**: radera match (Season ändras inte)
• Laddad match exporterad igen = räknas dubbelt → varning

🔄 Knappar
• **← Back**: Game Center
• **Add +**: ny motståndarkolumn
• **Reset**: radera värden, skala, motståndarnamn (sparade matcher finns kvar och visas igen med samma motståndarnamn)`,

            fi: `📈 Goal Value

📊 Taulukko
• Rivit: pelaajat, sarakkeet: vastustajat
• Solu: maalit tätä vastustajaa vastaan (automaattisesti Export Seasonissa)
• Napautus: +1, kaksoisnapautus: –1
• Vastustajan nimi: napauta, muokkaa
• Alin rivi: vastustajan vahvuus 0–5.0 (kaikkien pelien tähtien Ø, muokattavissa)
• **Value**: maalien summa × vastustajan vahvuus → Goal Value Seasonissa ja MVP:ssä

📁 Tallennetut pelit
• **📁 määrä** vastustajan otsikossa → lista päivämäärällä ja tuloksella
• **Load**: peli Game Centeriin + Goal Mapiin (korvaa nykyiset tiedot)
• **🗑**: poista peli (Season ei muutu)
• Ladatun pelin uusi vienti = lasketaan kahdesti → varoitus

🔄 Painikkeet
• **← Back**: Game Center
• **Add +**: uusi vastustajasarake
• **Reset**: poista arvot, asteikko, vastustajien nimet (tallennetut pelit säilyvät ja näkyvät taas samalla vastustajan nimellä)`,

            fr: `📈 Goal Value

📊 Tableau
• Lignes : joueurs, colonnes : adversaires
• Cellule : buts contre cet adversaire (automatique lors de l'Export Season)
• Toucher : +1, double toucher : –1
• Nom de l'adversaire : toucher, modifier
• Dernière ligne : force de l'adversaire 0–5.0 (Ø des étoiles de tous les matchs, modifiable)
• **Value** : somme buts × force de l'adversaire → Goal Value dans Season et MVP

📁 Matchs enregistrés
• **📁 nombre** dans l'en-tête de l'adversaire → liste avec date et score
• **Load** : match dans Game Center + Goal Map (remplace les données actuelles)
• **🗑** : supprimer le match (Season inchangée)
• Réexporter un match chargé = compté deux fois → avertissement

🔄 Boutons
• **← Back** : Game Center
• **Add +** : nouvelle colonne adversaire
• **Reset** : supprimer valeurs, échelle, noms des adversaires (les matchs enregistrés restent et réapparaissent avec le même nom d'adversaire)`
        },

        'goal-map': {
            de: `🎯 Goal Map

🗺️ Aufbau
• Feld oben grün: eigene Abschlüsse
• Feld unten rot: gegnerische Abschlüsse
• Grünes Tor: eigene Tore, rotes Tor: Gegentore
• Zeit-Buttons pro Drittel: oben eigene Tore, unten Gegentore (Restzeit 19–15 / 14–10 / 9–5 / 4–0)
• Punkte: grün = eigener Schuss, rot = Gegnerschuss, grau = Tor

🥅 Goalie
• **Goalie-Filter**: aktiven Goalie wählen
• Ohne Goalie: keine Gegentore möglich

🎯 Tor (Start: Goals +1 im Game Center)
1. Grauer Punkt in grüne Hälfte
2. Punkt in grünes Tor
3. Grüner Zeit-Button
• Danach zurück zu Game Center

🎯 Schuss (Start: Shot +1 im Game Center)
1. Punkt in grüne Hälfte → automatisch zurück

🥅 Gegentor
1. Rote Hälfte lange drücken (grauer Punkt) oder Start aus Game Center
2. Punkt in rotes Tor
3. Roter Zeit-Button
• Zählt als Gegnerschuss, wird aktivem Goalie zugeordnet

🥅 Gegnerschuss
• Game Center: Shot-Zelle in Total-Zeile tippen → Punkt in rote Hälfte

✏️ Korrigieren
• Punkt tippen: löschen
• Zeit-Button: Tippen +1, Doppeltippen –1
• Zeit-Buttons zeigen Summe aller Spieler
• +1/–1 gilt für Spieler im **Player-Filter** (ohne Filter: „anonymous")

🔍 Filter
• **Player-Filter**: nur Punkte/Zeiten dieses Spielers
• **Goalie-Filter**: nur Gegentore/Gegnerschüsse dieses Goalies, setzt aktiven Goalie

🔄 Buttons
• **← Back**: Game Center
• **Export Season Map**: Punkte + Zeiten zur Season Map addieren; „Keep data?": **OK** = behalten, **Abbrechen** = leeren (Gegnerschüsse im Game Center bleiben)
• **Reset**: Punkte + Zeiten löschen`,

            en: `🎯 Goal Map

🗺️ Layout
• Upper field green: own attempts
• Lower field red: opponent attempts
• Green goal: own goals, red goal: goals against
• Time buttons per period: top own goals, bottom goals against (time left 19–15 / 14–10 / 9–5 / 4–0)
• Points: green = own shot, red = opponent shot, grey = goal

🥅 Goalie
• **Goalie filter**: select active goalie
• Without goalie: no goals against possible

🎯 Goal (start: Goals +1 in Game Center)
1. Grey point in green half
2. Point in green goal
3. Green time button
• Then back to Game Center

🎯 Shot (start: Shot +1 in Game Center)
1. Point in green half → back automatically

🥅 Goal against
1. Long press red half (grey point) or start from Game Center
2. Point in red goal
3. Red time button
• Counts as opponent shot, assigned to the active goalie

🥅 Opponent shot
• Game Center: tap Shot cell in Total row → point in red half

✏️ Correct
• Tap point: delete
• Time button: tap +1, double tap –1
• Time buttons show the sum of all players
• +1/–1 applies to the player in the **player filter** (no filter: "anonymous")

🔍 Filters
• **Player filter**: only points/times of this player
• **Goalie filter**: only goals against/opponent shots of this goalie, sets active goalie

🔄 Buttons
• **← Back**: Game Center
• **Export Season Map**: add points + times to the Season Map; "Keep data?": **OK** = keep, **Cancel** = clear (opponent shots in Game Center are kept)
• **Reset**: delete points + times`,

            ru: `🎯 Goal Map

🗺️ Устройство
• Верхнее поле зелёное: свои атаки
• Нижнее поле красное: атаки соперника
• Зелёные ворота: свои голы, красные ворота: пропущенные голы
• Кнопки времени по периодам: сверху свои голы, снизу пропущенные (оставшееся время 19–15 / 14–10 / 9–5 / 4–0)
• Точки: зелёная = свой бросок, красная = бросок соперника, серая = гол

🥅 Вратарь
• **Фильтр вратарей**: выбрать активного вратаря
• Без вратаря: пропущенные голы невозможны

🎯 Гол (старт: Goals +1 в Game Center)
1. Серая точка в зелёной половине
2. Точка в зелёных воротах
3. Зелёная кнопка времени
• Затем возврат в Game Center

🎯 Бросок (старт: Shot +1 в Game Center)
1. Точка в зелёной половине → автоматический возврат

🥅 Пропущенный гол
1. Долгое нажатие на красную половину (серая точка) или старт из Game Center
2. Точка в красных воротах
3. Красная кнопка времени
• Считается броском соперника, привязывается к активному вратарю

🥅 Бросок соперника
• Game Center: нажать ячейку Shot в строке Total → точка в красной половине

✏️ Исправление
• Нажать на точку: удалить
• Кнопка времени: нажатие +1, двойное нажатие –1
• Кнопки времени показывают сумму всех игроков
• +1/–1 относится к игроку в **фильтре игроков** (без фильтра: «anonymous»)

🔍 Фильтры
• **Фильтр игроков**: только точки/время этого игрока
• **Фильтр вратарей**: только пропущенные голы/броски соперника этого вратаря, задаёт активного вратаря

🔄 Кнопки
• **← Back**: Game Center
• **Export Season Map**: добавить точки + время в Season Map; «Keep data?»: **OK** = сохранить, **Cancel** = очистить (броски соперника в Game Center сохраняются)
• **Reset**: удалить точки + время`,

            sv: `🎯 Goal Map

🗺️ Uppbyggnad
• Övre planhalvan grön: egna avslut
• Nedre planhalvan röd: motståndarens avslut
• Grönt mål: egna mål, rött mål: insläppta mål
• Tidsknappar per period: överst egna mål, nederst insläppta (återstående tid 19–15 / 14–10 / 9–5 / 4–0)
• Punkter: grön = eget skott, röd = motståndarskott, grå = mål

🥅 Målvakt
• **Målvaktsfilter**: välj aktiv målvakt
• Utan målvakt: inga insläppta mål möjliga

🎯 Mål (start: Goals +1 i Game Center)
1. Grå punkt i gröna halvan
2. Punkt i gröna målet
3. Grön tidsknapp
• Sedan tillbaka till Game Center

🎯 Skott (start: Shot +1 i Game Center)
1. Punkt i gröna halvan → automatiskt tillbaka

🥅 Insläppt mål
1. Långt tryck på röda halvan (grå punkt) eller start från Game Center
2. Punkt i röda målet
3. Röd tidsknapp
• Räknas som motståndarskott, kopplas till aktiv målvakt

🥅 Motståndarskott
• Game Center: tryck på Shot-cellen i Total-raden → punkt i röda halvan

✏️ Korrigera
• Tryck på punkt: radera
• Tidsknapp: tryck +1, dubbeltryck –1
• Tidsknapparna visar summan av alla spelare
• +1/–1 gäller spelaren i **spelarfiltret** (utan filter: "anonymous")

🔍 Filter
• **Spelarfilter**: bara punkter/tider för denna spelare
• **Målvaktsfilter**: bara insläppta mål/motståndarskott för denna målvakt, sätter aktiv målvakt

🔄 Knappar
• **← Back**: Game Center
• **Export Season Map**: lägg till punkter + tider i Season Map; "Keep data?": **OK** = behåll, **Cancel** = töm (motståndarskott i Game Center finns kvar)
• **Reset**: radera punkter + tider`,

            fi: `🎯 Goal Map

🗺️ Rakenne
• Kentän yläosa vihreä: omat yritykset
• Kentän alaosa punainen: vastustajan yritykset
• Vihreä maali: omat maalit, punainen maali: päästetyt maalit
• Aikapainikkeet erittäin: ylhäällä omat maalit, alhaalla päästetyt (jäljellä oleva aika 19–15 / 14–10 / 9–5 / 4–0)
• Pisteet: vihreä = oma laukaus, punainen = vastustajan laukaus, harmaa = maali

🥅 Maalivahti
• **Maalivahtisuodatin**: valitse aktiivinen maalivahti
• Ilman maalivahtia: päästettyjä maaleja ei voi kirjata

🎯 Maali (aloitus: Goals +1 Game Centerissä)
1. Harmaa piste vihreälle puoliskolle
2. Piste vihreään maaliin
3. Vihreä aikapainike
• Sitten takaisin Game Centeriin

🎯 Laukaus (aloitus: Shot +1 Game Centerissä)
1. Piste vihreälle puoliskolle → automaattisesti takaisin

🥅 Päästetty maali
1. Pitkä painallus punaiselle puoliskolle (harmaa piste) tai aloitus Game Centeristä
2. Piste punaiseen maaliin
3. Punainen aikapainike
• Lasketaan vastustajan laukaukseksi, kohdistetaan aktiiviselle maalivahdille

🥅 Vastustajan laukaus
• Game Center: napauta Shot-solua Total-rivillä → piste punaiselle puoliskolle

✏️ Korjaus
• Napauta pistettä: poista
• Aikapainike: napautus +1, kaksoisnapautus –1
• Aikapainikkeet näyttävät kaikkien pelaajien summan
• +1/–1 koskee **pelaajasuodattimessa** valittua pelaajaa (ilman suodatinta: "anonymous")

🔍 Suodattimet
• **Pelaajasuodatin**: vain tämän pelaajan pisteet/ajat
• **Maalivahtisuodatin**: vain tämän maalivahdin päästetyt maalit/vastustajan laukaukset, asettaa aktiivisen maalivahdin

🔄 Painikkeet
• **← Back**: Game Center
• **Export Season Map**: lisää pisteet + ajat Season Mapiin; "Keep data?": **OK** = säilytä, **Cancel** = tyhjennä (vastustajan laukaukset Game Centerissä säilyvät)
• **Reset**: poista pisteet + ajat`,

            fr: `🎯 Goal Map

🗺️ Structure
• Terrain haut vert : nos tentatives
• Terrain bas rouge : tentatives adverses
• But vert : nos buts, but rouge : buts encaissés
• Boutons de temps par période : en haut nos buts, en bas buts encaissés (temps restant 19–15 / 14–10 / 9–5 / 4–0)
• Points : vert = notre tir, rouge = tir adverse, gris = but

🥅 Gardien
• **Filtre gardien** : choisir le gardien actif
• Sans gardien : aucun but encaissé possible

🎯 But (départ : Goals +1 dans Game Center)
1. Point gris dans la moitié verte
2. Point dans le but vert
3. Bouton de temps vert
• Puis retour au Game Center

🎯 Tir (départ : Shot +1 dans Game Center)
1. Point dans la moitié verte → retour automatique

🥅 But encaissé
1. Appui long sur la moitié rouge (point gris) ou départ depuis Game Center
2. Point dans le but rouge
3. Bouton de temps rouge
• Compte comme tir adverse, attribué au gardien actif

🥅 Tir adverse
• Game Center : toucher la cellule Shot de la ligne Total → point dans la moitié rouge

✏️ Corriger
• Toucher un point : supprimer
• Bouton de temps : toucher +1, double toucher –1
• Les boutons de temps affichent la somme de tous les joueurs
• +1/–1 s'applique au joueur du **filtre joueur** (sans filtre : « anonymous »)

🔍 Filtres
• **Filtre joueur** : seulement points/temps de ce joueur
• **Filtre gardien** : seulement buts encaissés/tirs adverses de ce gardien, définit le gardien actif

🔄 Boutons
• **← Back** : Game Center
• **Export Season Map** : ajouter points + temps à la Season Map ; « Keep data? » : **OK** = garder, **Cancel** = vider (les tirs adverses dans Game Center restent)
• **Reset** : supprimer points + temps`
        },

        'season-map': {
            de: `🗺️ Season Map

📊 Inhalt (nur Anzeige)
• Feld + Tore: alle Schüsse/Tore der Saison
• Tore: Anzahl + % pro Torbereich
• Zeit-Buttons: Tore pro Spielabschnitt
• Momentum-Grafik: eigene Tore (grün) / Gegentore (rot) pro Abschnitt

🔍 Filter
• **Player-Filter**: nur dieser Spieler (grüne Werte)
• **Goalie-Filter**: nur dieser Goalie (rote Werte)
• Ohne Filter: ganzes Team
• Momentum-Grafik folgt dem Filter

💡 Auswertung
• Häufungen im Feld: gefährliche Zonen (eigene / gegnerische)
• Torbereiche: Schwachstellen Goalie, bevorzugte Ecken der Schützen
• Momentum: starke und schwache Spielphasen

🔄 Buttons
• **← Back**: Game Center
• **Reset**: Punkte, Zeiten, Momentum-Grafik löschen`,

            en: `🗺️ Season Map

📊 Content (view only)
• Field + goals: all shots/goals of the season
• Goals: count + % per goal area
• Time buttons: goals per game section
• Momentum chart: own goals (green) / goals against (red) per section

🔍 Filters
• **Player filter**: only this player (green values)
• **Goalie filter**: only this goalie (red values)
• No filter: whole team
• Momentum chart follows the filter

💡 Analysis
• Clusters on the field: dangerous zones (own / opponent)
• Goal areas: goalie weak spots, shooters' favourite corners
• Momentum: strong and weak game phases

🔄 Buttons
• **← Back**: Game Center
• **Reset**: delete points, times, momentum chart`,

            ru: `🗺️ Season Map

📊 Содержание (только просмотр)
• Поле + ворота: все броски/голы сезона
• Ворота: количество + % по зонам ворот
• Кнопки времени: голы по отрезкам игры
• График Momentum: свои голы (зелёный) / пропущенные (красный) по отрезкам

🔍 Фильтры
• **Фильтр игроков**: только этот игрок (зелёные значения)
• **Фильтр вратарей**: только этот вратарь (красные значения)
• Без фильтра: вся команда
• График Momentum следует фильтру

💡 Анализ
• Скопления на поле: опасные зоны (свои / соперника)
• Зоны ворот: слабые места вратаря, любимые углы бомбардиров
• Momentum: сильные и слабые фазы игры

🔄 Кнопки
• **← Back**: Game Center
• **Reset**: удалить точки, время, график Momentum`,

            sv: `🗺️ Season Map

📊 Innehåll (endast visning)
• Plan + mål: alla skott/mål under säsongen
• Mål: antal + % per målområde
• Tidsknappar: mål per matchavsnitt
• Momentum-diagram: egna mål (grönt) / insläppta (rött) per avsnitt

🔍 Filter
• **Spelarfilter**: bara denna spelare (gröna värden)
• **Målvaktsfilter**: bara denna målvakt (röda värden)
• Utan filter: hela laget
• Momentum-diagrammet följer filtret

💡 Analys
• Ansamlingar på planen: farliga zoner (egna / motståndarens)
• Målområden: målvaktens svagheter, skyttarnas favorithörn
• Momentum: starka och svaga matchfaser

🔄 Knappar
• **← Back**: Game Center
• **Reset**: radera punkter, tider, momentum-diagram`,

            fi: `🗺️ Season Map

📊 Sisältö (vain katselu)
• Kenttä + maalit: kauden kaikki laukaukset/maalit
• Maalit: määrä + % maalialueittain
• Aikapainikkeet: maalit pelijaksoittain
• Momentum-kaavio: omat maalit (vihreä) / päästetyt (punainen) jaksoittain

🔍 Suodattimet
• **Pelaajasuodatin**: vain tämä pelaaja (vihreät arvot)
• **Maalivahtisuodatin**: vain tämä maalivahti (punaiset arvot)
• Ilman suodatinta: koko joukkue
• Momentum-kaavio seuraa suodatinta

💡 Analyysi
• Kasaumat kentällä: vaaralliset alueet (omat / vastustajan)
• Maalialueet: maalivahdin heikkoudet, ampujien suosikkikulmat
• Momentum: vahvat ja heikot pelivaiheet

🔄 Painikkeet
• **← Back**: Game Center
• **Reset**: poista pisteet, ajat, momentum-kaavio`,

            fr: `🗺️ Season Map

📊 Contenu (affichage seul)
• Terrain + buts : tous les tirs/buts de la saison
• Buts : nombre + % par zone du but
• Boutons de temps : buts par segment de jeu
• Graphique Momentum : nos buts (vert) / buts encaissés (rouge) par segment

🔍 Filtres
• **Filtre joueur** : seulement ce joueur (valeurs vertes)
• **Filtre gardien** : seulement ce gardien (valeurs rouges)
• Sans filtre : toute l'équipe
• Le graphique Momentum suit le filtre

💡 Analyse
• Concentrations sur le terrain : zones dangereuses (les nôtres / adverses)
• Zones du but : points faibles du gardien, coins préférés des tireurs
• Momentum : phases fortes et faibles du match

🔄 Boutons
• **← Back** : Game Center
• **Reset** : supprimer points, temps, graphique Momentum`
        }
    };
    
    const closeButtonText = {
        de: 'Schließen',
        en: 'Close',
        ru: 'Закрыть',
        sv: 'Stäng',
        fi: 'Sulje',
        fr: 'Fermer'
    };
    
    function detectCurrentPage(titleElement) {
        // Detect which page based on title text or parent container
        const text = titleElement.textContent.toLowerCase().trim();
        
        // Check parent page container
        const pageContainer = titleElement.closest('.page');
        if (pageContainer) {
            const pageId = pageContainer.id;
            if (pageId === 'teamSelectionPage') return 'team-selection';
            if (pageId === 'playerSelectionPage') return 'player-selection';
            if (pageId === 'lineUpPage') return 'line-up';
            if (pageId === 'seasonPage') return 'season';
            if (pageId === 'statsPage') return 'game-center';
            if (pageId === 'goalValuePage') return 'goal-value';
            if (pageId === 'torbildPage') return 'goal-map';
            if (pageId === 'seasonMapPage') return 'season-map';
        }
        
        // Fallback to text matching
        if (text.includes('team')) return 'team-selection';
        if (text.includes('player')) return 'player-selection';
        if (text.includes('season') && (text.includes('table') || text.includes('saison'))) return 'season';
        if (text.includes('game center')) return 'game-center';
        if (text.includes('goal value')) return 'goal-value';
        if (text.includes('goal map') || text.includes('torbild')) return 'goal-map';
        if (text.includes('season map')) return 'season-map';
        if (text.includes('season')) return 'season';
        
        return 'team-selection';
    }
    
    function convertMarkdownToHTML(markdown) {
        // Split by double newlines to get paragraphs
        const lines = markdown.split('\n');
        let html = '';
        let currentList = null;
        let listType = null;
        
        for (let i = 0; i < lines.length; i++) {
            let line = lines[i].trim();
            if (!line) {
                // Close any open list on empty line
                if (currentList) {
                    html += `</${listType}>`;
                    currentList = null;
                    listType = null;
                }
                continue;
            }
            
            // Trennlinie zwischen Abschnitten
            if (/^_{10,}$/.test(line)) {
                if (currentList) {
                    html += `</${listType}>`;
                    currentList = null;
                    listType = null;
                }
                html += '<hr class="info-divider">';
                continue;
            }
            
            // Check for bullet list (• or - at start)
            const bulletMatch = line.match(/^[•\-]\s+(.+)$/);
            if (bulletMatch) {
                if (!currentList || listType !== 'ul') {
                    if (currentList) html += `</${listType}>`;
                    html += '<ul>';
                    currentList = [];
                    listType = 'ul';
                }
                html += `<li>${bulletMatch[1].replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</li>`;
                continue;
            }
            
            // Check for numbered list (1. 2. 3. etc.)
            const numberedMatch = line.match(/^(\d+)\.\s+(.+)$/);
            if (numberedMatch) {
                if (!currentList || listType !== 'ol') {
                    if (currentList) html += `</${listType}>`;
                    html += '<ol>';
                    currentList = [];
                    listType = 'ol';
                }
                html += `<li>${numberedMatch[2].replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</li>`;
                continue;
            }
            
            // Close any open list before processing non-list items
            if (currentList) {
                html += `</${listType}>`;
                currentList = null;
                listType = null;
            }
            
            // Check if line looks like a section title (contains emoji or is all caps)
            if (line.match(/^(?:🎯|📊|📈|🏒|👥|🗺️?|📋|💡|🆕|🥅|📤|📥|📁|🔄|🔍|⏱️?|✏️?|⭐|⚠️?)/u)) {
                html += `<h2 class="info-section-title">${line}</h2>`;
            } else {
                // Regular paragraph
                html += `<p>${line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</p>`;
            }
        }
        
        // Close any remaining list
        if (currentList) {
            html += `</${listType}>`;
        }
        
        return html;
    }
    
    function showPageSpecificInfo(page) {
        // Get saved language or default to German
        const savedLanguage = AppStorage.getItem('infoLanguage') || 'de';
        const lang = savedLanguage;
        const info = pageInfos[page]?.[lang] || pageInfos[page]?.['de'] || 'Info nicht verfügbar';
        
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'info-modal';
        
        modal.innerHTML = `
            <div class="info-content">
                <div class="info-language-selector">
                    <select id="pageInfoLanguageSelect">
                        <option value="de">&#x1F1E9;&#x1F1EA; Deutsch</option>
                        <option value="en">&#x1F1FA;&#x1F1F8; English</option>
                        <option value="ru">&#x1F1F7;&#x1F1FA; Русский</option>
                        <option value="sv">&#x1F1F8;&#x1F1EA; Svenska</option>
                        <option value="fi">&#x1F1EB;&#x1F1EE; Suomi</option>
                        <option value="fr">&#x1F1EB;&#x1F1F7; Français</option>
                    </select>
                </div>
                ${convertMarkdownToHTML(info)}
                <button id="pageInfoCloseBtn" class="page-info-close-btn">${closeButtonText[lang] || closeButtonText.de}</button>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Set the saved language
        const languageSelect = document.getElementById('pageInfoLanguageSelect');
        if (languageSelect) {
            languageSelect.value = savedLanguage;
            
            // Language change event listener
            languageSelect.addEventListener('change', (e) => {
                const selectedLanguage = e.target.value;
                AppStorage.setItem('infoLanguage', selectedLanguage);
                modal.remove();
                showPageSpecificInfo(page); // Reload with new language
            });
        }
        
        // Close button event listener
        document.getElementById('pageInfoCloseBtn')?.addEventListener('click', () => {
            modal.remove();
        });
        
        // Close when clicking outside the modal content
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }
    
    function initPageTitleInfo() {
        // Make all page titles (h1 elements) clickable
        const pageTitles = document.querySelectorAll('.page h1');
        
        pageTitles.forEach(title => {
            // Add pointer cursor
            title.style.cursor = 'pointer';
            
            // Add click event listener
            title.addEventListener('click', () => {
                const page = detectCurrentPage(title);
                showPageSpecificInfo(page);
            });
        });
        
        console.log('Page title info initialized for', pageTitles.length, 'titles');
    }
    
    // Public API
    return {
        init: initPageTitleInfo,
        showPageSpecificInfo
    };
})();
