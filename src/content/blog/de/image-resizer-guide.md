---
lang: de
title: "Bilder Ohne Qualitätsverlust Verkleinern: Praxisleitfaden (2026)"
description: "Bilder im Browser verkleinern und dabei Seitenverhältnis und Schärfe behalten. Verstehe Auflösung vs Dateigröße, den DPI-Mythos, wann Verkleinern statt Komprimieren sinnvoll ist und empfohlene Formate."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["bild größe ändern", "bild", "bild komprimieren", "seo", "web"]
---

## Verkleinern vs Komprimieren: was ist der Unterschied?

- **Verkleinern** ändert die Pixelmaße (Breite × Höhe).
- **Komprimieren** behält die Maße und reduziert das Gewicht durch einen besseren Codec oder geringere Qualität.

Ist ein Bild 4.000 px breit, wird aber bei 800 px angezeigt, behebt Verkleinern die Verschwendung viel effizienter als Komprimieren. Ist die Größe schon richtig und die Datei noch schwer, komprimiere sie.

Faustregel: **erst auf Anzeigegröße verkleinern, dann komprimieren.**

## Der DPI-Mythos

Im Web gibt es kein DPI: Der Browser rechnet in CSS-Pixeln. Ein Bild mit 1200×630 px bleibt 1200×630 px, ob es als 72 oder 300 DPI markiert ist. DPI zählt für den Druck - und selbst dort zählt die Pixelzahl zusammen mit der physischen Größe.

Für Retina/hochdichte Displays liefere 2× der CSS-Anzeigegröße und lass den Browser entscheiden.

## Seitenverhältnis

Das Verhältnis zu halten vermeidet verzerrte Bilder. Wenn du nur die Breite setzt, sollte die Höhe automatisch berechnet werden. Zuschneiden ist etwas anderes als Verkleinern: Zuschneiden ändert den Bildausschnitt; Verkleinern erhält alles, nur kleiner.

## Schritt für Schritt

1. Öffne den [Bild-Größe-Ändern](../../werkzeuge/bild-groesse-aendern/).
2. Lade das Bild (JPG, PNG, WebP...).
3. Stelle die gewünschte Breite/Höhe (oder einen Prozentsatz) ein und behalte das Verhältnis.
4. Lade das Ergebnis herunter.

Die Verarbeitung nutzt Canvas im Browser: Das Bild verlässt deinen Computer nie.

## Welche Größe wofür

- **Website-Hero**: 1600-1920 px breit (oder 2× des Containers).
- **Bild im Artikel**: 800-1200 px.
- **OG-Bild (Social Sharing)**: 1200×630 px.
- **Thumbnail/Video**: 1280×720 px.
- **E-Mail**: 600 px Breite ist über E-Mail-Clients hinweg sicher.
- **Produktfoto**: 1000-1500 px reichen meist für vernünftigen Zoom.

## Formate: nach dem Verkleinern wählen

- **WebP**: beste Balance für die meisten Fotos im Web.
- **AVIF**: noch kleiner, großartig für große Bilder, etwas weniger kompatibel.
- **PNG**: nötig für Transparenz und Text-Screenshots.
- **JPG**: universell, gut für Fotos ohne Transparenz.

## Warum das für SEO zählt

Schwere Bilder bremsen die Seite und schaden den Core Web Vitals (besonders LCP). Die richtige Größe in einem modernen Format auszuliefern ist eine der Optimierungen mit größter Wirkung bei geringstem Aufwand. Kombiniere es mit `loading="lazy"` unter dem Fold und expliziten `width/height` gegen Layout-Shift.

## Kein Upscaling

Über die Originalauflösung zu vergrößern erzeugt keine Details - der Browser erfindet Pixel und das Ergebnis wirkt unscharf. Verkleinere nach unten; nach oben nur mit speziellen KI-Modellen.

## Fazit

Auf Anzeigegröße verkleinern, danach komprimieren und das richtige Format wählen. Nutze den [Bild-Größe-Ändern](../../werkzeuge/bild-groesse-aendern/), um alles lokal zu erledigen, ohne Upload.