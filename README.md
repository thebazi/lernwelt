# Lernwelt

Eine vollständig lokale Lern-App für die Kinder Antonia (3. Klasse) und Johannes (4. Klasse) aus Landshut.

## Start

1. Öffne den Ordner `Lernwelt`.
2. Doppelklicke auf `lernwelt.html`.
3. Die App läuft direkt im Browser und benötigt keinen Server.

Nach Änderungen kann der Workspace-Skill **Veröffentlichung in GitHub Repository**
aufgerufen werden. Er prüft den Git-Status, commitet und pusht nach
`thebazi/lernwelt` und wartet auf den erfolgreichen GitHub-Pages-Build.

### Auf dem iPhone

Ein Tippen auf den Ordner in der OneDrive-App startet keine Website. OneDrive ist
nur ein Speicherort und öffnet HTML-Dateien dort nicht zuverlässig im Browser.

Die gesamte Lernwelt aus dem Ordner `Lernwelt` in die iPhone-App **Dateien**
kopieren oder herunterladen. Anschließend:

1. In der App **Dateien** den Ordner `Lernwelt` öffnen.
2. Auf `index.html` tippen.
3. Mit **Teilen > In Safari öffnen** oder **In Safari öffnen** bestätigen.

Die Ordnerstruktur mit `lernwelt.html`, `css/`, `js/`, `modules/`, `data/` und
`assets/` muss dabei vollständig erhalten bleiben. `index.html` leitet zur
Startdatei `lernwelt.html` weiter.

Alternativ kann der Ordner auf einem Rechner über einen lokalen Webserver
bereitgestellt und die Adresse in Safari auf dem iPhone geöffnet werden. Dafür
etwa in der Konsole `python -m http.server 8000` im Ordner `Lernwelt` starten
und auf dem iPhone die lokale Adresse des Rechners verwenden.

Internet, API-Schlüssel, externe Schriftarten oder Installationen sind nicht nötig. Die App verwendet Browser-LocalStorage und funktioniert bei eingeschränktem Speicherfall mit einer sichtbaren Warnung weiter.

## Funktionen

- Getrennte Profile für Antonia und Johannes
- Familienmitglieder: Papa Michael, Mama Marianne, Antonia, Johannes, Lena und Sebastian
- Neun Fächer; Deutsch enthält das Lernmodul Kommasetzung
- Religion wird als katholische Religion angezeigt
- Heimat- und Sachunterricht enthält eine interaktive Bayernkarte mit allen sieben Regierungsbezirken und Hauptstädten
- Heimat- und Sachunterricht enthält das Kapitel „Die Landshuter Hochzeit – 1475“ mit Zeitreise, fünf Lerneinheiten, 56 Aufgaben und einer Abschlussprüfung
- Das Kapitel bietet 20 zufällige Prüfungsfragen; ab 90 Prozent gibt es eine personalisierte, druckbare Urkunde
- Fächer ohne aktive Lerninhalte werden in der Übersicht blasser dargestellt
- Die Startseite zeigt eine eigene Silhouette von Landshut, Burg Trausnitz und Isar
- Johannes und Antonia haben eigene Maskottchen mit fröhlichem Gesichtsausdruck und Reaktionen bei Antworten
- Eltern können Lernbereiche je Kind im Elternbereich sperren oder wieder freigeben
- Eltern können Lernfortschritte je Modul oder ganzes Fach je Kind zurücksetzen
- Kinder melden sich mit ihrer persönlichen PIN an; der Elternbereich ist mit 2014 geschützt
- Beim Start wird zuerst eine Auswahlseite mit Antonia, Johannes und den Eltern angezeigt
- Platzhalterseiten für noch nicht gefüllte Fächer
- Regeln, gemeinsame und selbstständige Übungen
- Schnelle, normale, große und Lernprobe-Runden
- 120 eindeutige Kommasatz-Aufgaben in drei Schwierigkeitsstufen
- Zweiter Versuch und verständliche Lösungserklärungen
- Sterne, Karotten, Auszeichnungen und Hasengarten
- Getrennte Lernstatistik und Elternübersicht
- JSON-Export und JSON-Import
- Responsive Bedienung mit Maus und Touch

## Ordnerstruktur

```text
Lernwelt/
  lernwelt.html
  css/
  js/
  assets/
    illustrations/
  data/
    familie.js
    faecher.js
    deutsch/
      kommasetzung.js
    hsu/
      regierungsbezirke.js
      landshuter-hochzeit.js
  modules/
    deutsch/
      kommasetzung.js
    hsu/
      regierungsbezirke.js
      landshuter-hochzeit.js
    ui.js
  README.md
  AGENTS.md
```

## Daten erweitern

Neue Aufgaben werden in `data/deutsch/kommasetzung.js` als Aufgabendatensatz ergänzt. `makeTask()` übernimmt die Ermittlung der Kommapositionen aus dem richtigen Lösungssatz. Dafür gehören die Kommas in `solution` mit Komma plus Leerzeichen. Pflichtfelder sind:

- `id`
- `level`
- `recommendedClass`
- `category`
- `solution`
- `tip`
- `explanation`

## Neues Fach oder Lernmodul

1. Fach in `data/faecher.js` ergänzen.
2. Lerninhalte in `data/<fach-id>/` ablegen.
3. UI-Logik in `modules/<fach-id>/` erstellen.
4. Das Modul in `lernwelt.html` vor `js/app.js` einbinden.
5. Die Fachnavigation in `js/app.js` auf das neue Modul verbinden.

Bestehende Module müssen dadurch nicht geändert werden.

## Fortschritt weitergeben

Unter „Für die Eltern“ kann eine JSON-Datei exportiert werden. Die gleiche Datei kann auf einem anderen Gerät über „Fortschritt importieren“ geladen werden.
