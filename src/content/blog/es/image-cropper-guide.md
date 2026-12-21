---
lang: es
title: "Recortar imagen: proporciones, píxeles y por qué hacerlo en el navegador"
description: "Cómo recortar fotos con precisión, cuándo usar proporción fija (1:1, 16:9), qué pasa con la calidad al exportar en PNG, JPEG o WebP y por qué procesar localmente."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["imagen", "recorte", "foto", "privacidad"]
---

## Recortar no es redimensionar

- **Recortar** elige una parte de la imagen y descarta el resto; los píxeles que quedan no cambian.
- **Redimensionar** remuestrea toda la imagen a nuevas dimensiones; puede desenfocar detalles.

Si quieres encuadrar un rostro, quitar bordes o aislar un detalle, recorta. Si quieres un archivo más liviano conservando todo, usa el [Redimensionador de Imagen](../../herramientas/redimensionar-imagen/).

## Cuándo usar proporción fija

Las proporciones bloqueadas evitan retrabajo:

| Proporción | Uso común |
|-----------|-----------|
| 1:1 | foto de perfil, Instagram, marketplaces |
| 4:3 / 3:2 | fotos de cámara, presentaciones |
| 16:9 | portada de video, banner, diapositiva |
| 9:16 | stories, reels, TikTok |

Con `Libre`, ajustas ancho y alto de forma independiente: práctico para diagramas y capturas de pantalla.

## Calidad: PNG, JPEG o WebP

- **PNG**: sin pérdida, ideal para capturas, logos y transparencia. Archivo más grande.
- **JPEG**: más pequeño, pero recodifica; usa calidad alta (90 %+) para no desenfocar.
- **WebP**: más pequeño que JPEG con la misma calidad percibida; excelente para la web.

El recorte en sí no pierde nada: el área elegida se copia a su resolución original. La pérdida solo viene de recodificar en formatos con pérdida.

## Coordenadas en píxeles

Las herramientas serias muestran X, Y, ancho y alto en píxeles de la imagen original, no de la pantalla. Eso permite recortes reproducibles (por ejemplo `x=320, y=180, ancho=800, alto=800`) y reutilizar el mismo encuadre en varios proyectos.

## Por qué en el navegador

Fotos de documentos, capturas de conversaciones, exámenes: imágenes que no quieres mandar al servidor de un sitio cualquiera. El recorte con canvas ocurre en tu máquina.

Abre el [Recortador de Imagen](../../herramientas/recortar-imagen/) y pruébalo.
