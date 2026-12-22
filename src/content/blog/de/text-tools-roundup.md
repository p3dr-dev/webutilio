---
lang: de
title: "Kostenlose Text-Werkzeuge: Zähler, JSON, Base64, Diff und Mehr (Leitfaden)"
description: "Welches Werkzeug für welche Textaufgabe: Wörter zählen, JSON formatieren, Base64 kodieren, Texte vergleichen, Regex testen, JWT dekodieren und Groß-/Kleinschreibung umwandeln - alles im Browser."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["werkzeuge", "text", "entwickler", "privatsphäre", "json"]
---

## Warum so viele Text-Werkzeuge?

Text ist die häufigste Form sensibler Daten: Logs, Tokens, Verträge, E-Mails, Konfigurationen. Text-Werkzeuge sind klein, aber täglich im Einsatz - und genau deshalb zählt lokale Verarbeitung: In SLIT.IO verlässt nichts deinen Browser.

## Welches Werkzeug für welche Aufgabe

| Aufgabe | Werkzeug |
|---|---|
| CPF/CNPJ prüfen | [öffnen](../../werkzeuge/cpf-cnpj-pruefer/) |
| Wörter, Zeichen und Lesezeit zählen | [öffnen](../../werkzeuge/wort-zaehler/) |
| JSON formatieren/validieren | [öffnen](../../werkzeuge/json-formatter/) |
| Base64 kodieren/dekodieren | [öffnen](../../werkzeuge/base64/) |
| Zwei Versionen eines Textes vergleichen | [öffnen](../../werkzeuge/text-diff/) |
| Reguläre Ausdrücke testen | [öffnen](../../werkzeuge/regex-tester/) |
| Ein JWT prüfen | [öffnen](../../werkzeuge/jwt-decoder/) |
| Hash erzeugen (SHA-256, MD5...) | [öffnen](../../werkzeuge/hash-generator/) |
| Groß-/Kleinschreibung und camelCase konvertieren | [öffnen](../../werkzeuge/gross-klein-schreibung/) |
| Timestamp in Datum umwandeln | [öffnen](../../werkzeuge/timestamp-konverter/) |
| Fülltext erzeugen | [öffnen](../../werkzeuge/lorem-generator/) |
| Markdown vorschauen | [öffnen](../../werkzeuge/markdown-vorschau/) |
| URL kodieren | [öffnen](../../werkzeuge/url-kodierer/) |
| HTML-Entitäten | [öffnen](../../werkzeuge/html-entities/) |
| Farben (HEX/RGB/HSL) | [öffnen](../../werkzeuge/farbauswahl/) |

## Nützliche Abläufe

### Ein JWT debuggen

1. Dekodiere das Token im JWT Decoder.
2. Prüfe exp (abgelaufen?), iss und aud.
3. Denke daran: Dekodieren ist nicht Signatur prüfen.

### JSON einer API aufräumen

1. Formatiere im JSON-Formatierer.
2. Bleibt der Fehler, vergleiche mit der vorherigen Version im Text Diff.
3. Minifiziere vor dem Zurücksenden.

### Für ein Limit schreiben

1. Schreibe im Editor deiner Wahl.
2. Füge es in den Wort-Zähler ein.
3. Passe Titel (60), Meta-Description (155) und den Text an.

### Seltsamen Text untersuchen

Verdächtiges Base64? Dekodiere es. Kaputte Umlaute? Probiere HTML-Entitäten. Unsichtbare Zeichen? Vergleiche beide Texte im Diff.

## Privatsphäre zuerst

Zugriffstokens, Verträge und Kundendaten sollten nicht über Drittserver laufen. Da alle SLIT.IO-Werkzeuge in JavaScript/WebAssembly im Browser laufen, kannst du nach dem Öffnen sogar offline gehen (die Seite ist eine PWA).

## Tipp: als App installieren

Im Handy- oder Desktop-Browser "App installieren" / "Zum Startbildschirm hinzufügen" nutzen, um die Werkzeuge wie eine App ohne Store zu öffnen.

## Häufige Fragen

### Sind alle kostenlos?
Ja, ohne Anmeldung.

### Werden meine Texte gesendet?
Nein. Die Verarbeitung ist lokal im Browser.

### Funktioniert es offline?
Nach dem ersten Laden ja, für die meisten Werkzeuge.

## Fazit

Halte das Text-Kit bereit: Starte im [Werkzeug-Hub](../../werkzeuge/) und wähle nach Aufgabe. Weniger Tabs, weniger Upload, weniger Risiko.
