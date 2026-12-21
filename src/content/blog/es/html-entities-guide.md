---
lang: es
title: "Entidades HTML: cuándo escapar & < > y por qué evita XSS"
description: "Aprende qué son las entidades HTML, la diferencia entre nombradas y numéricas, cuándo escapar texto y cómo decodificar de forma segura, todo en el navegador."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["html", "seguridad", "xss", "desarrollador"]
---

## ¿Qué son las entidades HTML?

En HTML, algunos caracteres tienen significado propio. Para mostrarlos como texto se usa una **entidad**: un código que empieza con `&` y termina con `;`.

| Carácter | Entidad | Para qué sirve |
|----------|----------|----------------|
| `&` | `&amp;` | inicio de entidad |
| `<` | `&lt;` | inicio de etiqueta |
| `>` | `&gt;` | fin de etiqueta |
| `"` | `&quot;` | atributos |
| `'` | `&#39;` | atributos |

También existen entidades nombradas para tildes y símbolos (`&eacute;` = é, `&copy;` = ©) y numéricas (`&#233;` = é, `&#x1F600;` = 😀).

## ¿Por qué escapar? El caso XSS

Imagina que el sitio arma:

```html
<p>Hola, {nombreDeUsuario}</p>
```

Si `nombreDeUsuario` viene de un formulario sin tratamiento y alguien escribe `<script>robarCookies()</script>`, el navegador ejecuta el código. Eso es **cross-site scripting (XSS)**.

Al escapar, el navegador recibe `&lt;script&gt;...` y muestra el texto literal en lugar de ejecutarlo. La regla es simple: **escapa siempre que insertes contenido no confiable en HTML**.

## Dónde escapar

- Texto entre etiquetas: `& < >`
- Valores de atributos entre comillas: agrega `" ' `
- Dentro de `<script>`, CSS o atributos de URL: las entidades HTML **no bastan**; cada contexto necesita su propio escape.

## ¿Nombradas o numéricas?

- **Nombradas** (`&amp;`) son legibles, pero el conjunto varía.
- **Numéricas** (`&#233;`) funcionan para cualquier carácter Unicode y no necesitan tabla.

## Cómo decodificar de forma segura

El [generador de entidades HTML](../../herramientas/entidades-html/) escapa los cinco caracteres especiales, convierte tildes en entidades numéricas y decodifica texto de vuelta. La decodificación usa un campo de texto aislado: el navegador interpreta las entidades como texto, sin ejecutar marcado.
