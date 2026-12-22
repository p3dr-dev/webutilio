---
lang: de
title: "Zinseszins: Formel, Beispiel und Wie Man Ihn im Browser Simuliert"
description: "Verstehe die Zinseszinsformel (mit und ohne Einzahlungen), rechne Jahres- in Monatszins um, sieh ein Zahlenbeispiel und die häufigsten Fehler bei Investitionssimulationen."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["zinseszins", "investition", "finanzen", "mathematik"]
---

## Was ist Zinseszins?

Zinseszins sind Zinsen, die selbst Zinsen bringen. Statt immer auf den Anfangsbetrag zu rechnen, rechnet jede Periode auf den **akkumulierten Stand** - deshalb ist das Wachstum exponentiell, nicht linear.

Einstein (apokryph) nannte es "das achte Weltwunder". Die Mathematik ist aber einfach.

## Die Formel

Ohne Einzahlungen:

```
M = C × (1 + i)^n
```

- **M**: Endbetrag
- **C**: Anfangskapital
- **i**: Zins pro Periode (dezimal: 1 % = 0,01)
- **n**: Anzahl der Perioden

Mit fester monatlicher Einzahlung (am Monatsende):

```
M = C × (1 + i)^n + A × [((1 + i)^n - 1) / i]
```

Wobei **A** die Einzahlung ist.

## Zahlenbeispiel

1.000 € Start, 1 % pro Monat, 24 Monate:

- Ohne Einzahlung: M = 1000 × 1,01^24 ≈ **1.269,73 €**
- Mit 200 €/Monat: M ≈ 1.269,73 + 200 × [(1,01^24 − 1)/0,01] ≈ **6.678,05 €**
- Insgesamt eingezahlt: 1.000 + 24 × 200 = **5.800 €**
- Zinsertrag: **878,05 €**

Beachte: Die Zinsen wachsen gegen Ende schneller - der Schneeballeffekt.

## Jahres- vs Monatszins (der Klassiker)

Teile den Jahreszins niemals durch 12, um den Monatszins zu erhalten. Die korrekte Umrechnung:

```
i_monatlich = (1 + i_jährlich)^(1/12) - 1
```

Beispiel: 12 % pro Jahr → (1,12)^(1/12) − 1 ≈ **0,949 % pro Monat** (nicht 1 %).

Durch 12 zu teilen überschätzt das Ergebnis. Der [Zinseszinsrechner](../../werkzeuge/zinseszinsrechner/) nutzt einen Monatszins - rechne vorher um.

## Nominalzins ist nicht reale Rendite

Bei 5 % Inflation wird aus 12 % nominal etwa 6,7 % real:

```
real = (1 + nominal) / (1 + inflation) - 1
```

Ziehe außerdem Steuern und Gebühren ab, bevor du Investitionen vergleichst.

## Häufige Simulationsfehler

- **Zins in der falschen Einheit**: monatlich in einer Jahresformel (oder umgekehrt).
- **Einzahlung am Anfang vs Ende des Monats**: ändert das Ergebnis (am Anfang bringt einen Monat mehr).
- **Steuern und Gebühren ignorieren**.
- **Prozent mit Prozentpunkt verwechseln**: von 1 % auf 1,5 % sind +0,5 Punkte, nicht +0,5 %.
- **Feste Rendite annehmen**: Investitionen schwanken; eine Simulation ist ein Szenario, kein Versprechen.

## Schritt für Schritt

1. Öffne den [Zinseszinsrechner](../../werkzeuge/zinseszinsrechner/).
2. Gib Anfangskapital und monatliche Einzahlung ein.
3. Trage den Monatszins (%) und die Laufzeit in Monaten ein.
4. Vergleiche Endstand, eingezahltes Kapital und Zinsen in der Jahrestabelle.

Alles wird im Browser berechnet.

## Fazit

Zinseszins ist das stärkste Argument, früh anzufangen und das Geld in Ruhe zu lassen. Nutze den [Zinseszinsrechner](../../werkzeuge/zinseszinsrechner/), um Szenarien zu testen - und bedenke: Vergangene Renditen garantieren keine zukünftigen.