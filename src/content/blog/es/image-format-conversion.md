---
lang: es
title: "Convertir Imagen: PNG, JPG, WebP, AVIF y SVG - Cuándo Usar Cada Formato"
description: "Guía de los formatos de imagen de la web: transparencia, compresión, vector, animación y los errores clásicos al convertir (JPG a PNG no recupera calidad). Con paso a paso en el navegador."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["imagen", "convertir", "webp", "formatos", "comprimir imagen"]
---

## Los formatos y para qué sirve cada uno

- **JPG/JPEG**: fotos, compresión con pérdida, sin transparencia. Universal y pequeño para fotos.
- **PNG**: transparencia y compresión sin pérdida. Ideal para capturas, logos e íconos.
- **WebP**: formato moderno de Google, admite transparencia y animación, normalmente 25-35% más pequeño que JPG/PNG con calidad equivalente.
- **AVIF**: aún más pequeño que WebP en muchos casos, admite HDR y transparencia; compatibilidad un poco menor.
- **SVG**: vector (formas matemáticas), escalable infinitamente, ideal para logos e íconos; no sirve para fotos.
- **GIF**: animación antigua y pesada; para animaciones prefiere video (MP4/WebM) o WebP animado.

## Convertir no crea calidad

El error más común: convertir un JPG a PNG creyendo que la imagen mejorará. La conversión preserva lo que existe - un JPG ya perdió información en la compresión. Convertir a PNG solo aumenta el archivo sin recuperar detalle.

Reglas:
- JPG → PNG: útil solo cuando necesitas transparencia (que el JPG no tiene) - y aun así el fondo no se vuelve transparente solo.
- PNG → WebP: casi siempre ganas tamaño con transparencia preservada.
- Cualquiera → JPG: pierde transparencia (el fondo queda blanco/negro).
- SVG → PNG: rasteriza al tamaño deseado - útil para usar un logo donde se exige raster.
- PNG → SVG: **no** vectoriza de verdad; solo incrusta la imagen. La vectorización exige una herramienta propia.

## Cuándo convertir

- Hacer imágenes más ligeras para la web (WebP/AVIF).
- Estandarizar un acervo de fotos.
- Generar un ícono raster desde un SVG.
- Necesitar transparencia (PNG/WebP).
- Compatibilidad con un sistema antiguo que solo acepta JPG.

## Paso a paso

1. Abre el [Conversor de Archivos](../../herramientas/convertidor-archivos/).
2. Selecciona la imagen.
3. Elige el formato de salida.
4. Descarga el resultado.

El procesamiento ocurre en el navegador - la imagen no se envía a un servidor.

## Consejos

- Elige el formato **antes** de editar; convertir después es retrabajo.
- Para web, prueba WebP y compara tamaño y nitidez.
- Redimensiona al tamaño de visualización antes de convertir (ver el guía de [redimensionamiento](../image-resizer-guide/)).
- Capturas de pantalla con texto: PNG o WebP sin pérdida, nunca JPG.
- Transparencia: PNG o WebP; JPG la descarta.

## Preguntas frecuentes

### ¿Convertir JPG a PNG mejora la calidad?
No. El PNG no recupera lo que el JPG descartó.

### ¿Mejor formato para fotos en la web?
WebP o AVIF; JPG como fallback universal.

### ¿Mi archivo se envía?
No - la conversión es local en el navegador.

### ¿Se puede convertir SVG a PNG?
Sí, rasterizando al tamaño deseado.

## Conclusión

El formato correcto es parte de la optimización: elige según el uso (foto, logo, transparencia, animación), redimensiona antes y convierte localmente en el [Conversor de Archivos](../../herramientas/convertidor-archivos/).