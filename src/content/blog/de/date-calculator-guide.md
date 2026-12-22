---
lang: de
title: "Datumsdifferenz: Tage, Wochen und Alter Berechnen (Ohne Zeitzonenfehler)"
description: "Verstehe, wie man Tage zwischen Daten zählt, den Effekt von Schaltjahren und Monaten mit 28-31 Tagen, den klassischen Zeitzonen-Bug und wie man das exakte Alter sicher berechnet."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["daten", "datumsdifferenz", "alter", "rechner"]
---

## Tage zählen wirkt einfach, ist es aber nicht

Wie viele Tage liegen zwischen dem 1. und 31. Januar? 30. Zwischen dem 28. Februar 2024 und dem 1. März 2024? 2 (2024 ist ein Schaltjahr). 2023 wäre derselbe Zeitraum 1 Tag.

Die drei Feinde der Datumsrechnung:

- **Monate unterschiedlicher Länge** (28, 29, 30 oder 31 Tage)
- **Schaltjahre** (Vielfache von 4, außer Jahrhunderten, die nicht durch 400 teilbar sind)
- **Zeitzone** und Sommerzeit

## Der klassische Zeitzonen-Bug

In JavaScript wird `new Date('2024-01-01')` als **UTC** geparst (bei ISO-Daten), aber `new Date(2024, 0, 1)` ist **Ortszeit**. Beides zu mischen - oder Daten mit Uhrzeit zu nutzen - kann einen ganzen Tag Fehler ergeben.

Für Kalenderdifferenzen normalisiert man korrekt auf UTC-Mitternacht (was SLIT.IO tut):

```js
const d = new Date(Date.UTC(jahr, monat - 1, tag));
Math.round((b - a) / 86_400_000); // Tage
```

## Kalendertage vs "Jahre, Monate und Tage"

- **Kalendertage**: die Gesamtzahl (z. B. 8.844).
- **Zerlegung**: "24 Jahre, 2 Monate und 14 Tage" - lesbarer.

Die Zerlegung braucht Sorgfalt: Monate "im Kalender" zu addieren hat mehrdeutige Fälle (31. Januar + 1 Monat = 29. oder 28. Februar?). Die genutzte Regel: ganze Monate vorrücken (auf den Monatsletzten begrenzt, wenn der Tag nicht existiert) und den Rest in Tagen zählen.

## Exaktes Alter

Für das Alter liefert dieselbe Zerlegung mit heute als Ende Jahre/Monate/Tage. Das Geburtsjahr allein reicht nicht - wer im Dezember geboren wurde, kann bis zum genauen Datum ein Jahr jünger sein.

## Anwendungsfälle

- Fristen von Verträgen und Garantien
- Tage bis zu einem Ereignis oder Zahlungstermin
- Exaktes Alter in Formularen und Prüfungen
- Projektzeit zwischen Daten
- Differenz zwischen Daten in einer Tabelle

## Schritt für Schritt

1. Öffne den [Datumsrechner](../../werkzeuge/datumsrechner/).
2. Wähle Start- und Enddatum.
3. Sieh die Summe in Tagen, in Wochen und die Zerlegung in Jahre/Monate/Tage.

Alles wird im Browser in UTC berechnet (kein Zeitzonenfehler).

## Häufige Fragen

### Ist die Reihenfolge der Daten wichtig?
Nein - das Ergebnis ist immer positiv.

### Wie zählt man Werktage?
Der Rechner zeigt die Werktage (Montag bis Freitag) zwischen den Daten. Feiertage werden nicht abgezogen - dafür den offiziellen Kalender nutzen.

### Werden Schaltjahre berücksichtigt?
Ja, das ist einer der Gründe, warum die Zählung einen 29. Februar enthält.

## Fazit

Datumsdifferenzen erfordern Sorgfalt bei Schaltjahren, Monatslängen und Zeitzonen. Nutze den [Datumsrechner](../../werkzeuge/datumsrechner/) für die richtige Zahl in Sekunden.