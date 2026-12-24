# Projektregeln für Copilot/Codex

## Ziel

Diese App ist eine statische, offline nutzbare Lernwelt für Grundschulkinder in Bayern. Keine Installation, kein Backend, keine externen Dienste und keine Benutzerregistrierung.

## Technik

- Nur HTML5, CSS3 und modernes JavaScript.
- Klassische Skript-Tags verwenden, keine ES-Modulimporte oder Fetch-Aufrufe für lokale Dateien.
- LocalStorage als Speicherung nutzen und einen Speicher-Ausfall abfangen.
- Keine externen Schriftarten, CDNs oder Bilddienste verwenden.
- Lokale SVG-Dateien für Illustrationen verwenden.
- Desktop, Tablet und Smartphone vollständig berücksichtigen.

## Architektur

- UI-Sichtlogik bleibt in `js/app.js` und `modules/`.
- Familienpersonen und Haustiernamen werden zentral in `data/familie.js` verwaltet.
- Fächer werden in `data/faecher.js` definiert.
- Aufgabenmodule liegen in `data/<fach>/` und interaktive Module in `modules/<fach>/`.
- Gemeinsame UI-Hilfen liegen in `modules/ui.js`.
- Neue Fächer sollen über Daten- und Modulregistrierung ergänzt werden können, ohne bestehende Module umzubauen.
- Fachdaten liegen in `data/<fach-id>/`; zugehörige interaktive Ansichten liegen in `modules/<fach-id>/`.

## Lerninhalte

- Altersgerecht, positiv und nicht beschämend formulieren.
- Keine Ranglisten, kein Zeitdruck und keinen Verlust verdienten Fortschritts.
- LehrplanPLUS beachten und darüber hinausgehende Inhalte als freiwillige Zusatzaufgaben kennzeichnen.
- Kommasätze müssen eindeutige, obligatorische Lösungskommas enthalten.
- Fakultative Kommas vermeiden.
- Aufgabendaten müssen eine eindeutige ID besitzen.
- Kommaspositionen möglichst aus dem Lösungssatz ableiten.
- Historische Fakten von erfundenen Rahmengeschichten klar trennen und Quellen nennen.

## Design

- Pastell: Salbeigrün, Himmelblau, Sonnengelb und Orange.
- Warmer heller Hintergrund, große gut lesbare Schrift und große Touch-Ziele.
- Dezente Schatten, runde Formen und kurze freundliche Animationen.
- Lena und Sebastian als wiederkehrende Hasennamen verwenden.
- Keine Werbung, keine überladene Oberfläche.

## Dokumentation und Tests

- Neue Funktionen in der README erklären.
- Nach Inhaltsänderungen IDs, Anzahl je Schwierigkeitsstufe und technische Auswertung prüfen.
- Profilwechsel, Rundenablauf, fehlerhafte und leere Kommasätze, Speicherlogik sowie Import/Export mit dem Browser testen.
- Sperr- und Zurücksetzfunktionen je Profil und Bereich mit vorhandenen Fortschritten testen.
