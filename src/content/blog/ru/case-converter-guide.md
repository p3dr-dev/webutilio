---
lang: ru
title: "camelCase, snake_case и kebab-case: руководство по соглашениям об именах"
description: "Разберитесь в основных соглашениях именования в программировании, где каждое используется (JS, Python, CSS, URL, базы данных) и как конвертировать текст между ними, не ломая аббревиатуры и ударения."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["camelcase", "snake_case", "соглашение", "разработчик"]
---

## Почему соглашения об именах важны

Последовательные имена делают код предсказуемым: `getUserById` похож на функцию JavaScript, `get_user_by_id` - на Python. У каждого языка/экосистемы свой стандарт, а смешение стилей в одном файле - один из быстрых способов сделать проект чужим.

## Самые распространённые соглашения

| Соглашение | Пример | Где это стандарт |
|---|---|---|
| camelCase | `userProfile` | JavaScript/TS (переменные), Java |
| PascalCase | `UserProfile` | Классы, компоненты React, типы |
| snake_case | `user_profile` | Python, Rust, SQL, JSON API |
| SCREAMING_SNAKE | `MAX_RETRIES` | Константы |
| kebab-case | `user-profile` | CSS, URL, имена файлов |
| dot.case | `user.profile` | Объекты, конфигурация |
| Title Case | `User Profile` | Заголовки, подписи |

## Где каждое реально используется

- **JavaScript/TypeScript**: camelCase для переменных и функций, PascalCase для компонентов и типов, SCREAMING_SNAKE для констант.
- **Python**: snake_case везде, PascalCase для классов.
- **CSS**: kebab-case в классах и свойствах (`background-color`).
- **URL**: kebab-case - стандарт SEO (`/instrumenty/konvertor-registra/`) - Google считает дефисы разделителями слов.
- **Базы данных**: snake_case для таблиц и колонок.
- **JSON API**: варьируется - camelCase в JS-API, snake_case в Python/Ruby. Выберите одно и держитесь.
- **Имена файлов**: kebab-case избегает проблем в регистронезависимых системах (Windows/macOS).

## Практические правила при конвертации

- **Аббревиатуры**: `HTTPServer` станет `http-server` или `http_server`? Определите правило. Чаще всего аббревиатуру трактуют как одно слово: `http_server`.
- **Числа**: `user2FA`, `user_2fa`, `user-2fa` - решите, отделяет ли число или прилипает.
- **Ударения**: в слагах и идентификаторах убирайте ударения (`ação` → `acao`). В отображаемом тексте сохраняйте.
- **Множественные пробелы и пунктуация**: нормализуйте перед конвертацией.
- **Регистрозависимость**: `UserProfile` и `userprofile` могут быть одним файлом в Windows и разными в Linux.

## Пошагово

1. Откройте [Конвертер регистра](../../instrumenty/konvertor-registra/).
2. Вставьте текст или список имён.
3. Выберите выходной формат.
4. Скопируйте результат.

Обработка локальная в браузере.

## Пример: из фразы в идентификатор

```
"Meu perfil de usuário"
  camelCase  -> meuPerfilDeUsuario
  snake_case -> meu_perfil_de_usuario
  kebab-case -> meu-perfil-de-usuario
  КОНСТАНТА  -> MEU_PERFIL_DE_USUARIO
```

## Итог

Выбрать одно соглашение на контекст (язык, URL, база) и конвертировать без опечаток - значит избежать глупых багов. Используйте [Конвертер регистра](../../instrumenty/konvertor-registra/), чтобы стандартизировать целые списки за раз.