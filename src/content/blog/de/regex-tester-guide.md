---
lang: de
title: "Regex-Tester: Reguläre Ausdrücke Testen, Ohne Etwas zu Brechen"
description: "Lerne, Regex online sicher zu testen: Flags, Anker, Gierigkeit, Gruppen, Backtracking-Fallen (ReDoS) und eine Checkliste, bevor das Muster in den Code wandert."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["regex", "regulärer ausdruck", "entwickler", "sicherheit"]
---

## Was ist Regex?

Ein regulärer Ausdruck ist eine Mini-Sprache, um Muster in Text zu beschreiben: E-Mail validieren, Zahlen aus Logs extrahieren, Dateien umbenennen, Code-Schnipsel finden. Fast jede Sprache unterstützt sie nativ.

Der Haken: Regex ist leicht zu schreiben und schwer zu lesen. Ein Tester zeigt das Muster an echten Fällen funktionierend (oder brechend), bevor es in Produktion geht.

## Konzepte, die in jedem Test auftauchen

- **Flags**: `i` (Groß-/Kleinschreibung ignorieren), `g` (alle Treffer), `m` (mehrzeilig), `s` (Punkt matcht Zeilenumbruch), `u` (unicode).
- **Anker**: `^` Anfang, `$` Ende. Ohne sie matcht das Muster mitten im Text.
- **Klassen**: `[a-z]`, `\d`, `\w`, `\s`.
- **Quantifizierer**: `*` (0+), `+` (1+), `?` (0 oder 1), `{2,5}`.
- **Gierig vs faul**: `.*` nimmt so viel wie möglich; `.*?` so wenig wie möglich.
- **Gruppen**: `(...)` fängt, `(?:...)` gruppiert ohne zu fangen.

## Schritt für Schritt

1. Öffne den [Regex-Tester](../../werkzeuge/regex-tester/).
2. Tippe das Muster und den Testtext.
3. Schalte Flags um und sieh Treffer und gefangene Gruppen.

Alles läuft im Browser - praktisch, wenn der getestete Text echte Daten enthält, die du nicht an einen Server senden würdest.

## Häufige Fehler

### Falsches Escaping

Im Code ist Regex oft ein String: `"\\d+"` statt `\d+`. Das wird zu `\\d+` und das Muster funktioniert nicht mehr. Teste das endgültige Muster, nicht das Zwischenergebnis.

### Anker vergessen

`\d{3}` matcht "abc123def". Willst du genau drei Ziffern, nutze `^\d{3}$`.

### Punkt matcht keine Zeilenumbrüche

Ohne das Flag `s` stoppt `.` bei `\n`. In mehrzeiligen Texten ändert das das Ergebnis.

### Gierigkeit

`<.*>` auf `<b>a</b>` matcht den ganzen String. Nutze `<.*?>` oder eine negierte Klasse `<[^>]+>`.

## Sicherheit: Vorsicht vor ReDoS

Manche Muster haben exponentielles Backtracking. `(a+)+$` auf einer langen Folge von `a` kann den Prozess einfrieren - ein Angriff namens ReDoS. Auf einem Server wird daraus Denial of Service.

Tipps:
- Verschachtelte Gruppen mit Quantifizierern vermeiden.
- Explizite Klassen statt `.*` bevorzugen.
- Eingabegröße begrenzen, bevor Regex läuft.
- In kritischen Systemen Engines ohne Backtracking nutzen (RE2, Rust regex).

## E-Mail mit Regex validieren?

Ein einfaches Regex deckt die meisten Fälle (`^[^@\s]+@[^@\s]+\.[^@\s]+$`), aber der E-Mail-RFC ist absurd komplex. Prüfe die Grundform und bestätige per gesendeter E-Mail - versuch nicht, das Unmögliche mit Regex zu beweisen.

## Checkliste vor dem Ausliefern

1. Gültige, ungültige und Grenzfälle testen (leerer String, Unicode, sehr lang).
2. Flags in der echten Umgebung prüfen (JavaScript, Python, Go und PHP unterscheiden sich).
3. Anker nutzen.
4. An die schlimmste Eingabe denken (ReDoS).
5. Einen automatisierten Testfall im Code hinterlassen.

## Fazit

Teste, bevor du vertraust. Der [Regex-Tester](../../werkzeuge/regex-tester/) zeigt Treffer, Gruppen und Flags lokal - und die Checkliste oben vermeidet Bugs, die erst in Produktion auftauchen.