---
lang: es
title: "Grabador de pantalla online: cómo grabar la pantalla con audio sin instalar nada"
description: "Graba la pantalla, una ventana o una pestaña desde el navegador: cuándo funciona el audio, qué formatos salen y consejos para una grabación limpia - sin subir el video a ningún servidor."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["grabador de pantalla", "video", "tutorial", "privacidad"]
---

## El navegador ya puede grabar tu pantalla

Desde la API `getDisplayMedia`, cualquier navegador moderno puede capturar la pantalla, una ventana o una pestaña, sin instalar OBS ni extensiones. Combinada con `MediaRecorder`, la captura se convierte en un archivo de video al momento.

## Audio: la parte que suele fallar

El audio es lo más confuso:

- **Pestaña de Chrome**: se puede capturar el audio de la propia pestaña (ideal para videos, clases, llamadas).
- **Ventana completa**: normalmente solo video.
- **Pantalla completa**: depende del sistema; en Windows suele ser posible compartir el audio del sistema.
- **Micrófono**: este flujo no lo captura; para narrar, graba la voz por separado y únela después.

Si no hay sonido, revisa si marcaste la opción de audio en el selector del navegador al compartir.

## Formatos

El navegador graba en **WebM** (VP8/VP9/Opus) o **MP4** (H.264/AAC) cuando lo soporta. WebM va bien para web y YouTube; si necesitas MP4 para editar, conviértelo con el [Compresor de Medios](../../herramientas/comprimir-multimedia/) o con FFmpeg.

## Consejos para una grabación limpia

1. **Cierra notificaciones** y pestañas con información sensible: aparecen en el video.
2. Graba como máximo en **1080p**: resoluciones mayores pesan en el procesamiento en tiempo real.
3. Si puedes, comparte la **pestaña** en vez de toda la pantalla: menos distracción y audio más fácil.
4. Haz una prueba de 10 segundos antes de grabar algo importante.

## Cuando el navegador no basta

Para grabaciones largas, varias fuentes de audio, edición o cámara junto a la pantalla, una app dedicada (OBS, por ejemplo) es mejor. Para tutoriales cortos, demos y feedback, el navegador alcanza.

Abre el [Grabador de Pantalla](../../herramientas/grabador-pantalla/): el video se genera en tu computadora y solo tú decides qué hacer con él.
