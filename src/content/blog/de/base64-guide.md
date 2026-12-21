---
lang: de
title: "Base64: Was Es Ist, Wann Man Es Nutzt (und Wann Nicht)"
description: "Base64 ist keine Verschlüsselung. Verstehe, was Base64-Kodierung ist, wofür sie wirklich dient (JSON, Data URLs, Anhänge, JWT), häufige Fehler und wie man lokal kodiert/dekodiert."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["base64", "kodierung", "sicherheit", "entwickler"]
---

## Was ist Base64?

Base64 ist eine **Kodierung**, die Binärdaten mit nur 64 text-sicheren Zeichen darstellt: `A-Z`, `a-z`, `0-9`, `+` und `/` (mit `=`-Padding). Sie existiert, um Bytes durch Systeme zu transportieren, die nur Text akzeptieren.

Der Inhalt ändert sich nicht: Dekodieren liefert exakt die ursprünglichen Bytes. Es ist eine Formatkonvertierung, als würde man eine Zahl in einer anderen Basis schreiben.

## Base64 ist KEINE Verschlüsselung

Das ist der häufigste Fehler: Base64 sieht verschlüsselt aus, aber jeder dekodiert es in Sekunden. Nutze Base64 niemals, um ein Passwort, Token oder sensible Daten zu verstecken. Wenn du Geheimhaltung brauchst, nutze echte Verschlüsselung (AES-256, z. B. im Datei-Verschlüsseler).

## Wofür es wirklich dient

- **JSON und APIs**: Bytes (Bild, PDF, Zertifikat) in JSON-Text übertragen.
- **Data URLs**: `data:image/png;base64,...` eingebettet in HTML/CSS.
- **E-Mail (MIME)**: Anhänge reisen als Base64.
- **JWT**: Header und Payload sind Base64URL (Variante mit `-` und `_`, ohne Padding).
- **Basic Auth**: `benutzer:passwort` kodiert - immer hinter HTTPS.
- **Inline-SVG und Zertifikate** (PEM): der Block `-----BEGIN CERTIFICATE-----` ist Base64 von DER.

## Die Kosten: ~33 % größer

Aus je 3 Bytes werden 4 Zeichen, der Text ist also etwa 33 % größer als das Binärformat. Bei großen Dateien lieber die Binärdatei direkt senden (multipart) statt Base64 in JSON.

## Schritt für Schritt

1. Öffne das [Base64-Werkzeug](../../werkzeuge/base64/).
2. Füge Text ein oder lade eine Datei.
3. Wähle Kodieren oder Dekodieren.
4. Kopiere das Ergebnis.

Alles läuft lokal: Deine Daten werden an keinen Server gesendet.

## Häufige Fehler

- **Text dekodieren, der kein Base64 ist**: nur 64 Zeichen sind gültig; alles andere erzeugt Fehler.
- **Varianten mischen**: Base64URL nutzt `-` und `_`; `=`-Padding kann fehlen.
- **Akzentuierte Zeichen**: kodiere die UTF-8-Bytes, nicht einen String in einem alten Encoding.
- **Umgebrochene Zeilen**: MIME bricht alle 76 Zeichen um; entferne Zeilenumbrüche vor dem Dekodieren.

## Fazit

Base64 dient dem **Transport**, nicht dem Schutz. Nutze das [Base64-Werkzeug](../../werkzeuge/base64/), um lokal zu kodieren und zu dekodieren - und denke daran: Wenn das Ziel Sicherheit ist, löst Base64 das nicht.
