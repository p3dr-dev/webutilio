---
lang: de
title: "Bildschirmrecorder online: Bildschirm mit Ton aufnehmen, ohne etwas zu installieren"
description: "Nimm Bildschirm, Fenster oder Tab im Browser auf: wann Ton funktioniert, welche Formate entstehen und Tipps für eine saubere Aufnahme – ohne das Video irgendwohin hochzuladen."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["bildschirmrecorder", "video", "tutorial", "datenschutz"]
---

## Der Browser kann deinen Bildschirm längst aufnehmen

Seit der `getDisplayMedia`-API kann jeder moderne Browser Bildschirm, Fenster oder Tab erfassen – ohne OBS oder Erweiterungen. Zusammen mit `MediaRecorder` wird daraus sofort eine Videodatei.

## Ton: der übliche Schwachpunkt

Ton ist der verwirrende Teil:

- **Chrome-Tab**: Der Ton des Tabs selbst lässt sich aufnehmen (gut für Videos, Kurse, Anrufe).
- **Ganzes Fenster**: meist nur Video.
- **Ganzer Bildschirm**: hängt vom System ab – unter Windows lässt sich Systemton meist teilen.
- **Mikrofon**: wird von diesem Ablauf nicht erfasst; für Kommentar die Stimme separat aufnehmen und später zusammenführen.

Kein Ton? Prüfe, ob du im Auswahldialog des Browsers die Ton-Option aktiviert hast.

## Formate

Der Browser nimmt in **WebM** (VP8/VP9/Opus) oder **MP4** (H.264/AAC) auf, wenn unterstützt. WebM eignet sich fürs Web und YouTube; brauchst du MP4 zum Schneiden, konvertiere mit dem [Medien-Kompressor](../../werkzeuge/medien-komprimieren/) oder FFmpeg.

## Tipps für eine saubere Aufnahme

1. **Benachrichtigungen schließen** und Tabs mit sensiblen Daten – sie erscheinen im Video.
2. Höchstens in **1080p** aufnehmen: höhere Auflösungen belasten die Echtzeit-Verarbeitung.
3. Wenn möglich den **Tab** statt des ganzen Bildschirms teilen: weniger Ablenkung, einfacher Ton.
4. Vor etwas Wichtigem einen 10-Sekunden-Test machen.

## Wenn der Browser nicht reicht

Für lange Aufnahmen, mehrere Tonquellen, Schnitt oder Kamera neben dem Bildschirm ist eine dedizierte App (z. B. OBS) besser. Für kurze Tutorials, Demos und Feedback reicht der Browser.

Öffne den [Bildschirmrecorder](../../werkzeuge/bildschirm-recorder/): Das Video entsteht auf deinem Rechner und nur du entscheidest, was damit passiert.
