---
lang: de
title: "camelCase, snake_case und kebab-case: Ein Leitfaden zu Namenskonventionen"
description: "Verstehe die wichtigsten Namenskonventionen der Programmierung, wo sie genutzt werden (JS, Python, CSS, URLs, Datenbanken) und wie man Text fehlerfrei zwischen ihnen konvertiert - inklusive Akronymen und Akzenten."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["camelcase", "snake_case", "konvention", "entwickler"]
---

## Warum Namenskonventionen zählen

Konsistente Namen machen Code vorhersagbar: `getUserById` sieht nach einer JavaScript-Funktion aus, `get_user_by_id` nach Python. Jede Sprache/jedes Ökosystem hat ihren Standard, und Stile in derselben Datei zu mischen macht ein Projekt schnell fremd.

## Die häufigsten Konventionen

| Konvention | Beispiel | Wo sie Standard ist |
|---|---|---|
| camelCase | `userProfile` | JavaScript/TS (Variablen), Java |
| PascalCase | `UserProfile` | Klassen, React-Komponenten, Typen |
| snake_case | `user_profile` | Python, Rust, SQL, API-JSON |
| SCREAMING_SNAKE | `MAX_RETRIES` | Konstanten |
| kebab-case | `user-profile` | CSS, URLs, Dateinamen |
| dot.case | `user.profile` | Objekte, Konfiguration |
| Title Case | `User Profile` | Überschriften, Labels |

## Wo jede wirklich genutzt wird

- **JavaScript/TypeScript**: camelCase für Variablen und Funktionen, PascalCase für Komponenten und Typen, SCREAMING_SNAKE für Konstanten.
- **Python**: snake_case überall, PascalCase für Klassen.
- **CSS**: kebab-case in Klassen und Eigenschaften (`background-color`).
- **URLs**: kebab-case ist der SEO-Standard (`/werkzeuge/gross-klein-schreibung/`) - Google behandelt Bindestriche als Worttrenner.
- **Datenbanken**: snake_case für Tabellen und Spalten.
- **JSON-APIs**: variiert - camelCase in JS-APIs, snake_case in Python/Ruby. Wähle eine und bleib konsistent.
- **Dateinamen**: kebab-case vermeidet Probleme auf case-insensitiven Systemen (Windows/macOS).

## Praktische Regeln beim Konvertieren

- **Akronyme**: wird `HTTPServer` zu `http-server` oder `http_server`? Definiere eine Regel. Üblich ist, das Akronym als ein Wort zu behandeln: `http_server`.
- **Zahlen**: `user2FA`, `user_2fa`, `user-2fa` - entscheide, ob die Zahl trennt oder klebt.
- **Akzente**: in Slugs und Identifikatoren Akzente entfernen (`ação` → `acao`). In angezeigtem Text behalten.
- **Mehrfache Leerzeichen und Satzzeichen**: vor dem Konvertieren normalisieren.
- **Groß-/Kleinschreibung**: `UserProfile` und `userprofile` können unter Windows dieselbe Datei sein und unter Linux verschiedene.

## Schritt für Schritt

1. Öffne den [Groß-/Kleinschreibungs-Konverter](../../werkzeuge/gross-klein-schreibung/).
2. Füge den Text oder eine Namensliste ein.
3. Wähle das Ausgabeformat.
4. Kopiere das Ergebnis.

Lokal im Browser verarbeitet.

## Beispiel: vom Satz zum Identifikator

```
"Meu perfil de usuário"
  camelCase  -> meuPerfilDeUsuario
  snake_case -> meu_perfil_de_usuario
  kebab-case -> meu-perfil-de-usuario
  KONSTANTE  -> MEU_PERFIL_DE_USUARIO
```

## Fazit

Eine Konvention pro Kontext (Sprache, URL, Datenbank) zu wählen und sie ohne Tippfehler zu konvertieren, vermeidet dumme Bugs. Nutze den [Groß-/Kleinschreibungs-Konverter](../../werkzeuge/gross-klein-schreibung/), um ganze Listen auf einmal zu standardisieren.