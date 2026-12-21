---
lang: de
title: "PDF zusammenfügen, Seiten extrahieren und Bild zu PDF – ohne Datei-Upload"
description: "PDFs zusammenfügen, Seitenbereiche extrahieren und Bilder in PDF umwandeln – direkt im Browser, ohne Upload. Und was tun, wenn das PDF passwortgeschützt ist."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["pdf", "dateien", "datenschutz", "werkzeug"]
---

## Warum PDFs lokal verarbeiten?

Ein PDF enthält oft einen Vertrag, eine Prüfung, eine Rechnung oder einen Lebenslauf – Dokumente, die man nicht an den Server einer fremden Seite schicken sollte. Die gute Nachricht: Moderne JavaScript-Bibliotheken (wie pdf-lib) erledigen die Arbeit im Browser selbst.

## Was du tun kannst

### 1. Mehrere PDFs zusammenfügen

Praktisch für Rechnungen, Kapitel, Anhänge oder Scans. Die Reihenfolge der Dateien in der Liste bestimmt die Seitenreihenfolge im fertigen PDF.

### 2. Seiten extrahieren

Nur ein Teil eines großen Dokuments nötig? Gib den Bereich ein, zum Beispiel:

- `5` – nur Seite 5
- `1-3` – Seiten 1 bis 3
- `2-3,5,8-10` – Bereiche und einzelne Seiten kombiniert

Das Original-PDF bleibt unverändert: Es wird eine neue Datei erzeugt.

### 3. Bilder zu PDF

Fotos und Scans (JPG/PNG) werden zu einem einzigen PDF, Seite für Seite. JPG und PNG behalten ihre Originalqualität; andere Formate werden vorher zu PNG konvertiert.

## Passwortgeschütztes PDF

Verlangt die Datei ein Passwort, kann das Werkzeug fehlschlagen oder ein beschädigtes Ergebnis erzeugen. Öffne das PDF in einem Reader, speichere eine ungeschützte Kopie („Als PDF drucken“ funktioniert auch) und versuche es erneut.

## Schritt für Schritt

1. Öffne die [PDF-Werkzeuge](../../werkzeuge/pdf-werkzeuge/).
2. Wähle den Modus: zusammenfügen, Seiten extrahieren oder Bilder zu PDF.
3. Füge die Dateien hinzu (oder zieh sie hinein).
4. Klicke auf Erzeugen und lade das Ergebnis herunter.

Alles passiert in deinem Tab: Keine Datei wird an einen Server gesendet.
