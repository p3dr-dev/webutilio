---
lang: de
title: "JWT Decoder: Was ein JSON Web Token Ist und Wie Man Ihn Sicher Prüft"
description: "Verstehe die Struktur header.payload.signature eines JWT, den Unterschied zwischen Dekodieren und Verifizieren, häufige Fehler (abgelaufenes Token, alg none) und wie man ohne Datenleck debuggt."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["jwt", "json web token", "authentifizierung", "sicherheit", "entwickler"]
---

## Was ist ein JWT?

Ein JSON Web Token (JWT) ist ein kompaktes Format, um signierte Informationen zwischen Parteien zu übertragen. Man findet sie fast überall: `Authorization: Bearer`-Header, Session-Cookies, Bestätigungslinks, OAuth-Integrationen.

Ein JWT hat drei durch Punkte getrennte Teile:

```
header.payload.signature
```

- **header** – Algorithmus und Typ: `{"alg":"HS256","typ":"JWT"}`
- **payload** – die Claims: `{"sub":"123","exp":1766352000,"role":"admin"}`
- **signature** – kryptografische Signatur über die ersten beiden Teile

Jeder Teil ist Base64URL, keine Verschlüsselung. **Wer das Token hat, kann den Payload lesen.** JWT bietet Integrität, nicht Geheimhaltung.

## Dekodieren vs Verifizieren

Das ist der wichtigste Unterschied:

- **Dekodieren**: Base64URL zurück in JSON wandeln. Das kann jeder.
- **Verifizieren**: prüfen, ob die Signatur mit dem richtigen Schlüssel gültig ist und ob die Claims (`exp`, `iss`, `aud`) im erwarteten Bereich liegen. Dafür braucht man den geheimen/öffentlichen Schlüssel - niemals im Client.

Ein Decoder zeigt Inhalte; er authentifiziert niemanden. Triff nie eine Autorisierungsentscheidung, nur weil der dekodierte Payload `"role":"admin"` sagt - ohne Signaturprüfung kann jeder den Payload ändern.

## Schritt für Schritt

1. Öffne den [JWT Decoder](../../werkzeuge/jwt-decoder/).
2. Füge das Token ein.
3. Prüfe Header, formatierten Payload und konvertierte Daten (`exp`, `iat`, `nbf`).

Die Verarbeitung ist lokal: Kein Token verlässt den Browser. Behandle Produktions-Tokens trotzdem wie Passwörter: zum Debuggen lieber Test-Tokens.

## Häufige Fehler beim Debuggen

### Abgelaufenes Token

`exp` ist ein Unix-Timestamp in Sekunden. Liegt er in der Vergangenheit, sollte der Server ablehnen. Vergleiche mit `Date.now() / 1000`.

### Clock skew

Server und Client mit unterschiedlichen Uhren lehnen "gültige" Tokens ab. Viele Bibliotheken erlauben ein paar Sekunden Toleranz.

### Header nutzt einen anderen alg

Wurde das Token mit `RS256` signiert und der Server verifiziert als `HS256` (oder akzeptiert `none`), ist das eine ernste Schwachstelle. Fixiere den erwarteten Algorithmus immer serverseitig.

### Seltsame Zeichen im Payload

Base64URL ist nicht Standard-Base64: `-` und `_` statt `+` und `/`, ohne `=`-Padding. Korrekte Decoder behandeln das.

### Abgeschnittenes Token

Ein abgeschnittenes JWT (häufig in Logs) erzeugt einen Parse-Fehler. Prüfe, ob alle drei Teile vollständig sind.

## Best Practices

- Keine sensiblen Daten im Payload (er ist lesbar).
- Kurzes `exp` und Refresh-Tokens nutzen.
- `alg`, `iss` und `aud` immer serverseitig prüfen.
- Tokens möglichst in `HttpOnly`-Cookies speichern, nicht in `localStorage`.

## Fazit

JWTs sind leicht zu lesen und müssen sorgfältig behandelt werden. Nutze den [JWT Decoder](../../werkzeuge/jwt-decoder/), um Tokens lokal zu prüfen - und denke daran: Dekodieren ist nicht Verifizieren.
