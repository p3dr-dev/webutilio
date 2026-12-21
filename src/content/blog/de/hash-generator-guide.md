---
lang: de
title: "Hash-Generator: SHA-256, MD5 und SHA-1 - Welchen Solltest Du Verwenden?"
description: "Verstehe, was ein Hash ist, wofür jeder Algorithmus (SHA-256, SHA-1, MD5) gut ist, wann sie noch nützlich sind und warum Passwörter niemals mit einem einfachen Hash gespeichert werden sollten."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["hash", "sha-256", "md5", "sicherheit", "entwickler"]
---

## Was ist ein Hash?

Eine Hash-Funktion verwandelt jede Eingabe (Text, Datei, Passwort) in eine Ausgabe fester Größe. SHA-256 erzeugt immer 64 hexadezimale Zeichen - ob die Eingabe 1 Byte oder 1 GB groß ist.

Drei Eigenschaften zählen:

- **Deterministisch**: dieselbe Eingabe ergibt immer denselben Hash.
- **Einweg**: Man kann einen Hash nicht "rückgängig" machen und die Eingabe wiederherstellen.
- **Sensibel**: Ein einzelnes geändertes Bit ändert das Ergebnis vollständig (Lawineneffekt).

## Wofür Hashing in der Praxis genutzt wird

- **Integritätsprüfung**: den Hash eines Downloads mit dem veröffentlichten vergleichen erkennt Korruption oder Manipulation.
- **Duplikaterkennung**: zwei Dateien mit demselben Hash sind (fast sicher) identisch.
- **Inhaltsidentität in Caches/CDNs**: ETags und Signaturen.
- **Daten signieren**: zusammen mit Schlüsseln (HMAC, digitale Signaturen, JWT).
- **Blockchain und git**: Commits werden durch Hashes identifiziert.

## Die Algorithmen im Vergleich

### MD5 (128 Bit)

Schnell und für Sicherheit astronomisch gebrochen: Kollisionen sind trivial zu erzeugen. Für beiläufige Prüfsummen (erkennen eines kaputten Downloads) noch okay, aber nie für Integrität gegenüber Angreifern oder für Passwörter.

### SHA-1 (160 Bit)

Ebenfalls für Kollisionen gebrochen (praktische Angriffe seit 2017). Git nutzt es noch aus historischer Kompatibilität. In neuen Systemen vermeiden.

### SHA-256 (256 Bit)

Der aktuelle Standard der SHA-2-Familie. Sicher für Integrität, Signaturen und Identifikation. Die Standardwahl.

### SHA-512

Ähnlich zu SHA-256 mit größerer Ausgabe; in bestimmten Kontexten nützlich, für den Alltag nicht praktisch "sicherer".

## Die Falle: Passwörter werden NICHT mit SHA-256 gespeichert

Schnelles Hashing ist super für Dateien und schrecklich für Passwörter: GPUs testen Milliarden SHA-256 pro Sekunde, und Hashes sind deterministisch - zwei Personen mit demselben Passwort teilen denselben Hash, und gängige wie "123456" sind öffentlich bekannt.

Für Passwörter nutze langsame, gesalzene Funktionen: **Argon2id**, **bcrypt** oder **scrypt**. Sie sind absichtlich teuer und pro Nutzer einzigartig.

## Schritt für Schritt

1. Öffne den [Hash-Generator](../../werkzeuge/hash-generator/).
2. Füge Text ein oder wähle eine Datei.
3. Wähle den Algorithmus (standardmäßig SHA-256).
4. Kopiere das Ergebnis.

Das Hashing ist lokal - keine Daten und keine Datei werden an einen Server gesendet.

## Wie man einen Download prüft

1. Lade die Datei und den offiziellen Hash herunter (meist in `SHA256SUMS`).
2. Berechne den Hash der heruntergeladenen Datei.
3. Vergleiche Zeichen für Zeichen. Anders? Der Download war korrupt oder manipuliert: erneut herunterladen.

## Fazit

Nutze SHA-256 für Integrität, MD5 nur für beiläufige Prüfsummen und niemals einen einfachen Hash für Passwörter. Der [Hash-Generator](../../werkzeuge/hash-generator/) erledigt alles lokal.
