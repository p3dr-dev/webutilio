---
lang: de
title: "Pix-QR-Code: Einen Gültigen BR Code Erzeugen (Mit und Ohne Betrag)"
description: "Was ein Pix-QR-Code trägt, der Unterschied zwischen statischem und Zahlungscode, wie man den korrekten BR Code mit CRC16 im Browser erzeugt und die Fehler, die Bank-Apps ablehnen lassen."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["pix", "qr code", "zahlung", "brasilien", "entwickler"]
---

## Was ist ein Pix-QR-Code?

Der Pix-QR-Code ist die visuelle Form des **BR Code**: ein EMV-Text-Payload mit dem Pix-Schlüssel des Empfängers, Name, Stadt und optional dem Betrag. Die Bank-App liest den Text und baut die Überweisung oder Zahlung.

Anders gesagt: Der QR "speichert kein Geld" und greift nicht auf dein Konto zu. Er trägt nur Informationen, die die App des Zahlers zum Ausfüllen einer Pix-Überweisung nutzt. Jeder mit dem Schlüssel kann einen QR für diesen Schlüssel erzeugen - deshalb zeigt der Bestätigungsbildschirm der Bank immer den Empfänger vor dem Bezahlen.

## Statisch vs mit Betrag

- **Ohne Betrag (statisch)**: der Zahler tippt ein, wie viel er senden will. Gut für Spenden, Trinkgeld und allgemeines Empfangen.
- **Mit Betrag**: der Betrag steckt im Payload (Feld 54). Gut für feste Preise, Produkte oder Zahlungslinks.

Im BR Code ändert sich der Initiation-Indikator: wiederverwendbar ohne Betrag, einmalig mit Betrag.

## Was im Payload steckt

```
00 02 01               Formatversion
01 02 11|12            Initiation (11 = wiederverwendbar, 12 = einmalig)
26 xx                  00 br.gov.bc.pix + 01 <Schlüssel>
52 04 0000             Händlerkategorie
53 03 986              Währung: Real
54 xx <Betrag>         Betrag (optional)
58 02 BR               Land
59 xx <Name>           Empfänger (bis 25)
60 xx <Stadt>          Stadt (bis 15)
62 xx 05 xx <txid>     Kennung
63 04 <CRC16>          Prüfsumme
```

Jedes Feld ist **ID + Länge (2 Ziffern) + Inhalt**. Das letzte ist der **CRC16/CCITT-FALSE**, berechnet über den gesamten vorherigen Payload - ist er falsch, lehnt die Bank ab.

## Warum ein normaler QR mit dem Schlüssel als Text nicht funktioniert

Ein generischer QR-Generator kodiert etwas wie "mein-schluessel@pix.com". Die Bank-App erkennt das nicht als BR Code: EMV-Struktur und CRC fehlen. Zum Zahlungscode braucht es den vollständigen Payload.

## Schritt für Schritt

1. Öffne den [QR-Code-Generator](../../werkzeuge/qr-generator/).
2. Wähle den Tab **Pix (Brasilien)**.
3. Gib Pix-Schlüssel, Empfängername, Stadt und optional Betrag und txid ein.
4. Lade das PNG herunter und **teste es in deiner Bank-App, bevor du es druckst oder teilst**.

## Tipps und Sicherheit

- **Schlüssel**: CPF/CNPJ, E-Mail, Telefon oder Zufallsschlüssel.
- **Name/Stadt**: ohne Akzente, wie der Standard erwartet (das Werkzeug bereinigt).
- **Immer testen**: QR mit der Bank-App scannen und den Empfänger prüfen.
- **Nutze nie den QR eines Dritten für eigene Zahlungen** - das Geld geht an den im Payload.
- **Druck**: hoher Kontrast und mindestens ~2×2 cm.
- **Steuern**: Pix auf einem Privatkonto ersetzt keine Rechnungsstellung für Verkäufe.

## Häufige Fehler

- Einen Text-QR mit dem Pix-Schlüssel erzeugen (kein Zahlungscode).
- Ungültiger CRC, weil der Payload von Hand gebaut wurde.
- Betrag mit Komma statt Punkt (27.90).
- Name oder Stadt zu lang (werden abgeschnitten und ändern den Payload).
- Einen QR mit festem Betrag teilen, ohne den Betrag zu nennen - der Zahler sieht ihn erst im Bankbildschirm.

## Häufige Fragen

### Läuft der Pix-QR-Code ab?
Der statische nicht. Dynamische Zahlungen (von einem PSP erzeugt) können ablaufen.

### Kann ich von jeder Bank empfangen?
Ja, der Pix-Schlüssel funktioniert zwischen Banken. Die App des Zahlers löst die Institution auf.

### Zeigt der QR meinen Kontostand oder persönliche Daten?
Nein. Nur Schlüssel, Name, Stadt, Betrag und txid.

### Brauche ich ein Terminal oder Gebühren?
Für statische QR nicht. Gebühren hängen davon ab, wer die Zahlung verarbeitet.

## Fazit

Der Pix-QR ist ein wohlstrukturierter EMV-Text - und ein einziges falsches Zeichen (der CRC) macht alles ungültig. Nutze den [QR-Code-Generator](../../werkzeuge/qr-generator/) im Pix-Tab, teste ihn in der Bank und teile ihn erst danach.