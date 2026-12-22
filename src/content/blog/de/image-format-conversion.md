---
lang: de
title: "Bild Konvertieren: PNG, JPG, WebP, AVIF und SVG - Wann Welches Format?"
description: "Leitfaden zu Web-Bildformaten: Transparenz, Kompression, Vektor, Animation und die klassischen Konvertierungsfehler (JPG zu PNG stellt keine Qualität wieder her). Mit Schritt-für-Schritt im Browser."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["bild", "konvertieren", "webp", "formate", "bild komprimieren"]
---

## Die Formate und wofür jedes dient

- **JPG/JPEG**: Fotos, verlustbehaftete Kompression, keine Transparenz. Universell und klein für Fotos.
- **PNG**: Transparenz und verlustfreie Kompression. Ideal für Screenshots, Logos und Icons.
- **WebP**: modernes Google-Format, unterstützt Transparenz und Animation, meist 25-35 % kleiner als JPG/PNG bei gleicher Qualität.
- **AVIF**: oft noch kleiner als WebP, unterstützt HDR und Transparenz; etwas geringere Kompatibilität.
- **SVG**: Vektor (mathematische Formen), unendlich skalierbar, ideal für Logos und Icons; unbrauchbar für Fotos.
- **GIF**: alte, schwere Animation; für Animationen lieber Video (MP4/WebM) oder animiertes WebP.

## Konvertieren erzeugt keine Qualität

Der häufigste Fehler: ein JPG in PNG umwandeln und hoffen, das Bild wird besser. Konvertierung bewahrt, was existiert - ein JPG hat bei der Kompression bereits Information verloren. PNG macht die Datei nur größer, ohne Details zurückzuholen.

Regeln:
- JPG → PNG: nur sinnvoll, wenn du Transparenz brauchst (die JPG nicht hat) - und der Hintergrund wird nicht von selbst transparent.
- PNG → WebP: fast immer ein Größengewinn mit erhaltener Transparenz.
- Alles → JPG: verliert Transparenz (Hintergrund wird weiß/schwarz).
- SVG → PNG: rastert in gewünschter Größe - praktisch für ein Logo, wo Raster nötig ist.
- PNG → SVG: **vektorisiert nicht** wirklich; es bettet das Bild nur ein. Echtes Vektorisieren braucht ein eigenes Werkzeug.

## Wann konvertieren

- Bilder fürs Web leichter machen (WebP/AVIF).
- Einen Fotobestand vereinheitlichen.
- Ein Raster-Icon aus einem SVG erzeugen.
- Transparenz brauchen (PNG/WebP).
- Kompatibilität mit einem alten System, das nur JPG akzeptiert.

## Schritt für Schritt

1. Öffne den [Datei-Konverter](../../werkzeuge/datei-konverter/).
2. Wähle das Bild.
3. Wähle das Ausgabeformat.
4. Lade das Ergebnis herunter.

Die Verarbeitung geschieht im Browser - das Bild wird an keinen Server gesendet.

## Tipps

- Wähle das Format **vor** dem Bearbeiten; danach zu konvertieren ist Nacharbeit.
- Fürs Web: probiere WebP und vergleiche Größe und Schärfe.
- Verkleinere vor dem Konvertieren auf Anzeigegröße (siehe den [Verkleinerungs-Leitfaden](../image-resizer-guide/)).
- Screenshots mit Text: PNG oder verlustfreies WebP, niemals JPG.
- Transparenz: PNG oder WebP; JPG verwirft sie.

## Häufige Fragen

### Stellt JPG zu PNG die Qualität wieder her?
Nein. PNG holt nicht zurück, was JPG verworfen hat.

### Bestes Format für Fotos im Web?
WebP oder AVIF; JPG als universeller Fallback.

### Wird meine Datei hochgeladen?
Nein - die Konvertierung ist lokal im Browser.

### Kann SVG zu PNG konvertiert werden?
Ja, indem man in der gewünschten Größe rastert.

## Fazit

Das richtige Format ist Teil der Optimierung: wähle nach Zweck (Foto, Logo, Transparenz, Animation), verkleinere vorher und konvertiere lokal im [Datei-Konverter](../../werkzeuge/datei-konverter/).