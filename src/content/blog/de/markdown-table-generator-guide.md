---
lang: de
title: "Markdown-Tabelle: Erstellen (und CSV Konvertieren), Ohne das Layout zu Brechen"
description: "Verstehe die Tabellensyntax von GitHub Flavored Markdown, die Ausrichtung pro Spalte, die Fehler, die eine Tabelle brechen, und wie man CSV/TSV in Sekunden in eine Tabelle verwandelt."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["markdown", "tabelle", "csv", "dokumentation", "entwickler"]
---

## Markdown-Tabellen: die Grundlagen

Original-Markdown hatte keine Tabellen - sie kamen mit **GitHub Flavored Markdown (GFM)** und funktionieren heute in READMEs, Issues, Wikis, Notion, Obsidian und den meisten Editoren.

```md
| Name | Alter |
| --- | --- |
| Ana | 30 |
| Bruno | 25 |
```

Wesentliche Regeln:

- Die **zweite Zeile** ist Pflicht und definiert die Spalten (`---`).
- Pipes begrenzen Zellen; die erste Zeile ist der Kopf.
- Du musst die Pipes nicht visuell ausrichten - das hilft nur beim Lesen des Quelltexts.

## Ausrichtung pro Spalte

```md
| Links | Mitte | Rechts |
| :-- | :-: | --: |
| a | b | c |
```

Doppelpunkt am Anfang richtet links aus, am Ende rechts, an beiden Seiten zentriert.

## Die Fehler, die eine Tabelle brechen

### Pipe im Text

Eine Zelle mit `|` erzeugt eine falsche Spalte. Mit Backslash escapen: `a\|b`.

### Uneinheitliche Spaltenzahl

Zeilen mit mehr oder weniger Zellen als der Kopf brechen in vielen Editoren. Mit leeren Werten auffüllen.

### Fehlende Trennzeile

Hat die zweite Zeile kein `---`, erkennt Markdown keine Tabelle.

### Leerzeile in der Mitte

Sie beendet die Tabelle - der Rest wird Absatz.

### Zeilenumbruch in der Zelle

Gibt es nicht: in Leerzeichen umwandeln oder `<br>` (HTML) nutzen.

## CSV in eine Tabelle verwandeln

1. Öffne den [Markdown-Tabellen-Generator](../../werkzeuge/markdown-tabellen-generator/).
2. Füge das CSV ein (oder TSV oder Text mit `;`).
3. Wähle Trennzeichen und Ausrichtung.
4. Kopiere die erzeugte Tabelle.

Das Werkzeug normalisiert unterschiedliche Spaltenzahlen, escapt Pipes und akzeptiert Umlaute - alles im Browser.

## Wann KEINE Markdown-Tabelle

- Inhalt mit vielen Spalten: auf dem Handy unlesbar.
- Lange Zellen mit Listen oder Code.
- Daten, die Sortierung/Filter brauchen: HTML oder Tabelle nutzen.

## Manuell Schritt für Schritt

1. CSV in einen Editor einfügen.
2. Trennzeichen durch ` | ` ersetzen.
3. Jede Zeile mit `|` am Anfang und Ende umschließen.
4. `| --- | --- |` nach dem Kopf einfügen.

Funktioniert für kleine Tabellen - bei großen vermeidet das Werkzeug Escape-Fehler.

## Häufige Fragen

### Funktioniert es auf GitHub und GitLab?
Ja, beide unterstützen GFM.

### Darf ich HTML in der Zelle nutzen?
Ja: `<br>`, `<b>`, `<code>` funktionieren in vielen Renderern.

### Braucht die Tabelle Leerzeichen um die Pipes?
Nicht zwingend, aber es verbessert die Lesbarkeit des Codes deutlich.

## Fazit

Markdown-Tabellen sind super für kurze, ausgerichtete Daten - solange Pipes escapt und Spalten konsistent sind. Nutze den [Markdown-Tabellen-Generator](../../werkzeuge/markdown-tabellen-generator/), um CSV schmerzlos zu konvertieren.