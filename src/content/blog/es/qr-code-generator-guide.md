---
lang: es
title: "Generador de Código QR Gratis: Cómo Crear, Probar y Usar Uno (Guía 2026)"
description: "Crea códigos QR para enlaces, Wi-Fi, tarjetas de contacto y texto directamente en tu navegador. Entiende el tamaño, la corrección de errores y cómo probarlo antes de imprimir."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["código qr", "generador qr", "marketing", "navegador", "wifi"]
---

## ¿Qué lleva un código QR?

Un código QR es solo una forma visual de guardar texto. El lector decodifica los píxeles y devuelve exactamente lo que se codificó: una URL, un teléfono, un texto, una configuración de Wi-Fi. No existe un "código QR mágico": el destino siempre es el contenido incrustado.

Por eso, generar un QR es trivial; lo que importa es **lo que pones dentro**.

## Paso a paso

1. Abre el [Generador de Código QR](../../herramientas/generador-qr/).
2. Pega el texto o la URL.
3. Ajusta el tamaño y el nivel de corrección de errores si hace falta.
4. Descarga la imagen (PNG/SVG) y pruébala con el celular antes de imprimir.

Todo se genera en tu navegador: el enlace nunca pasa por un servidor.

## Qué poner en cada tipo de código QR

- **Enlaces:** usa la URL final, con `https://`, y acórtala si es muy larga. Más texto = código más denso (y difícil de leer).
- **Pix (Brasil):** el QR Pix es un payload EMV específico con checksum CRC16 - el generador del SLIT.IO arma el BR Code correcto en la pestaña Pix.
- **Wi-Fi:** el formato es `WIFI:T:WPA;S:nombreDeLaRed;P:contraseña;;` - práctico para invitados. El generador arma ese payload por ti (pestaña Wi-Fi).
- **Tarjeta de contacto:** `BEGIN:VCARD ... END:VCARD` con nombre, teléfono y correo.
- **Texto:** ideal para notas rápidas y presentaciones.

## Tamaño y corrección de errores

Los códigos QR tienen redundancia incorporada (niveles L, M, Q, H). Cuanto mayor la corrección, más legible queda con suciedad, arañazos o impresión mala, a costa de más densidad.

Reglas prácticas:
- **Pantalla/tarjeta digital:** nivel M es suficiente.
- **Papel impreso, pegatinas, productos:** usa Q o H.
- **Tamaño mínimo:** unos 2×2 cm para escanear a ~30 cm; agranda para carteles.

**El contraste es esencial:** fondo oscuro sobre claro no se escanea. Siempre oscuro sobre claro, con margen blanco alrededor.

## Prueba antes de compartir

Escanea el código con dos celulares distintos y comprueba el destino. Un QR que apunta a un enlace roto es peor que no tener QR.

## Conclusión

Crear códigos QR es gratis y local. Usa el [Generador de Código QR](../../herramientas/generador-qr/), prueba antes de imprimir y recuerda: el contenido incrustado define el resultado.
