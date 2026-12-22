---
lang: es
title: "Recortar Imagen: Proporciones, Píxeles y Por Qué Hacerlo en el Navegador"
description: "Cómo recortar fotos con precisión, cuándo bloquear una proporción (1:1, 16:9), qué pasa con la calidad al exportar PNG, JPEG o WebP y por qué procesar localmente importa."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["imagen", "recortar", "foto", "privacidad"]
---

## Recortar no es redimensionar

- **Recortar** toma una parte de la imagen y descarta el resto - los píxeles restantes quedan intactos.
- **Redimensionar** remuestrea toda la imagen a nuevas dimensiones - puede difuminar detalles.

Si quieres encuadrar un rostro, quitar bordes o aislar un detalle, recorta. Si quieres un archivo menor conservando todo, usa el [Redimensionador de Imagen](../../herramientas/redimensionar-imagen/).

## Cuándo bloquear una proporción

Las proporciones bloqueadas evitan retrabajo:

| Proporción | Uso común |
|-------|------------|
| 1:1 | foto de perfil, Instagram, marketplaces |
| 4:3 / 3:2 | fotos de cámara, diapositivas |
| 16:9 | portadas de video, banners |
| 9:16 | stories, reels, TikTok |

Con "Libre", defines ancho y alto por separado - práctico para diagramas y capturas.

## Calidad: PNG, JPEG o WebP

- **PNG**: sin pérdida, ideal para capturas, logos y transparencia. Archivo más grande.
- **JPEG**: más pequeño, pero reencoda - usa calidad alta (90%+) para evitar difuminado.
- **WebP**: más pequeño que JPEG con la misma calidad percibida; excelente para web.

El recorte en sí no pierde nada: el área elegida se copia en su resolución original. La pérdida solo viene al reencodar en formatos con pérdida.

## Coordenadas en píxeles

Las herramientas serias muestran X, Y, ancho y alto en píxeles de la imagen original - no en píxeles de pantalla. Eso hace los recortes reproducibles (ej.: `x=320, y=180, width=800, height=800`) y permite reutilizar el mismo encuadre entre proyectos.

## Por qué en el navegador

Fotos de documentos, capturas de chat, exámenes médicos: imágenes que no quieres mandar al servidor de un sitio cualquiera. El recorte en Canvas ocurre en tu máquina.

Abre el [Recortador de Imagen](../../herramientas/recortar-imagen/) y pruébalo.