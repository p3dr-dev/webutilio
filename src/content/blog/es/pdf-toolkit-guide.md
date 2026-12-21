---
lang: es
title: "Unir PDF, extraer páginas e imagen a PDF sin subir archivos"
description: "Cómo unir PDFs, extraer rangos de páginas y convertir imágenes a PDF directamente en el navegador, sin subirlos, y qué hacer si el PDF tiene contraseña."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["pdf", "archivos", "privacidad", "utilidad"]
---

## ¿Por qué procesar PDF localmente?

Un PDF suele contener un contrato, un examen, una factura o un currículum: documentos que no deberías enviar al servidor de un sitio desconocido. La buena noticia es que las bibliotecas JavaScript modernas (como pdf-lib) hacen el trabajo pesado dentro del propio navegador.

## Qué puedes hacer

### 1. Unir varios PDFs

Útil para combinar facturas, capítulos, anexos o escaneos. El orden de los archivos en la lista define el orden de las páginas del PDF final.

### 2. Extraer páginas

¿Solo necesitas una parte de un documento grande? Indica el rango, por ejemplo:

- `5` - solo la página 5
- `1-3` - páginas 1 a 3
- `2-3,5,8-10` - combinando rangos y páginas sueltas

El PDF original no se modifica: se genera un archivo nuevo.

### 3. Imágenes a PDF

Fotos y escaneos (JPG/PNG) se convierten en un único PDF, página por página. JPG y PNG conservan la calidad original; otros formatos se convierten antes a PNG.

## PDF protegido con contraseña

Si el archivo pide contraseña, la herramienta puede fallar o producir un resultado corrupto. Abre el PDF en un lector, guarda una copia sin protección (imprimir a PDF también funciona) e inténtalo de nuevo.

## Paso a paso

1. Abre la [Herramienta PDF](../../herramientas/herramienta-pdf/).
2. Elige el modo: unir, extraer páginas o imágenes a PDF.
3. Añade los archivos (o arrástralos).
4. Haz clic en generar y descarga el resultado.

Todo ocurre en tu pestaña: ningún archivo se envía a un servidor.
