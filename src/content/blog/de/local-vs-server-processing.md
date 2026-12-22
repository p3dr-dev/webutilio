---
lang: de
title: "Werden Deine Dateien Hochgeladen? So Erkennst Du, ob ein Online-Werkzeug Lokal Verarbeitet"
description: "Eine praktische Checkliste, um herauszufinden, ob eine Seite deine Dateien im Browser oder auf einem Server verarbeitet: Netzwerk-Tab, Offline-Test, Größenlimits, Richtlinien und Warnsignale."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["privatsphäre", "werkzeuge", "sicherheit", "lokale verarbeitung"]
---

## Warum das wichtig ist

Wenn du ein PDF, ein Ausweisfoto oder ein JSON mit Kundendaten an ein Online-Werkzeug schickst, können zwei sehr verschiedene Dinge passieren:

- **Lokale Verarbeitung**: Die Datei wird in deinem eigenen Tab gelesen und umgewandelt; nichts reist durchs Internet.
- **Server-Verarbeitung**: Die Datei wird hochgeladen, auf einer anderen Maschine verarbeitet und zurückgeschickt - und kann gespeichert, protokolliert oder zum Training genutzt werden.

Die Oberfläche ist identisch. Der Unterschied liegt im Hintergrund, und es ist deine Verantwortung (oder die deiner Firma), ihn zu kennen.

## Methode 1: Entwicklerwerkzeuge öffnen

1. Öffne das Werkzeug und drücke **F12** (oder Strg+Shift+I).
2. Gehe zum Tab **Netzwerk** und leere ihn.
3. Nutze das Werkzeug mit einer kleinen Datei.
4. Achte auf Anfragen mit großem Body (POST/PUT) an die Domain der Seite oder anderswohin.

Wenn keine Anfrage den Inhalt deiner Datei trägt, blieb sie lokal. Statische Seiten erzeugen auch JS/CSS-Anfragen - entscheidend ist der **Body mit deiner Datei**.

## Methode 2: Offline testen

Lade die Seite, aktiviere den Flugmodus/trenne das Internet und versuche, das Werkzeug zu nutzen.

- **Funktioniert weiter** → lokale Verarbeitung (oder war im Cache).
- **Scheitert sofort** → wahrscheinlich hängt es vom Server ab.

## Methode 3: Limits und Richtlinie prüfen

- Werkzeuge mit kleinem MB-Limit und "bitte anmelden" verarbeiten oft serverseitig.
- Spricht die Datenschutzerklärung von "temporärer Speicherung" oder "Aufbewahrung für X Tage"? Das deutet auf einen Upload hin.
- Open-Source-Seiten erlauben dir, den Code zu prüfen - das bestmögliche Signal.

## Methode 4: Geschwindigkeit und Größe

500 MB im Browser zu verarbeiten ist durch Speicher und CPU begrenzt. Wenn dieselbe riesige Datei "in 2 Sekunden verarbeitet" ist bei langsamer Verbindung, geschah etwas außerhalb deines Computers.

## Warnsignale

- Upload-Fortschrittsbalken proportional zur Dateigröße
- "Deine Datei wird in 24 h gelöscht" (wenn sie hochgeladen wurde, existiert sie auf einem Server)
- Das Werkzeug verlangt ein Konto für große Dateien
- Keine Erwähnung von Verarbeitung im Browser
- Scheitert es ohne Internet? Dann war es ein Server

## Was SLIT.IO macht

Alle SLIT.IO-Werkzeuge laufen mit JavaScript und WebAssembly in deinem Browser (Canvas, Web Crypto, FFmpeg.wasm, ONNX). Du kannst nach dem ersten Laden offline gehen - die Seite ist eine PWA. Es gibt keinen Datei-Upload zur Verarbeitung.

## Häufige Fragen

### Ist lokale Verarbeitung immer sicherer?
Sie beseitigt das Risiko einer Server-Flucht, schützt aber nicht vor bösartigen Browser-Erweiterungen. Halte Browser und Erweiterungen unter Kontrolle.

### Woher weiß ich, ob eine Seite meine Datei gespeichert hat?
Aus der Datenschutzerklärung, dem Netzwerkverhalten und dem Fehlen eines Uploads. Ohne Upload gibt es nichts auf dem Server zu speichern.

### Können lokale Werkzeuge langsamer sein?
Bei riesigen Dateien ja - dein Computer ist die Grenze. Dafür verlässt nichts dein Gerät.

## Fazit

Bevor du sensible Dokumente sendest, nimm dir 30 Sekunden: Netzwerk, offline, Richtlinie. Ist das Werkzeug lokal, bleiben deine Dateien bei dir. Starte mit den [SLIT.IO-Werkzeugen](../../werkzeuge/), alle lokal.