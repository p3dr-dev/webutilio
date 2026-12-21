---
lang: de
title: "URL kodieren: Was Percent-Encoding ist und wie man Links nicht zerstört"
description: "Wann encodeURIComponent oder encodeURI passt, warum Leerzeichen zu %20 werden und wie man URLs lokal kodiert und dekodiert, ohne Daten an Server zu senden."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["url", "encoding", "entwickler", "web"]
---

## Was bedeutet es, eine URL zu kodieren?

URLs erlauben nur einen begrenzten Satz ASCII-Zeichen. Enthält eine Adresse ein Leerzeichen, einen Umlaut, ein Emoji oder reservierte Symbole (`?`, `&`, `=`, `#`), müssen sie eine sichere Darstellung bekommen: das **Percent-Encoding**, bei dem jedes Byte als `%` plus zwei Hexadezimalziffern geschrieben wird.

- Ein Leerzeichen wird zu `%20`
- `ü` (UTF-8: `C3 BC`) wird zu `%C3%BC`
- `&` wird zu `%26`

Ohne das bricht `https://seite.de/suche?q=café & milch`: Das `&` startet einen neuen Parameter und das Leerzeichen beendet die URL.

## encodeURIComponent vs encodeURI

Das ist die häufigste Verwechslung:

- **encodeURIComponent** maskiert alles, auch `/ ? & = #`. Richtige Wahl für einen Parameter**wert**, einen Dateinamen, einen Suchbegriff.
- **encodeURI** erhält die strukturellen Zeichen der URL (`https://`, `/`, `?`, `&`, `=`). Richtige Wahl für eine **vollständige URL**, deren Struktur schon steht.

Faustregel: Wird die Zeichenkette Teil einer URL, nimm die Komponenten-Variante; ist sie bereits die URL, die vollständige Variante.

## Häufige Fehler

1. **Doppelt kodieren**: `%20` wird zu `%2520` (das `%` wird zu `%25`). Erhaltene, bereits kodierte Werte erst dekodieren.
2. **`+` ist kein Leerzeichen in der URL**: `+` bedeutet nur in Formulardaten (`application/x-www-form-urlencoded`) Leerzeichen. In der URL ist ein Leerzeichen `%20`.
3. **Die ganze URL mit encodeURIComponent kodieren**: `https://` wird zu `https%3A%2F%2F` und der Link funktioniert nicht mehr.
4. **Kodierung mit Sicherheit verwechseln**: ist sie nicht. Geht der Wert in HTML, braucht es anderes Escaping (siehe [HTML-Entities-Werkzeug](../../werkzeuge/html-entities/)).

## Lokal kodieren und dekodieren

Öffne den [URL-Kodierer](../../werkzeuge/url-kodierer/), füge den Text ein, wähle Kodieren oder Dekodieren und kopiere das Ergebnis. Die Verarbeitung läuft komplett im Browser – praktisch, wenn die URL Token, E-Mail oder interne Parameter enthält.

## Zusammenfassung

- Parameterwert: `encodeURIComponent`
- Vollständige URL: `encodeURI`
- Etwas Kodiertes erhalten? Genau einmal dekodieren.
