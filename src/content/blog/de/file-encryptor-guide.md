---
lang: de
title: "Dateien im Browser mit AES-256 Verschlüsseln: Praxisleitfaden"
description: "Wie man sensible Dateien mit AES-256-GCM schützt, ohne sie an einen Server zu senden: starkes Passwort, was bei Verlust passiert, wann es sinnvoll ist und die Schritt-für-Schritt-Anleitung."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["verschlüsselung", "aes-256", "sicherheit", "datei", "privatsphäre"]
---

## Warum eine Datei verschlüsseln?

Cloud-Backup, ein Dokument mit Kundendaten, ein Vertrag, ein Foto eines Ausweises: Irgendwann verlässt die Datei deinen Computer und passiert Dienste Dritter. Vor dem Senden zu verschlüsseln bedeutet: Selbst wenn die Datei leakt, ist sie ohne Passwort nutzlos.

Verschlüsselung ist nicht dasselbe wie ein ZIP-Passwort. Ein passwortgeschütztes ZIP nutzt ein schwaches, wörterbuchangreifbares Verfahren; AES-256-GCM ist authentifizierte Verschlüsselung auf professionellem Niveau.

## Wie das Werkzeug arbeitet

Der [Datei-Verschlüsseler](../../werkzeuge/datei-verschluesseln/) nutzt die Web Crypto API im Browser, in einem Web Worker:

1. Erzeugt einen zufälligen **Salt** und **IV** pro Datei.
2. Leitet den Schlüssel aus deinem Passwort mit **PBKDF2-SHA-256** ab (der Salt verhindert vorberechnete Tabellen und sorgt dafür, dass dasselbe Passwort verschiedene Schlüssel ergibt).
3. Verschlüsselt mit **AES-256-GCM**, das die Daten verbirgt und Manipulation erkennt.

Salt und IV stehen am Anfang der `.enc`-Datei; ohne sie scheitert selbst das richtige Passwort. Das Passwort selbst wird nie gespeichert.

## Was, wenn ich das Passwort vergesse?

Dann ist nichts zu machen: Die Datei ist unwiederbringlich. Das ist kein Bug, sondern der Grund, warum Verschlüsselung funktioniert - niemand, auch du nicht, hat ohne Passwort Zugriff. Speichere das Passwort vor dem Verschlüsseln in einem Passwort-Manager.

## Schritt für Schritt

1. Öffne den [Datei-Verschlüsseler](../../werkzeuge/datei-verschluesseln/).
2. Wähle die Datei.
3. Gib ein langes Passwort ein (16+ Zeichen, idealerweise eine einzigartige Passphrase).
4. Lade die `.enc` herunter und speichere sie, wo du willst.
5. Zum Wiederherstellen nutze den Entschlüsselungsmodus mit demselben Passwort.

Nichts wird hochgeladen: Die gesamte Verarbeitung passiert im Browser-Tab.

## Wann nutzen

- Bevor du sensible Backups/Dateien zu Drive, Dropbox, E-Mail oder WhatsApp hochlädst.
- Dokumente über einen unsicheren Kanal senden (das Passwort über einen anderen Kanal übermitteln).
- Lokale Kopien von Dokumenten mit persönlichen Daten aufbewahren.
- Dinge archivieren, die bei einem kompromittierten Konto nicht sichtbar sein sollen.

## Passwort-Tipps

- Nutze eine lange, einzigartige Passphrase (`blaue-nacht-zug-sand-42`), nicht "123456".
- Verwende niemals dein E-Mail- oder Banking-Passwort erneut.
- Wenn du das Passwort teilen musst, nutze einen anderen Kanal als die Datei (Stimme, separater Messenger).

## Ehrliche Grenzen

- Ist der Browser kompromittiert (bösartige Extension), kann das Passwort bei der Eingabe abgefangen werden.
- Verschlüsselung ersetzt keine Backups: Eine kaputte Datei bleibt kaputt.
- Sehr große Dateien hängen vom Gerätespeicher ab.

## Fazit

Lokal zu verschlüsseln ist eines der besten Aufwand/Schutz-Verhältnisse, die es gibt. Nutze den [Datei-Verschlüsseler](../../werkzeuge/datei-verschluesseln/), bewahre das Passwort im Manager auf und schlafe besser.