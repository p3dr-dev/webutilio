---
lang: de
title: "Arbeitsstunden (und Stundenlohn) Fehlerfrei Berechnen"
description: "Lerne, Stunden und Minuten zu addieren, Pausen abzuziehen, Nachtschichten zu behandeln und 8h30 in 8,5 Dezimalstunden umzurechnen, um den Lohn zu berechnen."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["arbeitsstunden", "stundenzettel", "freelancer", "rechner"]
---

## Die Basis: Stunden sind nicht dezimal

Der häufigste Fehler ist, 8h30 + 8h45 zu addieren und "16h75" zu sagen. Es gibt keine 75 Minuten: 60 Minuten werden 1 Stunde.

```
8h30 + 8h45 = 17h15
```

Dasselbe gilt für den Lohn: 8h30 ist **nicht** 8,30 Stunden - sondern **8,5** (8 + 30/60). Für die Bezahlung immer umrechnen.

## Manuell Schritt für Schritt

1. Beginn und Ende in Minuten seit 00:00 umrechnen.
2. Subtrahieren (ist das Ende früher als der Beginn, 24h addieren - Nachtschicht).
3. Die Pause in Minuten abziehen.
4. In Dezimalstunden umrechnen: Minuten ÷ 60.
5. Mit dem Stundenlohn multiplizieren.

Beispiel: 09:00 → 18:00, 60 Min Pause:

```
18:00 - 09:00 = 540 Min
540 - 60 = 480 Min
480 / 60 = 8 Stunden
8 h × 20 € = 160 €
```

## Automatisieren

1. Öffne den [Arbeitsstunden-Rechner](../../werkzeuge/arbeitsstunden-rechner/).
2. Gib Beginn und Ende ein (HH:MM).
3. Trage die Pause in Minuten ein.
4. Sieh Gesamtzeit, Dezimalstunden und Lohn.

Alles läuft im Browser - Zeiten und Gehalt gehen an keinen Server.

## Nachtschicht

Wer 22:00 → 06:00 arbeitet, braucht die Regel "Ende < Beginn = Folgetag". Der Rechner macht das automatisch. Nachtzuschläge und verkürzte Stunden sind länderspezifische Arbeitsregeln - der Rechner zeigt die reale Zeit, nicht den Zuschlag.

## Vorsicht

- **Pause**: die echte nutzen, nicht die "geschätzte".
- **Überstunden**: separat berechnen und den Prozentsatz anwenden (50 %, 100 %).
- **Rundung**: Zeiterfassungssysteme runden oft auf 5 oder 10 Min - prüfe die Firmenregel.
- **Feiertage und Sonntage**: können eigene Multiplikatoren haben.
- **Freelancer**: jeden Tag dokumentieren; Dezimalstunden vermeiden Streit bei der Abrechnung.

## Häufige Fragen

### Wie wird aus 7h45 dezimal?
45/60 = 0,75 → **7,75 h**.
### Funktioniert eine Schicht über Mitternacht?
Ja, der Rechner addiert bei Bedarf 24h.
### Kann ich damit ein Monatsgehalt berechnen?
Addiere die Arbeitstage und multipliziere mit dem Stundenlohn; bei Festgehalt gilt die vertragliche Arbeitszeit.

## Fazit

Stunden zu addieren erfordert korrekte Minutenumrechnung und Pausenabzug. Nutze den [Arbeitsstunden-Rechner](../../werkzeuge/arbeitsstunden-rechner/), um Fehler im Stundenzettel zu vermeiden.