---
lang: de
title: "Video und Bilder im Browser Komprimieren, Ohne Qualität zu Verlieren (Kostenlos)"
description: "Praxisleitfaden zum Verkleinern von Videos und Bildern direkt im Browser - kein Upload, keine Installation. Bitrate, Auflösung, Formate und die genauen Schritte."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["video komprimieren", "bild komprimieren", "ffmpeg", "privatsphäre", "browser"]
---

## Warum im Browser komprimieren?

Klassische Online-Kompressoren verlangen, dass du die Datei auf einen Server hochlädst. Das heißt: auf den Upload warten, dem Empfänger vertrauen und hoffen, dass die Datei danach gelöscht wird. Lokale Verarbeitung beseitigt alle drei Probleme: Die Datei verlässt deinen Computer nie, es gibt keine Upload-Warteschlange, und das Ergebnis ist fertig, sobald der Job endet.

SLIT.IO macht das mit WebAssembly und Web Workers: Dieselbe Video-Engine (FFmpeg), die auf einem Server liefe, läuft im Browser, im Hintergrund, ohne die Seite einzufrieren.

## Video: Was die Dateigröße wirklich bestimmt

Bevor du auf "Komprimieren" klickst, lohnt es sich, die drei wichtigsten Faktoren zu verstehen:

- **Bitrate**: wie viele Daten pro Videosekunde. Sie bestimmt die endgültige Größe. Für 1080p balancieren 2.500-5.000 kbps meist Qualität und Größe; für 720p 1.500-2.500 kbps.
- **Auflösung**: 4K bei 1.000 kbps sieht schrecklich aus, weil sich die Bitrate auf viele Pixel verteilt. 4K vor dem Komprimieren auf 1080p zu reduzieren ist oft besser, als nur die Bitrate zu senken.
- **Codec**: H.264 ist am kompatibelsten; VP9 und AV1 komprimieren besser, brauchen aber länger.

Gute Faustregel: **erst die Auflösung senken, dann die Bitrate**. Das Ergebnis sieht besser aus als umgekehrt.

## Schritt für Schritt: ein Video komprimieren

1. Öffne den [Medien-Kompressor](../../werkzeuge/medien-komprimieren/).
2. Wähle dein Video (MP4, WebM, MOV und andere gängige Formate).
3. Wähle die Qualität und beobachte die geschätzte Größe.
4. Lade das Ergebnis herunter. Nichts wurde an einen Server gesendet.

Die Verarbeitung läuft in einem Web Worker - du kannst den Tab weiter benutzen, während das Video komprimiert wird.

## Bilder: verlustbehaftet vs verlustfrei

Für Bilder gibt es zwei Wege:

- **Verlustfrei**: ordnet die Daten neu, ohne Informationen zu verwerfen. Bescheidene Ersparnis, aber das Bild bleibt identisch.
- **Verlustbehaftet**: verwirft Details, die das Auge kaum bemerkt. Hier entstehen die 60-90 % Reduktion.

Bei Fotos und Produktbildern ist hochwertige verlustbehaftete Kompression fast immer unsichtbar. Bei Screenshots mit kleiner Schrift lieber verlustfrei oder ein optimiertes PNG.

## Empfohlene Formate 2026

- **Bilder**: WebP für den Alltag, AVIF wenn Kompatibilität keine Rolle spielt, PNG für Transparenz und Text.
- **Video**: H.264 (MP4) für maximale Kompatibilität, WebM/VP9 wenn kleinere Größe wichtiger ist.
- **Dokumente und generische Dateien**: ZIP bleibt der Standard zum Bündeln und Verkleinern.

## Häufige Fragen

### Ist Videokompression im Browser schnell?

Für kurze Clips und Handyvideos ja. Sehr große Dateien hängen von Speicher und CPU deines Computers ab - werden aber weiterhin ohne Upload verarbeitet.

### Wird die Qualität schlechter?

Das hängt von den Einstellungen ab. Auflösung und Bitrate unverhältnismäßig zu senken schadet; beide zusammen anzupassen hält die visuelle Qualität in den meisten Fällen.

### Wird meine Datei irgendwohin hochgeladen?

Nein. Die Verarbeitung geschieht im Browser-Tab. Du kannst nach dem Laden sogar offline gehen (die Seite ist eine PWA).

### Funktioniert es auf dem Handy?

In modernen Browsern ja, aber große Videos brauchen mehr Speicher - auf dem Handy lieber kurze Clips.

## Fazit

Im Browser zu komprimieren gibt dir das Beste aus beiden Welten: kleinere Dateien, ohne deine Daten abzugeben. Starte mit dem [Medien-Kompressor](../../werkzeuge/medien-komprimieren/) und passe die Auflösung vor der Bitrate an, um die Qualität zu halten.
