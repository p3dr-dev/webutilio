---
lang: es
title: "Base64: Qué Es, Cuándo Usarlo (y Cuándo No)"
description: "Base64 no es cifrado. Entiende qué es la codificación Base64, para qué sirve de verdad (JSON, data URLs, adjuntos, JWT), los errores comunes y cómo codificar/decodificar localmente."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["base64", "codificación", "seguridad", "desarrollador"]
---

## ¿Qué es Base64?

Base64 es una **codificación** que representa datos binarios usando solo 64 caracteres seguros para texto: `A-Z`, `a-z`, `0-9`, `+` y `/` (con padding `=`). Existe para transportar bytes por sistemas que solo aceptan texto.

El contenido no cambia: al decodificar vuelven exactamente los bytes originales. Es una conversión de formato, como escribir un número en otra base.

## Base64 NO es cifrado

Es el error más común: Base64 parece revuelto, pero cualquiera lo decodifica en segundos. Nunca uses Base64 para esconder una contraseña, token o dato sensible. Si necesitas secreto, usa cifrado real (AES-256, por ejemplo en el Cifrador de Archivos).

## Para qué sirve de verdad

- **JSON y APIs**: enviar bytes (imagen, PDF, certificado) dentro de texto JSON.
- **Data URLs**: `data:image/png;base64,...` embebido en HTML/CSS.
- **Correo (MIME)**: los adjuntos viajan en Base64.
- **JWT**: header y payload son Base64URL (variante con `-` y `_`, sin padding).
- **Basic Auth**: `usuario:contraseña` codificado - siempre con HTTPS encima.
- **SVG en línea y certificados** (PEM): el bloque `-----BEGIN CERTIFICATE-----` es Base64 de DER.

## El costo: ~33% más grande

Cada 3 bytes se convierten en 4 caracteres, así que el texto es ~33% mayor que el binario. Para archivos grandes, prefiere enviar el binario directo (multipart) en vez de Base64 dentro de JSON.

## Paso a paso

1. Abre la herramienta [Base64](../../herramientas/base64/).
2. Pega texto o carga un archivo.
3. Elige codificar o decodificar.
4. Copia el resultado.

Todo corre localmente: tus datos no se envían a ningún servidor.

## Errores comunes

- **Decodificar texto que no es Base64**: solo 64 caracteres son válidos; cualquier otro da error.
- **Mezclar variantes**: Base64URL usa `-` y `_`; el padding `=` puede faltar.
- **Caracteres acentuados**: codifica los bytes UTF-8, no una cadena en encoding antiguo.
- **Líneas cortadas**: MIME quiebra cada 76 caracteres; quita los saltos antes de decodificar.

## Conclusión

Base64 sirve para **transportar**, no para proteger. Usa la herramienta [Base64](../../herramientas/base64/) para codificar y decodificar localmente, y recuerda: si el objetivo es seguridad, Base64 no lo resuelve.
