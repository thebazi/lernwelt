---
name: veroeffentlichung-github-repository
description: Veröffentlicht Änderungen der Lernwelt in GitHub und aktualisiert die GitHub-Pages-Website https://thebazi.github.io/lernwelt/. Verwenden nach neuen oder geänderten Dateien, vor einem erneuten Link an Nutzer oder nach einer Aufgabe mit der ausdrücklichen Bitte zu veröffentlichen.
---

# Veröffentlichung in GitHub Repository

Ziel: Änderungen in `thebazi/lernwelt` committen, auf `main` pushen und den GitHub-Pages-Build prüfen.

## Ablauf

1. Repository-Status und Diff prüfen.
2. Keine privaten Daten oder Zugangsdaten committen.
3. Die lokale Lernwelt kurz testen. Für die statische App mindestens `index.html` und `lernwelt.html` sowie die verknüpften Unterordner prüfen.
4. Änderungen mit einem kurzen deutschen Commit-Text committen.
5. Über GitHub CLI authentifizieren und auf `main` pushen.
6. GitHub Pages-Build prüfen.
7. Die öffentliche Website `https://thebazi.github.io/lernwelt/` auf HTTP-Erfolg testen.

## Ausführung

Im Repository-Root ausführen:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/publish-github-pages.ps1
```

Das Skript soll keine Fremdrepositorys verwenden. Repository und Zieladresse sind fest:

- Owner: `thebazi`
- Repository: `lernwelt`
- Branch: `main`
- Website: `https://thebazi.github.io/lernwelt/`

## Fehlerbehandlung

- Bei fehlender GitHub-Anmeldung zuerst `gh auth login --hostname github.com --git-protocol https --web` ausführen.
- Bei fehlenden Git-Credentials `gh auth setup-git` ausführen.
- Bei einem fehlgeschlagenen oder laufenden Pages-Build den letzten Build-Status mit `gh api repos/thebazi/lernwelt/pages/builds/latest` prüfen.
- Bei nicht geänderten Dateien keinen leeren Commit erstellen.
- Bei Konflikten oder nicht erwarteten fremden Änderungen nicht automatisch überschreiben oder zurücksetzen.
