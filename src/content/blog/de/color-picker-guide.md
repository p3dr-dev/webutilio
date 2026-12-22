---
lang: de
title: "HEX-, RGB- und HSL-Farben: Wie Man Umrechnet und Paletten Wählt"
description: "Verstehe die Farbmodelle in CSS und Design, wie man HEX in RGB und HSL umrechnet, wann welches Format sinnvoll ist, barrierefreien Kontrast und Tipps für konsistente Paletten."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["farbe", "design", "css", "barrierefreiheit"]
---

## Warum gibt es mehrere Farbformate?

Eine Bildschirmfarbe ist eine Mischung aus rotem, grünem und blauem Licht (RGB). Formate sind nur verschiedene Schreibweisen derselben Mischung:

- **HEX** (`#8B5CF6`): kompakt, der Standard in CSS und Design-Tools.
- **RGB** (`rgb(139, 92, 246)`): direkt, praktisch bei der Arbeit mit Kanälen.
- **HSL** (`hsl(258, 90%, 66%)`): Farbton, Sättigung und Helligkeit - am intuitivsten zum Anpassen einer Farbe.
- **OKLCH** (`oklch(0.66 0.18 290)`): modern, wahrnehmungsgleichmäßig; zunehmend in modernen Design-Systemen genutzt.

## HEX vs RGB: Umrechnung

HEX ist RGB in hexadezimal, zwei Ziffern pro Kanal:

```
#8B5CF6  ->  R: 8B (139)  G: 5C (92)  B: F6 (246)
```

`#FFF` ist die Kurzform von `#FFFFFF` (jede Ziffer wird verdoppelt). Der optionale Zusatzkanal ist Alpha: `#8B5CF680` bedeutet 50 % Deckkraft.

## Wann HSL nutzen

HSL trennt, was das Auge versteht: `hsl(258, 90%, 66%)` ist "violett, sehr gesättigt, hell". Die Helligkeit anzupassen, um Hover-, Disabled- oder hellere Varianten derselben Farbe zu erzeugen, wird trivial:

- Basis: `hsl(258, 90%, 66%)`
- Hover: `hsl(258, 90%, 58%)` (dunkler)
- Sanfter Hintergrund: `hsl(258, 90%, 96%)`

Um Skalen aus einer Markenfarbe zu erzeugen, ist das der schnellste Weg.

## Kontrast und Barrierefreiheit

Eine schöne Farbe ist nicht automatisch lesbar. Die WCAG definiert Mindestkontraste zwischen Text und Hintergrund:

- **4,5:1** für normalen Text (AA)
- **3:1** für großen Text und UI-Komponenten
- **7:1** für AAA

Praxisbeispiel: weißer Text auf hellem Gelb fällt deutlich durch. Prüfe vor dem Veröffentlichen den Kontrast (viele Checker sind online) und denke an Farbenblindheit - nutze Farbe nie als einzigen Zustandsindikator (Fehler/Erfolg brauchen auch Symbol oder Text).

## Schritt für Schritt mit dem Farbwähler

1. Öffne die [Farbauswahl](../../werkzeuge/farbauswahl/).
2. Wähle eine Farbe visuell oder gib einen HEX/RGB/HSL-Wert ein.
3. Kopiere den Wert im Format, das dein CSS nutzt.

Die Verarbeitung ist lokal - nichts verlässt den Browser.

## Tipps für konsistente Paletten

- Wähle **1 Primärfarbe**, 1 dominante neutrale und 1 Akzentfarbe.
- Erzeuge Varianten in HSL (gleicher Farbton, andere Helligkeit).
- Prüfe den Kontrast, bevor du dich in die Kombination verliebst.
- Nutze Tokens (`--color-primary`, `--color-muted`) statt HEX über den Code zu verstreuen.
- Teste Hell- und Dunkelmodus - dieselbe Farbe wirkt auf dunklem Hintergrund anders.
- Vermeide mehr als 3 konkurrierende "laute" Farben.

## Häufige Fehler

- Reines Grau für Text auf farbigem Hintergrund (wirkt "schmutzig").
- Farbe nach Namen wählen ("blau") statt nach exaktem Wert.
- Hover-/Fokus-Zustände ignorieren.
- Geringe Deckkraft für Text verwenden (Kontrast sinkt).
- Die Palette nicht dokumentieren.

## Fazit

HEX, RGB und HSL beschreiben dieselbe Farbe - wähle das Format nach Aufgabe: HEX zum Schreiben, HSL zum Anpassen, RGB wenn du Kanäle brauchst. Nutze die [Farbauswahl](../../werkzeuge/farbauswahl/), um Werte im Browser umzurechnen und zu prüfen.