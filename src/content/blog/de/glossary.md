---
lang: de
title: "Glossar: Dateiformate und Begriffe aus den Werkzeugen"
description: "Von PNG bis PBKDF2: ein Glossar der Formate, Protokolle und Sicherheitsbegriffe aus SLIT.IO - mit Links zum passenden Werkzeug für jeden."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["glossar", "formate", "sicherheit", "web", "referenz"]
---

## Bilder

### JPG/JPEG
Fotoformat mit **verlustbehafteter** Kompression. Universell, ohne Transparenz. Perfekt für Fotografien, schlecht für Text und Screenshots.

### PNG
**Verlustfreie** Kompression und Transparenz. Ideal für Logos, Icons und Screenshots mit Text. Für Fotos meist größer als JPG.

### WebP
Modernes Format mit Transparenz und Animation, meist 25-35 % kleiner als JPG/PNG bei gleicher Qualität. Konvertiere es im [Datei-Konverter](../../werkzeuge/datei-konverter/).

### AVIF
In vielen Fällen noch kleiner als WebP, mit HDR und Transparenz. Etwas geringere Kompatibilität.

### SVG
**Vektor**bild in XML: skaliert unendlich ohne Schärfeverlust. Für Logos und Icons; unbrauchbar für Fotos.

### HEIC
Standardformat des iPhone. Muss auf vielen Systemen zu JPG/PNG konvertiert werden.

### EXIF
In Fotos eingebettete Metadaten: Kamera, Datum, **GPS** und mehr. Prüfe sie im [EXIF-Extraktor](../../werkzeuge/exif-extraktor/) und entferne sie vor der Veröffentlichung.

### Transparenz (Alphakanal)
Fähigkeit eines Pixels, teilweise oder ganz transparent zu sein. Nur Formate wie PNG und WebP unterstützen es; JPG nicht.

## Dateien und Kompression

### ZIP
Das universellste Archivformat: bündelt und komprimiert Dateien. Erstelle es im [Kompressor](../../werkzeuge/datei-komprimieren/) und öffne es im [Dekomprimierer](../../werkzeuge/datei-dekomprimieren/).

### TAR
Bündelt Dateien **ohne** Kompression. Üblich bei Linux-Backups, oft kombiniert (`.tar.gz`).

### GZ
gzip-Kompression, stark für Text und Logs.

### 7z
Hohe Kompressionsrate, geringere Kompatibilität.

### Byte
8 Bits. Dateigröße wird in Bytes gemessen (KB, MB, GB).

### Bit
Kleinste Informationseinheit (0 oder 1). Internetgeschwindigkeit wird in **Bits** pro Sekunde gemessen: 20 Mbps ≈ 2,5 MB/s.

## Text und Daten

### JSON
Format strukturierter Daten aus Schlüsseln und Werten. Formatiere und validiere im [JSON-Formatierer](../../werkzeuge/json-formatter/).

### CSV
Tabelle als reiner Text, Werte durch Kommas (oder Semikolons) getrennt. Ideal für Tabellen und Importe.

### Markdown
Leichte Auszeichnungssprache für READMEs und Blogs. Vorschau in der [Markdown-Vorschau](../../werkzeuge/markdown-vorschau/).

### Base64
Kodierung von Bytes in Text (keine Verschlüsselung!). Nützlich in JSON, Data URLs und JWT. Nutze [Base64](../../werkzeuge/base64/).

### JWT
JSON Web Token: signierter Token aus drei Teilen (header.payload.signature). Dekodiere ihn im [JWT Decoder](../../werkzeuge/jwt-decoder/) - Dekodieren ist nicht Verifizieren.

### Hash
„Fingerabdruck" von Daten (SHA-256, MD5...), genutzt für Integrität. Erzeuge ihn im [Hash-Generator](../../werkzeuge/hash-generator/).

### Regex
Regulärer Ausdruck: Muster zum Suchen/Validieren von Text. Teste im [Regex-Tester](../../werkzeuge/regex-tester/).

### UTF-8
Textkodierung, die Akzente und Emojis darstellt. Der Standard des Webs.

## Sicherheit

### Symmetrische Verschlüsselung
Derselbe Schlüssel verschlüsselt und entschlüsselt (z. B. AES). Schnell, für Dateien genutzt.

### AES-256
Symmetrische 256-Bit-Verschlüsselung, einer der meistgenutzten Standards. Probiere sie im [Datei-Verschlüsseler](../../werkzeuge/datei-verschluesseln/).

### AES-GCM
Betriebsmodus, der verschlüsselt **und** Manipulation erkennt (authentifiziert).

### PBKDF2
Funktion, die ein Passwort langsam in einen Verschlüsselungsschlüssel verwandelt und Brute Force erschwert. Nutzt einen **Salt**.

### Salt
Zufallswert pro Datei/Nutzer, der vorberechnete Tabellen verhindert und dasselbe Passwort verschiedene Schlüssel erzeugen lässt.

### IV
Initialisierungsvektor: Zufallswert, der garantiert, dass derselbe Inhalt zweimal verschlüsselt nicht dasselbe Ergebnis liefert.

### Passwort-Hash
Für Passwörter **langsame** Funktionen nutzen (Argon2id, bcrypt, scrypt), nie einfaches SHA-256.

## Web und PWA

### PWA
Progressive Web App: installierbare Seite mit Icon, eigenem Fenster und Offline-Nutzung. Installiere SLIT.IO als App auf Handy oder Desktop.

### Service Worker
Hintergrundskript, das die Dateien speichert, damit die Seite offline funktioniert.

### WebAssembly (WASM)
Im Browser mit hoher Geschwindigkeit ausgeführtes Binärformat, genutzt von Werkzeugen wie FFmpeg.wasm.

### Canvas
Zeichenfläche des Browsers, genutzt zum Zuschneiden, Verkleinern und Konvertieren von Bildern.

### Web Crypto API
Native Kryptografie-API des Browsers, genutzt im Verschlüsseler und im Hash-Generator.

## Finanzen und Maße

### Zinseszins
Zinsen, die auf aufgelaufene Zinsen einzahlen. Simuliere im [Zinseszinsrechner](../../werkzeuge/zinseszinsrechner/).

### Price-Tabelle
System mit festen Raten bei Finanzierungen.

### SAC
System konstanter Tilgung: fallende Raten und weniger Gesamtzinsen.

### BMI
Body-Mass-Index (Gewicht/Größe²): Screening, keine Diagnose. Berechne im [BMI-Rechner](../../werkzeuge/bmi-rechner/).

### Bitrate
Datenmenge pro Sekunde in Video/Audio: der wichtigste Faktor der endgültigen Größe.

## Fazit

Dieses Glossar griffbereit zu haben hilft, jede Endung oder jeden Begriff aus den Werkzeugen zu entschlüsseln. Fehlt etwas? Der [Werkzeug-Hub](../../werkzeuge/) hat den Rest.