---
lang: de
title: "JSON Vergleichen: So Findet Man den Unterschied Zwischen Zwei Dokumenten"
description: "Lerne, JSON strukturell zu vergleichen: warum die Schlüsselreihenfolge keine Rolle spielt, wie Arrays im Diff erscheinen, die klassischen Fehlalarme und der Ablauf zur Prüfung von API-Antworten."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["json", "diff", "api", "entwickler"]
---

## Warum Textvergleich von JSON nicht funktioniert

Dasselbe JSON lässt sich verschieden schreiben:

```json
{"a": 1, "b": 2}
{"b": 2, "a": 1}
```

Sie sind semantisch **dasselbe Dokument**, aber ein Textvergleich (Zeilen-Diff) würde alles als anders markieren. Formatierungsunterschiede (Leerzeichen, Einrückung, Umbrüche) kommen als Rauschen dazu.

Strukturell vergleichen heißt, die **Pfade** (Schlüssel und Indizes) abzulaufen und den Wert an jedem zu vergleichen.

## Wie der JSON-Diff funktioniert

1. Jedes Dokument wird zu Pfad → Wert-Paaren abgeflacht (`user.address.city` = "SP").
2. Pfade nur im Original werden **entfernt**.
3. Pfade nur in der neuen Version werden **hinzugefügt**.
4. Pfade in beiden mit anderem Wert werden **geändert**.
5. Arrays nutzen numerische Indizes: `list.0`, `list.1`.

## Klassische Fehlalarme

- **1 vs 1.0**: in JSON sind beide die Zahl 1, manche Textvergleiche zeigen sie aber verschieden.
- **null vs fehlend**: `{"a": null}` und `{}` sind nicht gleich - das Feld existiert im einen mit null und im anderen gar nicht.
- **Array-Reihenfolge**: [1, 2] und [2, 1] sind verschieden - Arrays sind geordnet.
- **Doppelte Schlüssel**: JSON mit zwei gleichen Schlüsseln behält nur den letzten; Validatoren warnen eventuell.
- **Typen**: "1" (String) und 1 (Zahl) sind verschieden.

## Schritt für Schritt

1. Öffne den [JSON-Vergleich](../../werkzeuge/json-vergleich/).
2. Füge das Original links und die neue Version rechts ein.
3. Bei Syntaxfehlern erscheint die Meldung unter dem Feld - korrigiere sie.
4. Lies die Unterschiedsliste: jedes Element zeigt Typ (hinzugefügt/entfernt/geändert), Pfad und Werte.

Alles läuft im Browser - API-Antworten mit Tokens oder Kundendaten werden nicht an einen Server gesendet.

## Anwendungsfälle

- Eine API-Antwort vor und nach einem Deploy prüfen.
- Sehen, was sich in einer Konfigurationsdatei geändert hat.
- Prüfen, ob eine Migration Felder erhalten hat.
- Webhooks und Payloads debuggen.
- Zwei Umgebungen (`staging` vs `production`) vergleichen, ohne Secrets zu zeigen.

## Tipps

- Beide Seiten vor dem Vergleich formatieren.
- Flüchtige Felder (timestamp, requestId) bewusst ignorieren - oder vorher entfernen.
- Bei riesigen Dokumenten abschnittsweise vergleichen (ein Wurzelobjekt pro Mal).
- Ist der Diff leer, sind die Dokumente gleich - auch wenn der Text nicht identisch ist.

## Häufige Fragen

### Zeigt der Diff das ganze JSON?
Nein - nur die geänderten Pfade, was viel lesbarer ist.

### Funktioniert es mit großen Arrays?
Ja: jede Position wird ein numerischer Pfad, daher erscheinen Größenänderungen als entfernt/hinzugefügt.

### Brechen Schlüssel mit Sonderzeichen (Punkte) den Pfad?
Der Pfad ist nur eine lesbare Bezeichnung; der daneben gezeigte Wert löst Mehrdeutigkeit auf.

## Fazit

JSON zu vergleichen ist Alltag für alle, die Systeme integrieren. Nutze den [JSON-Vergleich](../../werkzeuge/json-vergleich/), um nur die Änderungen zu sehen - sicher und lokal.