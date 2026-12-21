---
lang: de
title: "Bild zuschneiden: Seitenverhältnisse, Pixel und warum im Browser"
description: "Fotos präzise zuschneiden, wann ein festes Seitenverhältnis (1:1, 16:9) sinnvoll ist, was beim Export als PNG, JPEG oder WebP mit der Qualität passiert – und warum lokale Verarbeitung zählt."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["bild", "zuschnitt", "foto", "datenschutz"]
---

## Zuschneiden ist nicht Skalieren

- **Zuschneiden** wählt einen Teil des Bildes und verwirft den Rest – die übrigen Pixel bleiben unverändert.
- **Skalieren** tastet das ganze Bild auf neue Maße ab – Details können verschwimmen.

Willst du ein Gesicht rahmen, Ränder entfernen oder ein Detail isolieren, schneide zu. Willst du eine kleinere Datei und alles behalten, nutze den [Bild-Verkleinerer](../../werkzeuge/bild-groesse-aendern/).

## Wann ein Seitenverhältnis fixieren?

Feste Verhältnisse vermeiden Nacharbeit:

| Verhältnis | Üblicher Einsatz |
|------------|------------------|
| 1:1 | Profilbild, Instagram, Marktplätze |
| 4:3 / 3:2 | Kamerafotos, Präsentationen |
| 16:9 | Videocover, Banner, Folien |
| 9:16 | Stories, Reels, TikTok |

Mit `Frei` stellst du Breite und Höhe unabhängig ein – praktisch für Diagramme und Screenshots.

## Qualität: PNG, JPEG oder WebP

- **PNG**: verlustfrei, ideal für Screenshots, Logos und Transparenz. Größere Datei.
- **JPEG**: kleiner, kodiert aber neu – hohe Qualität (90 %+) wählen, um Unschärfe zu vermeiden.
- **WebP**: kleiner als JPEG bei gleicher wahrgenommener Qualität; gut fürs Web.

Der Zuschnitt selbst verliert nichts: Der gewählte Bereich wird in Originalauflösung kopiert. Verluste entstehen nur durch Neukodierung in verlustbehafteten Formaten.

## Pixel-Koordinaten

Gute Werkzeuge zeigen X, Y, Breite und Höhe in Pixeln des Originalbildes – nicht des Bildschirms. So sind Zuschnitte reproduzierbar (z. B. `x=320, y=180, Breite=800, Höhe=800`) und über Projekte hinweg wiederverwendbar.

## Warum im Browser

Dokumentenfotos, Chat-Screenshots, Befunde: Bilder, die man nicht an den Server irgendeiner Seite schicken möchte. Der Zuschnitt per Canvas passiert auf deinem Rechner.

Öffne den [Bild-Cropper](../../werkzeuge/bild-zuschneiden/) und probiere es aus.
