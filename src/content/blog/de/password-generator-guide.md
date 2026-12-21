---
lang: de
title: "Passwort-Generator: Starke (und Merkbare) Passwörter Erstellen in 2026"
description: "Was ein Passwort stark macht, häufige Fehler, merkbare Passphrasen und wie man einen lokalen Generator nutzt, ohne etwas preiszugeben."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["passwort-generator", "sicheres passwort", "sicherheit", "2fa", "privatsphäre"]
---

## Was macht ein Passwort stark?

Passwortstärke kommt von **Entropie**: wie viele Versuche ein Angreifer zum Erraten bräuchte. Praktisch zählen zwei Faktoren:

- **Länge** (der wichtigste)
- **Zeichenvielfalt** (Buchstaben, Ziffern, Symbole)

Ein 8-Zeichen-Passwort mit Symbolen ist schwächer als eine 20-Zeichen-Passphrase nur aus Buchstaben. Jedes zusätzliche Zeichen vervielfacht die Möglichkeiten; Länge schlägt Symbole.

## Zufällige Passwörter vs Passphrasen

**Zufälliges Passwort** (`k9#Qv!2mXp@7Lz`): hervorragend für wichtige Konten, aber schwer zu merken. Nutze es für Passwörter, die im Passwort-Manager liegen.

**Passphrase** (`pferd-batterie-gras-fenster`): zufällige Wörter aneinandergehängt. Viel leichter zu merken bei vergleichbarer Entropie. Beste Wahl für das Master-Passwort deines Managers oder das eine Passwort, das du dir wirklich merkst.

Ideale Kombination: Passphrase für das Master-Passwort, zufällige für alles andere.

## Fehler, die ein starkes Passwort zunichtemachen

- **Wiederverwendung** desselben Passworts auf mehreren Seiten: ein Leak kompromittiert alles.
- **Nur das Ende ändern** (`Passwort123!` → `Passwort123@`): Angreifer testen diese Varianten automatisch.
- **Persönliche Daten verwenden**: Namen, Daten, Teams, Spitznamen.
- **In einer Notiz-App** oder Tabelle speichern.
- **2FA weglassen**: starkes Passwort + zweiter Faktor ist die Kombination, die wirklich schützt.

## Schritt für Schritt mit dem Generator

1. Öffne den [Passwort-Generator](../../werkzeuge/passwort-generator/).
2. Wähle die Länge (16+ für wichtige Konten, 20+ für ein Master-Passwort).
3. Wähle die Zeichentypen - oder erzeuge eine Passphrase für das Master-Passwort.
4. Kopiere es in deinen Passwort-Manager.

Die Erzeugung passiert in deinem Browser mit `crypto.getRandomValues`, der kryptografisch sicheren Zufälligkeit des Browsers. Das Passwort wird nie an einen Server gesendet und nie protokolliert.

## Ein Passwort-Manager gehört zur Lösung

Ein einzigartiges, starkes Passwort pro Dienst ist nur mit einem Manager machbar. Nimm einen vertrauenswürdigen, schütze ihn mit einer langen Passphrase + 2FA und synchronisiere zwischen Geräten. Der SLIT.IO-Generator ist für das Master-Passwort und gelegentliche Passwörter da, ohne von jemandem abhängig zu sein.

## Extra-Tipp: Auf Leaks prüfen

Nach dem Wechseln wichtiger Passwörter prüfe, ob deine E-Mails in bekannten Leaks auftauchen (haveibeenpwned.com), und priorisiere, was am wichtigsten ist: E-Mail, Banking, GitHub, Google.

## Fazit

Starkes Passwort = Länge + Zufall + Einzigartigkeit + 2FA. Nutze den [Passwort-Generator](../../werkzeuge/passwort-generator/), um deine lokal zu erstellen, und einen Manager, damit du sie nicht auswendig lernen musst.
