---
lang: de
title: "Lorem Ipsum: Was Es Ist und Wie Man Fülltext Generiert"
description: "Woher lorem ipsum kommt, warum es statt lesbarem Text genutzt wird, wann es sinnvoll ist (und wann es stört) und wie man Absätze, Listen und HTML im Browser erzeugt."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["lorem ipsum", "placeholder", "design", "text"]
---

## Was ist lorem ipsum?

"Lorem ipsum dolor sit amet..." ist ein Text aus einem Werk von Cicero (De Finibus, 45 v. Chr.), über Jahrhunderte von der Druckindustrie durchmischt. Er wurde der Standard-Fülltext in Design, Druck und Entwicklung.

## Warum "sinnlosen" Text nutzen?

Das Ziel ist genau, nicht abzulenken. Wenn du ein Layout, eine Schrift oder Abstände beurteilst, lässt lesbarer Text das Gehirn lesen statt schauen. Lorem hat eine Buchstaben- und Wortverteilung ähnlich echtem Text (ohne eine Sprache zu sein), also verhält sich der visuelle Block wie echter Inhalt.

Nützlich für:

- Mockups und Layout-Prototypen
- Typografie, Abstände und Ausrichtung testen
- Komponenten vor dem finalen Inhalt füllen
- Grid und Responsivität demonstrieren

## Wann lorem stört

- **UI-Tests mit echtem Inhalt**: lange Titel, Zahlen, Emojis und Produktnamen brechen Layouts, die lorem nicht brach.
- **Automatisierte Tests**, die von Text abhängen.
- **Finaler Inhalt** - offensichtlich, aber es passiert.
- **Barrierefreiheit**: Screenreader lesen lorem vor. Markiere rein dekorative Blöcke mit `aria-hidden` oder nutze die Placeholder-Prop der Komponente.

Tipp: teste auch mit langen Wörtern (Deutsch, technische Namen) und kurzen Texten - Standard-Lorem ist zu großzügig.

## Varianten

- **Klassisch**: beginnt mit "Lorem ipsum dolor sit amet".
- **Zufällig**: mischt die Wörter bei jeder Generierung.
- **Nach Größe**: Absätze, Wörter, Sätze, Listen.
- **Mit Markdown/HTML**: fertig formatiert zum Einfügen.

## Schritt für Schritt

1. Öffne den [Lorem-Ipsum-Generator](../../werkzeuge/lorem-generator/).
2. Wähle die Anzahl der Absätze (oder Wörter).
3. Aktiviere die zufällige Variation, wenn du Wiederholung vermeiden willst.
4. Kopiere das Ergebnis.

Alles wird im Browser erzeugt.

## Alternative: realistischer Text

Für Produktionsprojekte erwäge realistischen Testinhalt (fiktive, aber plausible Daten: Namen, Preise, Daten). Viele Teams halten eine "Fixtures"-Datei mit echten Texten pro Bildschirmtyp. Lorem dient dem Erkunden des Visuellen; realistischer Inhalt dem Validieren des Produkts.

## Häufige Fragen

### Ist lorem urheberrechtlich geschützt?
Nein - es ist durchmischter gemeinfreier Text, frei nutzbar.

### Kann ich es in kommerziellen Projekten nutzen?
Ja.

### Zählt die Wortzahl?
Ja: wenn der echte Absatz 300 Wörter hat, teste mit 300, nicht 30.

## Fazit

Lorem ipsum ist ein Werkzeug für visuellen Fokus, kein Inhalt. Nutze den [Lorem-Ipsum-Generator](../../werkzeuge/lorem-generator/), um die Blöcke zu erzeugen, die du brauchst - und teste danach mit echtem Text.