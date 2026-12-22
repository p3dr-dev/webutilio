---
lang: de
title: "Markdown: Syntaxleitfaden und Wie Man Es Online Vorschaut"
description: "Lerne Markdown von den Grundlagen bis GitHub Flavored: Überschriften, Listen, Links, Tabellen, Code und die Fehler, die die Formatierung brechen. Inklusive Vorschau im Browser."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["markdown", "syntax", "dokumentation", "entwickler"]
---

## Was ist Markdown?

Markdown ist eine leichte Auszeichnungssprache, um Text lesbar **und** formatierbar zu schreiben. Du schreibst einfache Symbole und das Ergebnis wird HTML: Überschriften, Fett, Listen, Links, Code.

Es ist der De-facto-Standard in READMEs, Issues, Wikis, Notizen (Obsidian, Notion), API-Dokumentation (MkDocs, Docusaurus), Nachrichten (Slack, Discord) und Blogs, die aus `.md`-Dateien generiert werden.

## Grundlegende Syntax

### Überschriften

```
# Überschrift 1
## Überschrift 2
### Überschrift 3
```

Ein Leerzeichen nach dem `#` ist nötig. `#Überschrift` funktioniert nicht.

### Hervorhebung

```
**fett**
*kursiv*
~~durchgestrichen~~
```

### Listen

```
- Eintrag
- Eintrag
  - Untereintrag

1. erstens
2. zweitens
```

### Links und Bilder

```
[Linktext](https://beispiel.de)
![Alt des Bildes](pfad.png)
```

### Code

Backticks für Inline-Code: `const x = 1`. Für Blöcke drei Backticks:

```
const summe = (a, b) => a + b;
```

### Zitat

```
> zitierter Text
```

### Tabelle (GFM)

```
| Spalte | Wert |
|--------|------|
| A      | 1    |
| B      | 2    |
```

## Standard-Markdown vs GitHub Flavored (GFM)

Das ursprüngliche Markdown hatte keine Tabellen und kein Durchgestrichen. GFM (von GitHub, GitLab und vielen Editoren genutzt) ergänzt:

- Tabellen
- `~~durchgestrichen~~`
- Aufgabenlisten: `- [x] erledigt`
- URL-Autolinks
- Code mit Sprach-Hervorhebung

## Häufige Fehler

- **Kein Leerzeichen nach dem `#`**: die Überschrift wird nicht erkannt.
- **Fehlende Leerzeile vor einer Liste**: an Absätze geklebte Listen können zu Text werden.
- **Uneinheitliche Einrückung von Listen**: Untereinträge brauchen je nach Renderer 2 oder 4 Leerzeichen.
- **Fehlende Leerzeile zwischen Blöcken**: zwei Absätze werden einer.
- **Rohes HTML gemischt**: viele Renderer bereinigen und entfernen Tags.
- **Tabelle ohne Trennzeile** (`|---|---|`): sie bleibt Text.

## Vor dem Veröffentlichen vorschauen

1. Öffne die [Markdown-Vorschau](../../werkzeuge/markdown-vorschau/).
2. Füge das Markdown ein oder tippe es.
3. Sieh das gerenderte HTML nebeneinander.

Alles wird im Browser verarbeitet: README-Entwürfe, interne Notizen und Dokumentation verlassen deinen Computer nicht.

## Markdown im Alltag

- Projekt-READMEs
- Pull Requests und Issues
- Persönliche Notizen
- Technische Dokumentation
- Blogposts aus `.md`-Dateien

## Häufige Fragen

### Muss ich etwas installieren?
Nein. Online-Editoren und die SLIT.IO-Vorschau laufen im Browser.

### Akzeptiert Markdown HTML?
Viele Renderer akzeptieren teilweises HTML, aber aus Sicherheitsgründen blockieren Netzwerke und Firmen es oft.

### Was ist der Unterschied zwischen `.md` und `.mdx`?
`.mdx` erlaubt JSX-Komponenten innerhalb von Markdown.

## Fazit

Markdown ist einfach, aber einige Abstandsdetails ändern alles. Nutze die [Markdown-Vorschau](../../werkzeuge/markdown-vorschau/), um das Ergebnis vor dem Veröffentlichen zu prüfen.