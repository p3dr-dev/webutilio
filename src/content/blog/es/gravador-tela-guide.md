---
lang: es
title: "Grabador de pantalla online: cómo grabar tu pantalla con audio sin instalar nada"
description: "Graba tu pantalla, una ventana o una pestaña directo en el navegador: cuándo funciona el audio, qué formatos salen y consejos para una grabación limpia - sin subir el video a ningún lado."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["grabador de pantalla", "video", "tutorial", "privacidad"]
---

## El navegador ya puede grabar tu pantalla

Desde la API `getDisplayMedia`, cualquier navegador moderno puede capturar la pantalla, una ventana o una pestaña - sin OBS ni extensiones. Combinado con `MediaRecorder`, la captura se vuelve un archivo de video al instante.

## Audio: el punto de falla habitual

El audio es la parte confusa:

- **Pestaña de Chrome**: puedes capturar el audio de la propia pestaña (ideal para videos, clases, llamadas).
- **Ventana completa**: normalmente solo video.
- **Pantalla entera**: depende del sistema - en Windows compartir el audio del sistema suele ser posible.
- **Micrófono**: este flujo no lo captura; para narrar, graba la voz aparte y combina después.

Si no hay sonido, revisa si marcaste la opción de audio en el selector del navegador al compartir.

## Formatos

El navegador graba **WebM** (VP8/VP9/Opus) o **MP4** (H.264/AAC) cuando lo soporta. WebM va bien para la web y YouTube; si necesitas MP4 para editar, conviértelo después con el [Compresor de Multimedia](../../herramientas/comprimir-multimedia/) o FFmpeg.

## Consejos para una grabación limpia

1. **Cierra notificaciones** y pestañas con información sensible - aparecen en el video.
2. Graba a **1080p como máximo**: resoluciones mayores sobrecargan el procesamiento en tiempo real.
3. Cuando puedas, comparte la **pestaña** en vez de toda la pantalla: menos distracciones y audio más fácil.
4. Haz una prueba de 10 segundos antes de grabar algo importante.

## Cuando el navegador no basta

Para grabaciones largas, múltiples fuentes de audio, edición o cámara junto a la pantalla, una app dedicada (OBS, por ejemplo) es mejor. Para tutoriales cortos, demos y feedback, el navegador alcanza.

Abre el [Grabador de Pantalla](../../herramientas/grabador-pantalla/): el video se produce en tu computadora y solo tú decides qué hacer con él.