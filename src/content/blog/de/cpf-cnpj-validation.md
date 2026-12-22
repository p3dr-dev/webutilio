---
lang: de
title: "CPF und CNPJ: Wie die Prüfziffern Funktionieren (und Wie Man Prüft)"
description: "Verstehe, was CPF/CNPJ sind, wie die Prüfziffern berechnet werden, warum man vor dem Speichern prüfen sollte und warum man echte Dokumente nie in wahllose Seiten einfügt."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["cpf", "cnpj", "validierung", "dokument", "privatsphäre"]
---

## Was sind CPF und CNPJ?

- **CPF**: das brasilianische Steuerregister für natürliche Personen, 11 Ziffern, identifiziert eine Person.
- **CNPJ**: das nationale Register juristischer Personen, 14 Ziffern, identifiziert Unternehmen.

Beide haben ein maskiertes Format (CPF: 000.000.000-00; CNPJ: 00.000.000/0000-00) und zwei **Prüfziffern**, die aus den vorherigen berechnet werden.

## Wie die Prüfziffer funktioniert

Der Algorithmus ist einfach und öffentlich:

1. Jede Ziffer mit einem Gewicht multiplizieren.
2. Die Ergebnisse summieren.
3. Den Rest der Division durch 11 berechnen.
4. Ist der Rest 0 oder 1, ist die Ziffer 0; sonst 11 − Rest.

Beim CPF laufen die Gewichte von 10 bis 2 für die erste Ziffer und von 11 bis 2 für die zweite. Beim CNPJ beginnen zwei Gewichtsreihen bei 5 und 6. Die zweite Ziffer wird nach der ersten berechnet.

## Warum vor dem Speichern prüfen?

- **Tippfehler vermeiden**: eine vertauschte Ziffer besteht jede Längenprüfung, aber nicht die Prüfziffer.
- **Bessere Formulare**: sofortige Rückmeldung statt Backend-Fehler.
- **Datenhygiene**: Tabellen und CRMs voller ungültiger Dokumente brechen Integrationen und Berichte.
- **Kein Existenzbeweis**: der Prüfer bestätigt das mathematische Format, nicht die Existenz des Dokuments - das weiß nur das Finanzamt. Dafür gibt es die offizielle Abfrage.

## Vorsicht mit Privatsphäre

CPF ist personenbezogen (LGPD). Füge es nur in vertrauenswürdige Seiten ein, die lokal verarbeiten - der [CPF/CNPJ-Prüfer](../../werkzeuge/cpf-cnpj-pruefer/) läuft im Browser, ohne etwas an einen Server zu senden.

Füge niemals echte Dokumente in wahllose "Abfrage"- oder "Generator"-Seiten ein.

## Formatieren und prüfen

1. Öffne den [CPF/CNPJ-Prüfer](../../werkzeuge/cpf-cnpj-pruefer/).
2. Gib die Nummer ein oder füge sie ein - die Maske wird beim Tippen angewandt.
3. Der Typ (CPF/CNPJ) wird an der Länge erkannt und das Ergebnis erscheint sofort.

## Häufige Fragen

### Ist 111.111.111-11 gültig?
Nein. Wiederholte Folgen bestehen die Mathematik, sind aber keine echten Dokumente - der Prüfer lehnt sie ab.

### Fragt die Prüfung das Finanzamt ab?
Nein. Sie prüft nur Format und Prüfziffern.

### Funktioniert es mit alphanumerischer CNPJ?
Ja. Das neue Format des Finanzamts (Buchstaben in den ersten 12 Positionen und 2 numerische Prüfziffern) wird akzeptiert - der Prüfer wandelt jedes Zeichen in seinen ASCII-Wert minus 48 um, wie der offizielle Standard.

### Kann ich eine gültige CPF für Tests erzeugen?
Nutze klar als Test markierte fiktive Daten; Dokumente zu erzeugen, um sich als jemand anderes auszugeben, kann Betrug sein.

## Fazit

CPF/CNPJ zu prüfen ist ein billiger Check, der schlechte Daten und Registrierungsfehler vermeidet. Nutze den [CPF/CNPJ-Prüfer](../../werkzeuge/cpf-cnpj-pruefer/) lokal - und behandle diese Nummern als personenbezogene Daten.