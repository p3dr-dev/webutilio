---
lang: de
title: "Einheiten umrechnen: exakte Faktoren, Temperatur und die GB-gegen-GiB-Verwirrung"
description: "Warum eine Meile 1609,344 m sind, wie man Temperatur ohne vergessenen Versatz umrechnet und wann 1 GB nicht 1024 MB ist - mit dem lokalen Umrechner von SLIT.IO."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["umrechner", "einheiten", "maße", "werkzeug"]
---

## Exakte Faktoren statt Näherungen

Viele Einheiten sind international exakt definiert - der Wert ist nicht gerundet:

| Umrechnung | Exakter Faktor |
|------------|----------------|
| 1 Zoll | 2,54 cm |
| 1 Fuß | 0,3048 m |
| 1 Meile | 1609,344 m |
| 1 Pfund | 0,45359237 kg |
| 1 Seemeile | 1852 m |

Näherungen summieren Fehler: 100 Meilen mit 1,6 statt 1,609344 umgerechnet ergeben schon 0,9 km Abweichung. Der [Einheiten-Umrechner](../../werkzeuge/einheiten-umrechner/) nutzt die exakten Faktoren und rundet nur bei der Anzeige.

## Temperatur ist anders

Länge und Masse sind proportional: einfach multiplizieren. Temperatur nicht:

- `°F = °C × 9/5 + 32`
- `K = °C + 273,15`

Das `+ 32` ist ein Versatz. Deshalb ist 20 °C nicht „doppelt so warm“ wie 10 °C, und ein einfacher Dreisatz liefert falsche Ergebnisse.

## GB gegen GiB: Wer hat recht?

- **Dezimal (SI)**: 1 KB = 1000 B, 1 GB = 1000 MB. Genutzt von Laufwerksherstellern und Netzwerk.
- **Binär**: 1 KiB = 1024 B, 1 GiB = 1024 MiB. Genutzt von Windows (das „GB“ für GiB anzeigt) und manchen Systemen.

Darum erscheint ein „16-GB-USB-Stick“ unter Windows als ~14,9 GiB: gleiche Zahl, andere Einheit. Der Umrechner bietet beide Skalen zum Vergleichen.

## Weitere nützliche Kategorien

Fläche (m², Hektar, Acres), Volumen (Liter, Gallonen, Tassen), Geschwindigkeit (km/h, mph, Knoten), Zeit und digitale Daten.

Öffne den [Einheiten-Umrechner](../../werkzeuge/einheiten-umrechner/) - die Berechnung läuft im Browser, nichts wird an Server gesendet.
