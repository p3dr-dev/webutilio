---
lang: es
title: "EXIF: Qué Revela tu Foto (GPS, Cámara, Fecha) y Cómo Quitarlo Antes de Compartir"
description: "Toda foto de celular lleva metadatos: ubicación GPS, modelo del aparato, fecha y más. Mira cómo inspeccionar el EXIF localmente y por qué quitarlo antes de publicar."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["exif", "privacidad", "imagen", "fotografía"]
---

## ¿Qué es EXIF?

EXIF (Exchangeable Image File Format) es el bloque de metadatos que cámaras y celulares escriben dentro de archivos JPG, HEIC y TIFF. Describe la captura: modelo del aparato, lente, ISO, apertura, velocidad, fecha/hora y - el más sensible - **coordenadas GPS** cuando la ubicación está activa.

Es el mismo mecanismo que hace que las fotos aparezcan derechas (etiqueta Orientation) aunque los píxeles se hayan guardado de lado.

## Por qué importa para la privacidad

Una foto tomada en casa y enviada por WhatsApp, correo o publicada en un sitio puede llevar:

- **Ubicación exacta** (latitud/longitud) - muchas veces suficiente para deducir tu casa
- **Fecha y hora** de la captura
- **Modelo del celular/cámara** e incluso número de serie
- **Software** usado e historial de edición

Hubo casos públicos de personas que expusieron su dirección al vender artículos online con la foto original. El riesgo es real y silencioso: la imagen parece inofensiva.

## Paso a paso para inspeccionar

1. Abre el [Extractor de EXIF](../../herramientas/extractor-exif/).
2. Selecciona la foto.
3. Lee los campos: aparato, fecha, GPS, orientación, ajustes de cámara.

La lectura ocurre en tu navegador - ninguna foto se envía a un servidor, lo que importa justamente por los datos sensibles.

## Cómo quitar los metadatos

- **En la propia herramienta**: tras inspeccionar, haz clic en **Descargar sin metadatos** - reencoda la imagen y genera una copia sin EXIF/GPS (PNG sigue PNG; otros formatos se vuelven JPG de alta calidad).
- **Antes de compartir**: exporta/reescribe la imagen en un editor (GIMP, Photoshop, Paint.NET, apps de celular). Reencodar suele descartar el EXIF.
- **Redes sociales**: algunas lo quitan, otras no - nunca confíes en eso como garantía.
- **Marketplaces y correo**: trata la foto como si el EXIF fuera público.
- **Mantener orientación**: si la foto gira tras quitar los metadatos, aplica la rotación en el editor antes de exportar.

## Cuándo el EXIF es útil

- Fotógrafos revisan apertura, ISO y lente para aprender de sus propias fotos.
- Pericia y periodismo verifican fecha, cámara y autenticidad.
- Organización de archivo por fecha y lugar.
- Depurar fotos que aparecen giradas.

El problema nunca fue que el EXIF exista; es que viaja con el archivo sin que lo sepas.

## Errores comunes

- Publicar la original con GPS asumiendo que "la red social lo borra".
- Quitar solo el GPS y olvidar fecha/modelo.
- Capturas de pantalla: normalmente sin EXIF de cámara, pero pueden llevar metadatos del sistema.
- HEIC: algunos editores no lo quitan; convierte a JPG y reexporta.

## Conclusión

Inspecciona antes de publicar. Usa el [Extractor de EXIF](../../herramientas/extractor-exif/) para ver exactamente qué revela una foto - y quita los metadatos en un editor antes de compartir.