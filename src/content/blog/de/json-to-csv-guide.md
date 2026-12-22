---
lang: de
title: "JSON zu CSV: Wie Man Konvertiert (und Wann Welches Format Sinn Ergibt)"
description: "JSON in CSV umwandeln, ohne Daten zu verlieren: Arrays von Objekten, verschachtelte Felder, Anführungszeichen und Kommas, Akzente und was tun, wenn JSON nicht tabellarisch ist. Schritt für Schritt im Browser."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["json", "csv", "konverter", "entwickler", "daten"]
---

## Warum JSON zu CSV konvertieren?

JSON ist großartig für APIs und verschachtelte Strukturen. CSV ist großartig für Tabellen, Excel, Google Sheets, Datenbankimporte und schnelle Berichte. Zwischen beiden zu konvertieren ist eine häufige Aufgabe, wenn du JSON von einer API bekommst und es in einer Tabelle analysieren willst.

## Die Form zählt: "tabellarisches" JSON

CSV kann nur eine Tabelle (Zeilen und Spalten) darstellen. Das ideale JSON zur Konvertierung ist eine **Liste von Objekten mit denselben Schlüsseln**:

```json
[
  { "id": 1, "name": "Ana", "stadt": "São Paulo" },
  { "id": 2, "name": "Bruno", "stadt": "Recife" }
]
```

Wird zu:

```csv
id,name,stadt
1,Ana,São Paulo
2,Bruno,Recife
```

Ist das JSON ein einzelnes Objekt, packe es in eine Liste (`[{ ... }]`). Ist es tief verschachtelt, entscheide vor der Konvertierung, was mit Unterobjekten geschieht.

## Klassische Konvertierungsprobleme

### Verschachtelte Felder

```json
{ "id": 1, "adresse": { "stadt": "SP", "uf": "SP" } }
```

Optionen: Schlüssel abflachen (`adresse.stadt`), das Unterobjekt in eine Zelle serialisieren oder ignorieren. Das SLIT.IO-Werkzeug flacht Felder ab, damit nichts verloren geht.

### Kommas und Anführungszeichen in Werten

Enthält ein Wert ein Komma, einen Zeilenumbruch oder Anführungszeichen, muss CSV ihn in doppelte Anführungszeichen setzen und innere Anführungszeichen verdoppeln:

```csv
"...text, mit Komma..."
"...innere ""Anführungszeichen""..."
```

"Auf Sicht" zu konvertieren bricht die Datei. Nutze ein Werkzeug, das korrekt escapt.

### Akzente und Encoding

Speichere als UTF-8. Excel unter Windows braucht manchmal ein **BOM**, um Akzente zu erkennen - wenn Wörter seltsam aussehen, importiere über "Daten > Aus Text/CSV" und wähle UTF-8.

### Trennzeichen

Excel nutzt in manchen Sprachen `;` als Trennzeichen; Standard-CSV nutzt `,`. Viele Werkzeuge lassen das Trennzeichen wählen.

## Schritt für Schritt

1. Öffne den [Datei-Konverter](../../werkzeuge/datei-konverter/).
2. Lade die JSON-Datei (oder füge den Inhalt ein).
3. Wähle CSV als Ausgabe.
4. Lade sie herunter und öffne die Tabelle, das Encoding prüfend.

Alles geschieht im Browser: API-Daten, Kundentabellen und Berichte werden an keinen Server gesendet.

## Wann NICHT konvertieren

- Tief verschachtelte Struktur: CSV verliert die Hierarchie.
- Felder mit wechselnden Typen (Liste in Objekt): vorher abflachen.
- Daten, die zur API zurückgehen: JSON behalten.
- Riesige Dateien: lieber mit Code (Node/Python) als in der Tabelle verarbeiten.

## JSON x CSV in einem Satz

JSON bewahrt Struktur; CSV bewahrt Einfachheit. Konvertiere, wenn das Ziel eine Tabelle oder ein tabellarischer Import ist, und behalte JSON als Quelle der Wahrheit.

## Häufige Fragen

### Geht bei der Konvertierung etwas verloren?
Nur wenn das JSON Strukturen hat, die nicht in Spalten passen - deshalb werden verschachtelte Felder abgeflacht.

### Funktioniert es mit großem API-JSON?
Ja, begrenzt durch den Browserspeicher.

### Wird meine Datei hochgeladen?
Nein, die Konvertierung ist lokal.