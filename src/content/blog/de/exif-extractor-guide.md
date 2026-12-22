---
lang: de
title: "EXIF: Was Dein Foto Verrät (GPS, Kamera, Datum) und Wie Man Es Vor dem Teilen Entfernt"
description: "Jedes Handyfoto trägt Metadaten: GPS-Standort, Gerätemodell, Datum und mehr. Sieh, wie man EXIF lokal prüft und warum man es vor dem Veröffentlichen entfernen sollte."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["exif", "privatsphäre", "bild", "fotografie"]
---

## Was ist EXIF?

EXIF (Exchangeable Image File Format) ist der Metadatenblock, den Kameras und Handys in JPG-, HEIC- und TIFF-Dateien schreiben. Er beschreibt die Aufnahme: Gerätemodell, Objektiv, ISO, Blende, Verschlusszeit, Datum/Uhrzeit und - am sensibelsten - **GPS-Koordinaten**, wenn der Standort aktiv ist.

Es ist derselbe Mechanismus, der Fotos aufrecht erscheinen lässt (Orientation-Tag), obwohl die Pixel seitlich gespeichert wurden.

## Warum das für die Privatsphäre zählt

Ein zu Hause aufgenommenes Foto, per WhatsApp, E-Mail oder auf einer Website geteilt, kann tragen:

- **Exakten Standort** (Breite/Länge) - oft genug, um dein Zuhause abzuleiten
- **Datum und Uhrzeit** der Aufnahme
- **Handy-/Kameramodell** und sogar Seriennummer
- **Software** und Bearbeitungshistorie

Es gab öffentliche Fälle, in denen Menschen beim Online-Verkauf mit dem Originalfoto ihre Adresse preisgaben. Das Risiko ist real und still: Das Bild wirkt harmlos.

## Schritt für Schritt zum Prüfen

1. Öffne den [EXIF-Extraktor](../../werkzeuge/exif-extraktor/).
2. Wähle das Foto.
3. Lies die Felder: Gerät, Datum, GPS, Orientierung, Kameraeinstellungen.

Das Lesen passiert im Browser - kein Foto wird an einen Server gesendet, was gerade wegen der sensiblen Daten wichtig ist.

## Wie man die Metadaten entfernt

- **Direkt im Werkzeug**: Nach dem Prüfen auf **Ohne Metadaten herunterladen** klicken - es kodiert das Bild neu und erzeugt eine Kopie ohne EXIF/GPS (PNG bleibt PNG; andere Formate werden hochwertiges JPG).
- **Vor dem Teilen**: das Bild in einem Editor exportieren/neu schreiben (GIMP, Photoshop, Paint.NET, Handy-Apps). Neukodieren entfernt EXIF meist.
- **Soziale Netzwerke**: manche entfernen es, manche nicht - verlass dich nie darauf.
- **Marktplätze und E-Mail**: behandle das Foto, als wären die EXIF-Daten öffentlich.
- **Orientierung behalten**: dreht sich das Foto nach dem Entfernen, wende die Drehung im Editor vor dem Export an.

## Wann EXIF nützlich ist

- Fotografen prüfen Blende, ISO und Objektiv, um aus eigenen Bildern zu lernen.
- Forensik und Journalismus prüfen Datum, Kamera und Echtheit.
- Archiv-Organisation nach Datum und Ort.
- Debugging von Fotos, die gedreht erscheinen.

Das Problem war nie, dass EXIF existiert; sondern dass es ungemerkt mit der Datei reist.

## Häufige Fehler

- Das Original mit GPS posten und annehmen, "das soziale Netzwerk löscht es".
- Nur GPS entfernen und Datum/Modell vergessen.
- Screenshots: meist kein Kamera-EXIF, aber mögliche System-Metadaten.
- HEIC: manche Editoren entfernen es nicht; zu JPG konvertieren und neu exportieren.

## Fazit

Prüfe vor dem Veröffentlichen. Nutze den [EXIF-Extraktor](../../werkzeuge/exif-extraktor/), um genau zu sehen, was ein Foto verrät - und entferne die Metadaten vor dem Teilen in einem Editor.