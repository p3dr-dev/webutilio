---
lang: de
title: "Base64: Was es ist, wann man es nutzt (und wann nicht)"
description: "Base64 ist keine Verschlüsselung. Was Base64-Kodierung wirklich ist, wofür sie dient (JSON, Data URLs, Anhänge, JWT), typische Fehler und wie man lokal kodiert/dekodiert."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["base64", "kodierung", "sicherheit", "entwickler"]
---

## Was ist Base64?

Base64 ist eine **Kodierung**, die Binärdaten mit nur 64 texttauglichen Zeichen darstellt: `A-Z`, `a-z`, `0-9`, `+` und `/` (mit `=` als Auffüllung). Sie existiert, um Bytes durch Systeme zu schleusen, die nur Text akzeptieren.

Der Inhalt ändert sich nicht: Dekodieren liefert exakt die Originalbytes. Es ist eine Formatumwandlung, wie eine Zahl in einer anderen Basis.

## Base64 ist KEINE Verschlüsselung

Das ist der häufigste Fehler: Base64 sieht kryptisch aus, aber jeder dekodiert es in Sekunden. Nutze Base64 nie, um ein Passwort, Token oder sensible Daten zu verbergen. Für Geheimhaltung braucht es echte Verschlüsselung (z. B. AES-256 im Datei-Verschlüssler).

## Wofür es wirklich dient

- **JSON und APIs**: Bytes (Bild, PDF, Zertifikat) in JSON-Text verpacken.
- **Data URLs**: `data:image/png;base64,...` eingebettet in HTML/CSS.
- **E-Mail (MIME)**: Anhänge reisen als Base64.
- **JWT**: Header und Payload sind Base64URL (Variante mit `-` und `_`, ohne Auffüllung).
- **Basic Auth**: `benutzer:passwort` kodiert - immer über HTTPS.
- **Inline-SVG und Zertifikate** (PEM): `-----BEGIN CERTIFICATE-----` ist Base64 von DER.

## Der Preis: ~33 % größer

Aus 3 Bytes werden 4 Zeichen, der Text ist also rund 33 % größer als die Binärdaten. Bei großen Dateien lieber die Binärdaten direkt (multipart) senden statt Base64 im JSON.

## Schritt für Schritt

1. Öffne das Werkzeug [Base64](../../werkzeuge/base64/).
2. Füge den Text ein oder lade die Datei.
3. Wähle Kodieren oder Dekodieren.
4. Kopiere das Ergebnis.

Alles läuft lokal: Deine Daten gehen an keinen Server.

## Häufige Fehler

- **Text dekodieren, der kein Base64 ist**: Nur 64 Zeichen sind gültig; alles andere erzeugt einen Fehler.
- **Varianten verwechseln**: Base64URL nutzt `-` und `_`; die Auffüllung `=` kann fehlen.
- **Umlaute und Akzente**: die Bytes als UTF-8 kodieren, nicht die Zeichenkette in einer alten Kodierung.
- **Umgebrochene Zeilen**: MIME bricht alle 76 Zeichen; vor dem Dekodieren entfernen.

## Fazit

Base64 dient dem **Transport**, nicht dem Schutz. Nutze das Werkzeug [Base64](../../werkzeuge/base64/) zum lokalen Kodieren und Dekodieren - und denke daran: Geht es um Sicherheit, löst Base64 das nicht.
