---
lang: es
title: "Generador de Hash: SHA-256, MD5 y SHA-1 - ¿Cuál Usar?"
description: "Entiende qué es un hash, para qué sirve cada algoritmo (SHA-256, SHA-1, MD5), cuándo siguen siendo útiles y por qué nunca se debe guardar contraseñas con un hash simple."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["hash", "sha-256", "md5", "seguridad", "desarrollador"]
---

## ¿Qué es un hash?

Una función hash transforma cualquier entrada (texto, archivo, contraseña) en una salida de tamaño fijo. SHA-256 siempre produce 64 caracteres hexadecimales, sea la entrada de 1 byte o de 1 GB.

Tres propiedades importan:

- **Determinista**: la misma entrada siempre da el mismo hash.
- **Unidireccional**: no se puede "deshacer" un hash y recuperar la entrada.
- **Sensible**: cambiar un solo bit cambia el resultado por completo (efecto avalancha).

## Para qué se usa el hash en la práctica

- **Verificar integridad**: comparar el hash de una descarga con el publicado detecta corrupción o manipulación.
- **Detectar duplicados**: dos archivos con el mismo hash son (casi con certeza) idénticos.
- **Identidad de contenido en cachés/CDN**: ETags y firmas.
- **Firmar datos**: junto con claves (HMAC, firmas digitales, JWT).
- **Blockchain y git**: los commits se identifican por hashes.

## Comparando los algoritmos

### MD5 (128 bits)

Rápido y astronómicamente roto para seguridad: las colisiones son triviales de producir. Sigue sirviendo para checksums casuales (detectar descarga corrupta), pero nunca para integridad frente a un adversario ni para contraseñas.

### SHA-1 (160 bits)

También roto para colisiones (ataques prácticos desde 2017). Git aún lo usa por compatibilidad histórica. Evítalo en sistemas nuevos.

### SHA-256 (256 bits)

El estándar actual de la familia SHA-2. Seguro para integridad, firmas e identificación. Es la elección por defecto.

### SHA-512

Similar a SHA-256 con salida mayor; útil en contextos específicos, no "más seguro" en la práctica para uso común.

## La trampa: las contraseñas NO se guardan con SHA-256

El hash rápido es genial para archivos y pésimo para contraseñas: las GPU prueban miles de millones de SHA-256 por segundo, y los hashes son deterministas - dos personas con la misma contraseña comparten hash, y las comunes como "123456" son conocidas públicamente.

Para contraseñas usa funciones lentas y con sal: **Argon2id**, **bcrypt** o **scrypt**. Son deliberadamente costosas y únicas por usuario.

## Paso a paso

1. Abre el [Generador de Hash](../../herramientas/generador-hash/).
2. Pega el texto o elige un archivo.
3. Escoge el algoritmo (SHA-256 por defecto).
4. Copia el resultado.

El cálculo es local - ningún dato o archivo se envía a un servidor.

## Cómo verificar una descarga

1. Descarga el archivo y el hash oficial (normalmente en `SHA256SUMS`).
2. Calcula el hash del archivo descargado.
3. Compara carácter por carácter. ¿Diferente? La descarga se corrompió o fue manipulada: descarga de nuevo.

## Conclusión

Usa SHA-256 para integridad, MD5 solo para checksum casual y nunca un hash simple para contraseñas. El [Generador de Hash](../../herramientas/generador-hash/) lo hace todo localmente.
