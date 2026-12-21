---
lang: es
title: "Base64: qué es, cuándo usarlo (y cuándo evitarlo)"
description: "Base64 no es cifrado. Entiende qué es la codificación Base64, para qué sirve de verdad (JSON, data URLs, adjuntos, JWT), los errores comunes y cómo codificar/decodificar localmente."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["base64", "codificación", "seguridad", "desarrollador"]
---

## ¿Qué es Base64?

Base64 es una **codificación** que representa datos binarios usando solo 64 caracteres seguros para texto: `A-Z`, `a-z`, `0-9`, `+` y `/` (con `=` de relleno). Existe para transportar bytes en sistemas que solo aceptan texto.

El contenido no cambia: decodificar devuelve exactamente los bytes originales. Es una conversión de formato, como escribir un número en otra base.

## Base64 NO es cifrado

Es el error más común: Base64 parece revuelto, pero cualquiera lo decodifica en segundos. Nunca uses Base64 para esconder una contraseña, un token o un dato sensible. Si necesitas secreto, usa cifrado real (AES-256, por ejemplo en el Cifrador de Archivos).

## Para qué sirve de verdad

- **JSON y APIs**: enviar bytes (imagen, PDF, certificado) dentro de un texto JSON.
- **Data URLs**: `data:image/png;base64,...` embebido en HTML/CSS.
- **Correo (MIME)**: los adjuntos viajan en Base64.
- **JWT**: cabecera y payload son Base64URL (variante con `-` y `_`, sin relleno).
- **Basic Auth**: `usuario:contraseña` codificado - siempre con HTTPS encima.
- **SVG inline y certificados** (PEM): `-----BEGIN CERTIFICATE-----` es Base64 de DER.

## El costo: ~33% más grande

Cada 3 bytes se convierten en 4 caracteres, así que el texto queda cerca de 33% más grande que el binario. En archivos grandes, conviene enviar el binario directo (multipart) en lugar de Base64 en JSON.

## Paso a paso

1. Abre la herramienta [Base64](../../herramientas/base64/).
2. Pega el texto o carga el archivo.
3. Elige codificar o decodificar.
4. Copia el resultado.

Todo corre localmente: tus datos no se envían a ningún servidor.

## Errores comunes

- **Decodificar texto que no es Base64**: solo 64 caracteres son válidos; cualquier otro genera error.
- **Confundir variantes**: Base64URL usa `-` y `_`; el relleno `=` puede faltar.
- **Caracteres con tilde**: codifica los bytes en UTF-8, no la cadena en un encoding antiguo.
- **Líneas cortadas**: MIME usa saltos cada 76 caracteres; elimínalos antes de decodificar.

## Conclusión

Base64 sirve para **transportar**, no para proteger. Usa la herramienta [Base64](../../herramientas/base64/) para codificar y decodificar localmente, y recuerda: si el objetivo es seguridad, Base64 no lo resuelve.
