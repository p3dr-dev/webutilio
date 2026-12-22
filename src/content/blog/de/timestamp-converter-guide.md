---
lang: de
title: "Unix-Timestamp: Was Er Ist und Wie Man Ihn Umrechnet (Sekunden, Millisekunden und Daten)"
description: "Verstehe den Unix-Epoch, Sekunden vs Millisekunden, UTC vs Ortszeit, ISO 8601, den Jahr-2038-Bug und wie man Timestamps aus APIs debuggt."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["timestamp", "unix", "datum", "entwickler"]
---

## Was ist ein Unix-Timestamp?

Ein Unix-Timestamp (Epoch) ist die Anzahl der Sekunden seit dem **1. Januar 1970, 00:00:00 UTC** - eine willkürliche Wahl, die zum Standard in Betriebssystemen, Datenbanken und APIs wurde.

```
1766352000  →  2026-12-21T00:00:00Z
```

Er ist eine einfache, sortierbare Zahl, unabhängig von der Zeitzone und leicht zu speichern. Deshalb taucht er in `created_at`, Logs, JWT (`exp`, `iat`), Cookies und Datenbanken auf.

## Sekunden vs Millisekunden (Fehler Nr. 1)

| Sprache/Umgebung | Standardeinheit |
|---|---|
| Unix, Python (`time.time()`), PHP, JWT | Sekunden |
| JavaScript (`Date.now()`) | **Millisekunden** |

Millisekunden dort zu übergeben, wo die API Sekunden erwartet, ergibt ein Datum um das Jahr ~55.000. Teile durch 1000 (und runde), wenn du Ökosysteme wechselst.

## UTC vs Ortszeit

Ein Timestamp ist immer UTC - er hat keine Zeitzone. Die Zone erscheint erst, wenn du ihn für Menschen **formatierst**. `1766352000` ist derselbe Augenblick weltweit; das angezeigte Datum ändert sich mit der Zone (Brasilien UTC-3, Deutschland UTC+1 usw.).

Best Practices:
- **Speichere** in UTC (Timestamp oder ISO 8601 mit `Z`).
- **Zeige** umgerechnet in die Zone des Nutzers.
- **Mische** niemals eine "lokale" Zeit mit der des Servers.

## ISO 8601: das Format für Menschen und Maschinen

`2026-12-21T00:00:00Z` ist lesbar, als String sortierbar und eindeutig (das `Z` bedeutet UTC). Es ist das bevorzugte Format in APIs und Logs; `2026-12-21T00:00:00-03:00` bedeutet UTC-3.

## Schritt für Schritt

1. Öffne den [Timestamp-Konverter](../../werkzeuge/timestamp-konverter/).
2. Füge den Timestamp (Sekunden oder Millisekunden) oder ein Datum ein.
3. Sieh die Umrechnung in beide Richtungen, mit Ortszeit und UTC.

Alles wird im Browser berechnet.

## Häufige Debug-Fehler

- **Falsche Einheit** (s × ms): der häufigste.
- **Server-Zeitzone**: ein als lokal geparstes `new Date("2026-12-21")` kann in UTC zum Vortag werden.
- **Sommerzeit**: der Offset ändert sich mit dem Datum; ziehe niemals (-3h) von Hand ab, nutze eine Zeitzonen-Bibliothek (IANA).
- **Jahr 2038**: Systeme mit Sekunden in vorzeichenbehafteten 32-Bit-Ganzzahlen laufen am 19.01.2038 über. Moderne Datenbanken und APIs nutzen längst 64 Bit.
- **Rundung**: abgeschnittene Sekunden lassen ein `exp` früh abgelaufen wirken.

## Fazit

Timestamps sind einfach, bis jemand Sekunden gegen Millisekunden tauscht. Nutze den [Timestamp-Konverter](../../werkzeuge/timestamp-konverter/), um beide Seiten zu prüfen, und standardisiere UTC beim Speichern.