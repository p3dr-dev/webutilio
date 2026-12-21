---
lang: es
title: "Codificar una URL: qué es el percent-encoding y cómo usarlo sin romper enlaces"
description: "Cuándo usar encodeURIComponent o encodeURI, por qué los espacios se vuelven %20 y cómo codificar y decodificar URLs localmente, sin enviar datos a servidores."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["url", "encoding", "desarrollador", "web"]
---

## ¿Qué significa codificar una URL?

Las URLs solo admiten un conjunto limitado de caracteres ASCII. Cuando una dirección contiene un espacio, una tilde, un emoji o símbolos reservados (`?`, `&`, `=`, `#`), deben convertirse a una representación segura: el **percent-encoding**, donde cada byte se escribe como `%` más dos dígitos hexadecimales.

- Un espacio se vuelve `%20`
- `ñ` (UTF-8: `C3 B1`) se vuelve `%C3%B1`
- `&` se vuelve `%26`

Sin esto, `https://sitio.com/buscar?q=café & leche` se rompe: el `&` inicia otro parámetro y el espacio termina la URL.

## encodeURIComponent vs encodeURI

Es la confusión más común:

- **encodeURIComponent** escapa todo, incluidos `/ ? & = #`. Úsalo para un **valor** de parámetro, un nombre de archivo o un término de búsqueda.
- **encodeURI** conserva los caracteres estructurales de la URL (`https://`, `/`, `?`, `&`, `=`). Úsalo para una **URL completa** cuya estructura ya está armada.

Regla práctica: si la cadena va a formar parte de una URL, usa la versión de componente; si la cadena ya es la URL, usa la completa.

## Errores comunes

1. **Codificar dos veces**: `%20` se convierte en `%2520` (el `%` pasa a `%25`). Si recibiste un valor ya codificado, decodifícalo antes de volver a codificar.
2. **`+` no es un espacio en la URL**: el `+` solo significa espacio en datos de formulario (`application/x-www-form-urlencoded`). En la URL, el espacio es `%20`.
3. **Codificar la URL entera con encodeURIComponent**: `https://` se vuelve `https%3A%2F%2F` y el enlace deja de funcionar.
4. **Confundir codificación con seguridad**: no lo es. Si el valor va a HTML, el escape correcto es otro (mira el [generador de entidades HTML](../../herramientas/entidades-html/)).

## Cómo codificar y decodificar localmente

Abre el [Codificador de URL](../../herramientas/codificador-url/), pega el texto, elige codificar o decodificar y copia el resultado. El procesamiento ocurre por completo en tu navegador: útil cuando la URL contiene un token, un correo o un parámetro interno.

## Resumen

- Valor de parámetro: `encodeURIComponent`
- URL completa: `encodeURI`
- ¿Recibiste algo codificado? Decodifícalo una sola vez.
