---
lang: es
title: "¿Tus Archivos se Envían? Cómo Saber si una Herramienta Online Procesa Localmente"
description: "Lista práctica para descubrir si un sitio procesa tus archivos en el navegador o en un servidor: pestaña Red, prueba offline, límites de tamaño, políticas y señales de alerta."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["privacidad", "herramientas", "seguridad", "procesamiento local"]
---

## ¿Por qué importa?

Cuando envías un PDF, una foto de documento o un JSON con datos de clientes a una herramienta online, pueden pasar dos cosas muy distintas:

- **Procesamiento local**: el archivo se lee y transforma en tu propia pestaña; nada viaja por internet.
- **Procesamiento en servidor**: el archivo se envía, se procesa en otra máquina y vuelve - y puede almacenarse, registrarse o usarse para entrenamiento.

La interfaz es idéntica. La diferencia está entre bastidores, y es tu responsabilidad (o de tu empresa) saberlo.

## Método 1: abre las herramientas de desarrollador

1. Abre la herramienta y pulsa **F12** (o Ctrl+Shift+I).
2. Ve a la pestaña **Red** (Network) y límpiala.
3. Usa la herramienta con un archivo pequeño.
4. Observa peticiones con cuerpo grande (POST/PUT) al dominio del sitio o a otro.

Si ninguna petición carga el contenido de tu archivo, quedó local. Las páginas estáticas también generan peticiones de JS/CSS - lo que importa es el **cuerpo con tu archivo**.

## Método 2: prueba offline

Carga la página, activa el modo avión/desconecta internet e intenta usar la herramienta.

- **Sigue funcionando** → procesamiento local (o ya estaba en caché).
- **Falla de inmediato** → probablemente depende del servidor.

## Método 3: revisa límites y política

- Herramientas con límite pequeño de MB y "inicia sesión" suelen procesar en el servidor.
- ¿La política de privacidad habla de "almacenamiento temporal" o "retención por X días"? Eso indica que el archivo fue enviado.
- Sitios open source permiten revisar el código - la mejor señal posible.

## Método 4: velocidad y tamaño

Procesar 500 MB en tu navegador está limitado por tu memoria y CPU. Si el mismo archivo gigante "se procesa en 2 segundos" con internet lenta, algo ocurrió fuera de tu computadora.

## Señales de alerta

- Barra de progreso de subida proporcional al tamaño del archivo
- "Tu archivo se eliminará en 24h" (si se envió, existe en un servidor)
- La herramienta exige cuenta para archivos grandes
- Ninguna mención al procesamiento en el navegador
- ¿Falla con internet apagado? Entonces era servidor

## Qué hace SLIT.IO

Todas las herramientas de SLIT.IO corren con JavaScript y WebAssembly en tu navegador (Canvas, Web Crypto, FFmpeg.wasm, ONNX). Puedes quedar offline tras la primera carga - es una PWA. No hay subida de archivos para procesar.

## Preguntas frecuentes

### ¿El procesamiento local es siempre más seguro?
Elimina el riesgo de fuga desde el servidor, pero no protege de extensiones maliciosas en tu navegador. Mantén navegador y extensiones bajo control.

### ¿Cómo sé si un sitio guardó mi archivo?
Por la política de privacidad, el comportamiento de la red y la ausencia de subida. Sin subida, no hay nada que guardar en el servidor.

### ¿Las herramientas locales pueden ser más lentas?
En archivos enormes, sí - tu computadora es el límite. A cambio, nada sale de tu dispositivo.

## Conclusión

Antes de enviar documentos sensibles, gasta 30 segundos: red, offline, política. Si la herramienta es local, tus archivos se quedan contigo. Empieza por las [herramientas de SLIT.IO](../../herramientas/), todas locales.