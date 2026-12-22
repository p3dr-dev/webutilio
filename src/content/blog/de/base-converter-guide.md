---
lang: de
title: "Binär, Dezimal und Hexadezimal: Wie Man Umrechnet (und Warum Entwickler Hex Nutzen)"
description: "Verstehe Zahlensysteme, wie man von Hand umrechnet, die Hex↔Binär-Beziehung (4 Bits pro Ziffer), warum Hexadezimal in Farben, Rechten und IPv6 auftaucht, und die häufigsten Fehler."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["binär", "hexadezimal", "zahlensystem", "entwickler", "konverter"]
---

## Basen: dieselbe Menge, anders geschrieben

Unser Dezimalsystem ist nur eine Konvention: zehn Symbole und jede Stelle mit Potenzen von 10 multipliziert. Jede ganze Zahl größer als 1 kann eine Basis sein:

```
255 (dezimal) = 11111111 (binär) = 377 (oktal) = ff (hexadezimal)
```

Der Computer arbeitet binär (ein Bit ist 0 oder 1). Oktal und Hexadezimal existieren, damit Menschen Binär kurz schreiben können.

## Die magische Beziehung Hex ↔ Binär

Jede Hexadezimalziffer ist genau **4 Bits**:

```
f    = 1111
a    = 1010
0xff = 1111 1111 = 255
```

Ebenso ist jede Oktalziffer 3 Bits. Deshalb ist Hex das natürliche Format für Bytes: **2 Ziffern = 1 Byte**.

## Wo Hexadezimal auftaucht

- **CSS-Farben**: `#8B5CF6` = drei Bytes (R, G, B)
- **Unix-Dateirechte**: `755`
- **IPv6-Adressen**: `2001:db8::1`
- **MAC-Adresse**: `00:1A:2B:3C:4D:5E`
- **Speicherauszüge und Debugging**
- **Hash-Identifikatoren**: SHA-256 als 64 Hex-Ziffern

## Von Hand umrechnen

**Dezimal → Binär**: durch 2 teilen, Reste von unten nach oben notieren.

```
13 / 2 = 6 Rest 1
 6 / 2 = 3 Rest 0
 3 / 2 = 1 Rest 1
 1 / 2 = 0 Rest 1
13 = 1101
```

**Binär → Hex**: von rechts in 4-Bit-Gruppen teilen.

```
1101 0110 = d6
```

## Häufige Fehler

- **Präfix mit Zahl verwechseln**: `0x` (Hex), `0b` (Binär), `0o` (Oktal) sind Sprachkonventionen. `010` war in altem JavaScript oktal; heute ist es 10.
- **Führende Null**: `0010` ist nicht "zehn in Binär" - es ist 2.
- **Bit x Byte**: 8 Bits = 1 Byte. "20 Mbps" Internet sind 20 Megabit pro Sekunde ≈ 2,5 MB/s.
- **Negative Zahlen**: Zweierkomplement ist nicht "nur ein Vorzeichen".
- **Präzisionsüberlauf**: Zahlen über 2^53 verlieren in JavaScript (`Number`) an Präzision; nutze BigInt.

## Schritt für Schritt

1. Öffne den [Basis-Konverter](../../werkzeuge/basis-konverter/).
2. Füge die Zahl ein.
3. Wähle die Eingabebasis.
4. Sieh Binär, Oktal, Dezimal und Hexadezimal auf einmal.

Alles läuft im Browser, mit BigInt (ohne 32/64-Bit-Grenze).

## Häufige Fragen

### Welche Basis nutzt der Computer?
Intern Binär; Hex und Oktal sind lesbare Abkürzungen.

### Ist Hex case-sensitiv?
Nein: `ff` und `FF` sind derselbe Wert.

### Wie rechne ich eine riesige Zahl um?
Nutze den Konverter (BigInt) - normale Taschenrechner verlieren über 2^53 an Präzision.

## Fazit

Basen zu verstehen heißt zu verstehen, wie der Computer Daten darstellt. Nutze den [Basis-Konverter](../../werkzeuge/basis-konverter/) zum sofortigen Prüfen - und denke daran: Hex ist keine "andere Mathematik", sondern kompakt geschriebenes Binär.