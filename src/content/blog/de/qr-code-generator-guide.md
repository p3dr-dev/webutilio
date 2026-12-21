---
lang: de
title: "Kostenloser QR-Code-Generator: Erstellen, Testen und Nutzen (Leitfaden 2026)"
description: "Erstelle QR-Codes für Links, Wi-Fi, Kontaktkarten und Text direkt im Browser. Verstehe Größe, Fehlerkorrektur und wie du vor dem Drucken testest."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["qr code", "qr generator", "marketing", "browser", "wifi"]
---

## Was trägt ein QR-Code?

Ein QR-Code ist nur eine visuelle Art, Text zu speichern. Der Leser dekodiert die Pixel und gibt genau das zurück, was kodiert wurde: eine URL, eine Telefonnummer, einen Text, eine Wi-Fi-Konfiguration. Es gibt keinen "magischen QR-Code" - das Ziel ist immer der eingebettete Inhalt.

Einen QR-Code zu erzeugen ist also trivial; entscheidend ist **was du hineinlegst**.

## Schritt für Schritt

1. Öffne den [QR-Code-Generator](../../werkzeuge/qr-generator/).
2. Füge den Text oder die URL ein.
3. Passe Größe und Fehlerkorrektur an, falls nötig.
4. Lade das Bild (PNG/SVG) herunter und teste es mit dem Handy, bevor du druckst.

Alles wird im Browser erzeugt: Der Link berührt nie einen Server.

## Was in welchen QR-Code gehört

- **Links:** die endgültige URL mit `https://`; kürze sie, wenn sie sehr lang ist. Mehr Text = dichterer (und schwerer lesbarer) Code.
- **Pix (Brasilien):** der Pix-QR ist ein spezieller EMV-Payload mit CRC16-Prüfsumme - der SLIT.IO-Generator baut den korrekten BR Code im Pix-Tab.
- **Wi-Fi:** das Format ist `WIFI:T:WPA;S:Netzwerkname;P:Passwort;;` - praktisch für Gäste. Der Generator erzeugt diesen Payload für dich (Wi-Fi-Tab).
- **Visitenkarte:** `BEGIN:VCARD ... END:VCARD` mit Name, Telefon und E-Mail.
- **Text:** ideal für kurze Notizen und Folien.

## Größe und Fehlerkorrektur

QR-Codes haben eingebaute Redundanz (Stufen L, M, Q, H). Je höher die Korrektur, desto lesbarer bleibt der Code bei Schmutz, Kratzern oder schlechtem Druck - auf Kosten der Dichte.

Faustregeln:
- **Bildschirm/digitale Karte:** Stufe M reicht.
- **Gedrucktes Papier, Aufkleber, Produkte:** Q oder H verwenden.
- **Mindestgröße:** etwa 2×2 cm zum Scannen aus ~30 cm; für Plakate entsprechend größer.

**Kontrast ist entscheidend:** Dunkler Hintergrund auf hell funktioniert nicht. Immer dunkel auf hell, mit weißem Rand um den Code.

## Vor dem Teilen testen

Scanne den Code mit zwei verschiedenen Handys und prüfe das Ziel. Ein QR-Code, der auf einen kaputten Link zeigt, ist schlimmer als keiner.

## Fazit

QR-Codes zu erstellen ist kostenlos und lokal. Nutze den [QR-Code-Generator](../../werkzeuge/qr-generator/), teste vor dem Drucken und denke daran: Der eingebettete Inhalt bestimmt das Ergebnis.
