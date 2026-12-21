---
lang: es
title: "camelCase, snake_case y kebab-case: Guía de Convenciones de Nombres"
description: "Entiende las principales convenciones de nomenclatura en programación, dónde se usa cada una (JS, Python, CSS, URLs, bases de datos) y cómo convertir textos entre ellas sin romper siglas ni acentos."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["camelcase", "snake_case", "convención", "desarrollador"]
---

## Por qué importan las convenciones de nombres

Nombres consistentes hacen el código predecible: `getUserById` parece una función de JavaScript, `get_user_by_id` parece Python. Cada lenguaje/ecosistema tiene su estándar, y mezclar estilos en el mismo archivo es una de las formas más rápidas de hacer que un proyecto parezca ajeno.

## Las convenciones más comunes

| Convención | Ejemplo | Dónde es estándar |
|---|---|---|
| camelCase | `userProfile` | JavaScript/TS (variables), Java |
| PascalCase | `UserProfile` | Clases, componentes React, tipos |
| snake_case | `user_profile` | Python, Rust, SQL, JSON de APIs |
| SCREAMING_SNAKE | `MAX_RETRIES` | Constantes |
| kebab-case | `user-profile` | CSS, URLs, nombres de archivo |
| dot.case | `user.profile` | Objetos, configuración |
| Title Case | `User Profile` | Títulos, labels |

## Dónde se usa cada una de verdad

- **JavaScript/TypeScript**: camelCase para variables y funciones, PascalCase para componentes y tipos, SCREAMING_SNAKE para constantes.
- **Python**: snake_case en todo, PascalCase para clases.
- **CSS**: kebab-case en clases y propiedades (`background-color`).
- **URLs**: kebab-case es el estándar de SEO (`/herramientas/convertidor-mayusculas/`) - Google trata los guiones como separadores de palabras.
- **Bases de datos**: snake_case en tablas y columnas.
- **APIs JSON**: varía - camelCase en APIs JS, snake_case en Python/Ruby. Elige una y sé consistente.
- **Nombres de archivo**: kebab-case evita problemas en sistemas insensibles a mayúsculas (Windows/macOS).

## Reglas prácticas al convertir

- **Siglas**: ¿`HTTPServer` se vuelve `http-server` o `http_server`? Define una regla. Lo más común es tratar la sigla como palabra única: `http_server`.
- **Números**: `user2FA`, `user_2fa`, `user-2fa` - decide si el número separa o se pega.
- **Acentos**: en slugs e identificadores, quita acentos (`ação` → `acao`). En texto mostrado, mantenlos.
- **Espacios múltiples y puntuación**: normaliza antes de convertir.
- **Sensibilidad a mayúsculas**: `UserProfile` y `userprofile` pueden ser el mismo archivo en Windows y distintos en Linux.

## Paso a paso

1. Abre el [Conversor de Mayúsculas](../../herramientas/convertidor-mayusculas/).
2. Pega el texto o una lista de nombres.
3. Elige el formato de salida.
4. Copia el resultado.

Procesado localmente en el navegador.

## Ejemplo: de frase a identificador

```
"Meu perfil de usuário"
  camelCase  -> meuPerfilDeUsuario
  snake_case -> meu_perfil_de_usuario
  kebab-case -> meu-perfil-de-usuario
  CONSTANTE  -> MEU_PERFIL_DE_USUARIO
```

## Conclusión

Elegir una convención por contexto (lenguaje, URL, base de datos) y convertirla sin errores manuales evita bugs tontos de tipeo. Usa el [Conversor de Mayúsculas](../../herramientas/convertidor-mayusculas/) para estandarizar listas enteras de una vez.