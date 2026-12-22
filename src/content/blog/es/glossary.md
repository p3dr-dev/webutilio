---
lang: es
title: "Glosario: Formatos de Archivo y Términos que Aparecen en las Herramientas"
description: "De PNG a PBKDF2: un glosario de los formatos, protocolos y términos de seguridad que encuentras en SLIT.IO - con enlaces a la herramienta correcta de cada uno."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["glosario", "formatos", "seguridad", "web", "referencia"]
---

## Imágenes

### JPG/JPEG
Formato de foto con compresión **con pérdida**. Universal, sin transparencia. Excelente para fotografías, malo para texto y capturas.

### PNG
Compresión **sin pérdida** y transparencia. Ideal para logos, íconos y capturas con texto. Suele pesar más que JPG en fotos.

### WebP
Formato moderno con transparencia y animación, normalmente 25-35 % más pequeño que JPG/PNG con calidad equivalente. Conviértelo en el [Conversor de Archivos](../../herramientas/convertidor-archivos/).

### AVIF
Aún más ligero que WebP en muchos casos, con HDR y transparencia. Compatibilidad algo menor.

### SVG
Imagen **vectorial** descrita en XML: escala infinitamente sin perder nitidez. Para logos e íconos; no sirve para fotos.

### HEIC
Formato por defecto del iPhone. Necesita convertirse a JPG/PNG en muchos sistemas.

### EXIF
Metadatos incrustados en fotos: cámara, fecha, **GPS** y más. Inspecciónalos en el [Extractor de EXIF](../../herramientas/extractor-exif/) y quítalos antes de publicar.

### Transparencia (canal alfa)
Capacidad de un píxel de ser parcial o totalmente transparente. Solo formatos como PNG y WebP lo soportan; JPG no.

## Archivos y compresión

### ZIP
El formato de compresión más universal: agrupa y comprime archivos. Créalo en el [Compresor](../../herramientas/comprimir-archivo/) y ábrelo en el [Descompresor](../../herramientas/descomprimir-archivo/).

### TAR
Agrupa archivos **sin** comprimir. Común en backups Linux, a menudo combinado (`.tar.gz`).

### GZ
Compresión gzip, fuerte para texto y logs.

### 7z
Alta tasa de compresión, menor compatibilidad.

### Byte
8 bits. El tamaño de archivo se mide en bytes (KB, MB, GB).

### Bit
La menor unidad de información (0 o 1). La velocidad de internet se mide en **bits** por segundo: 20 Mbps ≈ 2,5 MB/s.

## Texto y datos

### JSON
Formato de datos estructurados por claves y valores. Formatea y valida en el [Formateador de JSON](../../herramientas/formateador-json/).

### CSV
Tabla en texto plano, valores separados por coma (o punto y coma). Ideal para hojas de cálculo e importación.

### Markdown
Lenguaje de marcado ligero usado en READMEs y blogs. Previsualízalo en el [Preview Markdown](../../herramientas/vista-markdown/).

### Base64
Codificación de bytes en texto (¡no es cifrado!). Útil en JSON, data URLs y JWT. Usa la herramienta [Base64](../../herramientas/base64/).

### JWT
JSON Web Token: token firmado en tres partes (header.payload.signature). Decodifícalo en el [JWT Decoder](../../herramientas/jwt-decoder/) - decodificar no es verificar.

### Hash
"Huella digital" de datos (SHA-256, MD5...), usada para integridad. Genera en el [Generador de Hash](../../herramientas/generador-hash/).

### Regex
Expresión regular: patrón para buscar/validar texto. Prueba en el [Testador de Regex](../../herramientas/regex-tester/).

### UTF-8
Codificación de texto que representa acentos y emojis. Es el estándar de la web.

## Seguridad

### Cifrado simétrico
La misma clave cifra y descifra (ej.: AES). Rápido y usado en archivos.

### AES-256
Cifra simétrica de 256 bits, uno de los estándares más usados. Pruébala en el [Cifrador de Archivos](../../herramientas/cifrar-archivo/).

### AES-GCM
Modo de operación que cifra **y** detecta alteraciones (autenticado).

### PBKDF2
Función que convierte lentamente una contraseña en clave de cifrado, resistiendo la fuerza bruta. Usa una **sal**.

### Sal (salt)
Valor aleatorio por archivo/usuario que impide tablas precalculadas y hace que la misma contraseña genere claves distintas.

### IV
Vector de inicialización: valor aleatorio que garantiza que el mismo contenido cifrado dos veces no produzca el mismo resultado.

### Hash de contraseña
Para contraseñas usa funciones **lentas** (Argon2id, bcrypt, scrypt), nunca SHA-256 simple.

## Web y PWA

### PWA
Progressive Web App: sitio instalable, con ícono, ventana propia y uso offline. Instala SLIT.IO como app en el celular o la computadora.

### Service Worker
Script en segundo plano que guarda los archivos para funcionar offline.

### WebAssembly (WASM)
Binario ejecutado en el navegador a alta velocidad, usado por herramientas como FFmpeg.wasm.

### Canvas
Área de dibujo del navegador usada para recortar, redimensionar y convertir imágenes.

### Web Crypto API
API nativa de criptografía del navegador, usada en el Cifrador y el Generador de Hash.

## Finanzas y medidas

### Interés compuesto
Intereses que rinden sobre intereses acumulados. Simula en la [Calculadora de Interés Compuesto](../../herramientas/calculadora-interes-compuesto/).

### Tabla Price
Sistema de cuotas fijas en financiamientos.

### SAC
Sistema de amortización constante: cuotas decrecientes y menos intereses totales.

### IMC
Índice de masa corporal (peso/altura²): tamizaje, no diagnóstico. Calcula en la [Calculadora de IMC](../../herramientas/calculadora-imc/).

### Bitrate
Cantidad de datos por segundo en video/audio: el principal factor del tamaño final.

## Conclusión

Tener este glosario a mano ayuda a descifrar cualquier extensión o término que aparezca en las herramientas. ¿Falta alguno? El [hub de herramientas](../../herramientas/) tiene el resto.