---
lang: es
title: "Cifrar Archivos en el Navegador con AES-256: Guía Práctica"
description: "Cómo proteger archivos sensibles con AES-256-GCM sin enviarlos a un servidor: contraseña fuerte, qué pasa si la olvidas, cuándo usarlo y el paso a paso."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["cifrado", "aes-256", "seguridad", "archivo", "privacidad"]
---

## ¿Por qué cifrar un archivo?

Backup en la nube, un documento con datos de clientes, un contrato, una foto de documento: en algún momento el archivo sale de tu computadora y pasa por servicios de terceros. Cifrar antes de enviar garantiza que, incluso si el archivo se filtra, sea inútil sin la contraseña.

Cifrar no es lo mismo que contraseña de ZIP. Un ZIP con contraseña usa un esquema débil y vulnerable a ataques de diccionario; AES-256-GCM es cifrado autenticado de nivel profesional.

## Cómo lo hace la herramienta

El [Cifrador de Archivos](../../herramientas/cifrar-archivo/) usa la Web Crypto API en tu navegador, dentro de un Web Worker:

1. Genera un **sal** y un **IV** aleatorios para cada archivo.
2. Deriva la clave de tu contraseña con **PBKDF2-SHA-256** (el sal impide tablas precalculadas y hace que la misma contraseña produzca claves distintas).
3. Cifra con **AES-256-GCM**, que oculta los datos y detecta manipulación.

Sal e IV quedan al inicio del archivo `.enc`; sin ellos, ni la contraseña correcta descifra. La contraseña nunca se almacena.

## ¿Qué pasa si olvido la contraseña?

Nada se puede hacer: el archivo es irrecuperable. No es un bug, es lo que hace funcionar el cifrado - nadie, ni siquiera tú, tiene acceso sin la contraseña. Guarda la contraseña en un gestor antes de cifrar.

## Paso a paso

1. Abre el [Cifrador de Archivos](../../herramientas/cifrar-archivo/).
2. Selecciona el archivo.
3. Escribe una contraseña larga (16+ caracteres, idealmente una frase única).
4. Descarga el `.enc` y guárdalo donde quieras.
5. Para restaurar, usa el modo descifrar con la misma contraseña.

Nada se sube: todo el procesamiento ocurre en la pestaña del navegador.

## Cuándo usarlo

- Antes de subir backups/archivos sensibles a Drive, Dropbox, correo o WhatsApp.
- Enviar documentos a alguien por un canal inseguro (manda la contraseña por otro canal).
- Guardar copias locales de documentos con datos personales.
- Archivar cosas que no quieres expuestas si una cuenta es comprometida.

## Consejos de contraseña

- Usa una frase larga y única (`noche-azul-tren-arena-42`), no "123456".
- Nunca reutilices la contraseña de correo o banco.
- Si debes compartir la contraseña, usa un canal distinto del archivo (voz, otro mensajero).

## Limitaciones honestas

- Si el navegador está comprometido (extensión maliciosa), la contraseña puede capturarse mientras escribes.
- El cifrado no sustituye backups: un archivo corrupto sigue corrupto.
- Archivos muy grandes dependen de la memoria del dispositivo.

## Conclusión

Cifrar localmente es una de las mejores relaciones esfuerzo/protección que existen. Usa el [Cifrador de Archivos](../../herramientas/cifrar-archivo/), guarda la contraseña en el gestor y duerme mejor.