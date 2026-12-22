---
lang: de
title: "Prozentrechnung: Von Hand Rechnen, Rabatte und die Falle von Erhöhung und Senkung"
description: "Die vier Prozentformeln, die fast alles lösen, warum +10 % und dann −10 % nicht zum Ausgangswert zurückführt und der Unterschied zwischen Prozentpunkten und Prozent."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["prozent", "mathematik", "rechner", "finanzen"]
---

## Die vier Formeln, die fast alles lösen

| Frage | Formel | Beispiel |
|----------|---------|---------|
| Wie viel ist X % von Y? | `(X / 100) × Y` | 20 % von 150 = 30 |
| X ist wie viel Prozent von Y? | `(X / Y) × 100` | 30 von 150 = 20 % |
| Änderung von A nach B | `((B - A) / A) × 100` | 150 → 180 = +20 % |
| X % auf Y anwenden | `Y × (1 + X/100)` | 200 + 10 % = 220 |

Ein Rabatt ist die letzte Formel mit negativem X: `200 × (1 - 0.15) = 170`.

## Die Falle: +10 % und dann −10 %

Ein Produkt für 100 € steigt um 10 % → 110 €. Dann fällt es um 10 % → 99 €, nicht 100 €.

Jeder Prozentwert bezieht sich auf eine andere Basis. Multiplikativ: `1.10 × 0.90 = 0.99`. Deshalb addieren sich aufeinanderfolgende Rabatte nicht: 10 % + 10 % Rabatt = `0.9 × 0.9 = 0.81`, also insgesamt 19 % - nicht 20 %.

## Prozentpunkte vs Prozent

Ein Zinssatz steigt von 2 % auf 3 %:

- Er stieg um **1 Prozentpunkt** (2 → 3).
- Er stieg relativ um **50 %** `((3-2)/2)×100`.

Beide Aussagen sind wahr und bedeuten Unterschiedliches. In Nachrichten und Verträgen prüfe, welche Metrik gemeint ist.

## Prozente im Alltag

- **Trinkgeld**: 10 % = Wert ÷ 10.
- **Rabatt**: multipliziere mit `(1 - rabatt/100)`.
- **Erhöhung**: multipliziere mit `(1 + erhöhung/100)`.
- **Zinseszins**: wende die Formel wiederholt an (oder `(1+i)^n`).

## Rechne im Browser

Der [Prozentrechner](../../werkzeuge/prozentrechner/) führt alle vier Berechnungen live aus, akzeptiert Dezimalkommas - und nichts wird an Server gesendet.