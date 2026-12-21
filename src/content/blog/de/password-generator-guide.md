---
lang: de
title: "Passwort-Generator: Wie man 2026 starke (und merkbare) Passwörter erstellt"
description: "Was ein Passwort stark macht, typische Fehler, merkbare Passphrasen und wie man einen lokalen Generator nutzt, ohne etwas preiszugeben."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["passwort-generator", "sicheres passwort", "sicherheit", "2fa", "datenschutz"]
---

## Was macht ein Passwort stark?

Stärke kommt aus **Entropie**: wie viele Versuche ein Angreifer zum Erraten bräuchte. Praktisch hängt das von zwei Faktoren ab:

- **Länge** (am wichtigsten)
- **Vielfalt des Zeichensatzes** (Buchstaben, Ziffern, Symbole)

Ein 8-Zeichen-Passwort mit Symbolen ist schwächer als eine 20-stellige Passphrase nur aus Buchstaben. Jedes zusätzliche Zeichen vervielfacht die Möglichkeiten; jedes Zeichen zählt mehr als jedes Symbol.

## Zufällige Passwörter x Passphrasen

**Zufälliges Passwort** (`k9#Qv!2mXp@7Lz`): hervorragend für wichtige Konten, aber schwer zu merken. Für alles, was im Passwort-Manager bleibt.

**Passphrase** (`pferd-batterie-gras-fenster`): zufällige Wörter aneinander. Viel leichter zu merken bei vergleichbarer Entropie. Die beste Wahl für das Master-Passwort des Managers oder das einzige, das du dir merkst.

Ideal ist beides: Passphrase fürs Master, Zufälliges für den Rest.

## Fehler, die jedes starke Passwort entwerten

- **Wiederverwenden** desselben Passworts: ein Leak kompromittiert alles.
- **Nur das Ende ändern** (`Pass123!` → `Pass123@`): Angreifer testen solche Varianten automatisch.
- **Persönliche Daten** verwenden: Namen, Daten, Teams, Spitznamen.
- **In Notizen** oder einer Desktop-Tabelle speichern.
- **2FA nicht aktivieren**: starkes Passwort + zweiter Faktor ist die Kombination, die wirklich schützt.

## Schritt für Schritt mit dem Generator

1. Öffne den [Passwort-Generator](../../werkzeuge/passwort-generator/).
2. Wähle die Länge (16+ für wichtige Konten, 20+ fürs Master).
3. Wähle die Zeichentypen.
4. Kopieren und im Passwort-Manager speichern.

Die Erzeugung läuft im Browser mit `crypto.getRandomValues`, der kryptografischen Zufallsquelle des Browsers. Das Passwort wird an keinen Server gesendet und nicht protokolliert.

## Der Passwort-Manager gehört zur Lösung

Ein einzigartiges, starkes Passwort pro Dienst ist nur mit einem Manager machbar. Nimm einen vertrauenswürdigen, schütze ihn mit langer Passphrase + 2FA und synchronisiere zwischen Geräten.

## Extra-Tipp: Leaks prüfen

Nach dem Ändern wichtiger Passwörter prüfe, ob deine E-Mails in bekannten Leaks auftauchen (haveibeenpwned.com), und priorisiere die wichtigsten Dienste: E-Mail, Bank, GitHub, Google.

## Fazit

Starkes Passwort = Länge + Zufall + Einzigartigkeit + 2FA. Nutze den [Passwort-Generator](../../werkzeuge/passwort-generator/) für die Erstellung lokal und einen Manager, um sie nicht merken zu müssen.
