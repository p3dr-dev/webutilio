---
lang: de
title: "UUID: Was Es Ist, Versionen (v4, v7) und Wann Man Es in Datenbanken Nutzt"
description: "Verstehe das UUID-Format, den Unterschied zwischen zufälligem v4 und zeitgeordnetem v7, Kollisionsrisiken, Nutzung als Primärschlüssel und warum v1 Daten leaken kann."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["uuid", "datenbank", "entwickler", "sicherheit"]
---

## Was ist eine UUID?

Eine UUID (Universally Unique Identifier) ist ein 128-Bit-Identifikator, geschrieben als 32 Hexadezimalziffern in fünf Gruppen:

```
123e4567-e89b-12d3-a456-426614174000
```

Die Idee ist, ohne zentrale Koordination eindeutig zu sein - zwei offline Computer können IDs ohne praktisches Kollisionsrisiko erzeugen.

## Die Versionen, die zählen

### UUID v4 (zufällig)

122 zufällige Bits. Die häufigste: keine eingebettete Bedeutung, ideal für öffentliche Identifikatoren, API-Keys und Ressourcen-IDs. Kollisionen sind statistisch irrelevant (wie zweimal dasselbe Sandkorn ziehen).

Erzeuge sie mit `crypto.randomUUID()` im Browser oder `uuid.uuid4()` in Python - niemals mit `Math.random()`, das nicht kryptografisch ist.

### UUID v7 (zeitgeordnet)

Die ersten 48 Bits sind ein Millisekunden-Zeitstempel, gefolgt von Zufall. Das macht sie **sortierbar**, was in Datenbanken enorm zählt: Inserts landen am Ende des B-Tree-Index statt verstreut, was Fragmentierung und Performanceverlust vermeidet.

Wenn du eine UUID als Primärschlüssel brauchst, ist **v7 meist die moderne beste Wahl**.

### UUID v1 (Zeit + MAC)

Enthält die MAC-Adresse der Maschine und einen Zeitstempel. Neben der Vorhersagbarkeit **kann sie Geräteinformationen leaken**. Für öffentlich sichtbare Identifikatoren vermeiden.

## UUID vs Auto-Increment

| | UUID | Auto-Increment |
|---|---|---|
| Verteilte Eindeutigkeit | ja | hängt von der Datenbank ab |
| Größe | 16 Bytes (36 als Text) | 4-8 Bytes |
| Index-Performance | versionsabhängig | exzellent |
| Sicherheit/Enumeration | schwer zu raten | einfach (1, 2, 3...) |
| Datenbanken zusammenführen | trivial | mühsam |

Für IDs in URLs (gegen Enumeration) ist UUID v4/v7 besser. Für riesige interne Tabellen kann eine Ganzzahl oder ULID effizienter sein.

## Schritt für Schritt

1. Öffne den [UUID-Generator](../../werkzeuge/uuid-generator/).
2. Wähle, wie viele IDs du brauchst.
3. Kopiere die Liste.

Die Erzeugung nutzt sicheren Browser-Zufall und ist lokal - nichts wird irgendwohin gesendet.

## Häufige Fehler

- `Math.random()` statt `crypto` verwenden.
- Die UUID "kürzen" - jedes entfernte Bit erhöht die Kollisionswahrscheinlichkeit.
- v1 in einer öffentlichen URL nutzen.
- v4 als Primärschlüssel in einer Tabelle mit Millionen Inserts pro Tag (lieber v7/ULID).

## Fazit

UUID löst verteilte Eindeutigkeit. Nimm v4 für öffentliche IDs und v7 für Primärschlüssel. Erzeuge sie im [UUID-Generator](../../werkzeuge/uuid-generator/) mit sicherem Zufall.