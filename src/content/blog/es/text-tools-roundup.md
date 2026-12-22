---
lang: es
title: "Herramientas de Texto Gratis: Contador, JSON, Base64, Diff y Más (Guía)"
description: "Qué herramienta usar para cada tarea de texto: contar palabras, formatear JSON, codificar Base64, comparar textos, probar regex, decodificar JWT y convertir mayúsculas - todo en el navegador."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["herramientas", "texto", "desarrollador", "privacidad", "json"]
---

## ¿Por qué tantas herramientas de texto?

El texto es el formato más común de datos sensibles: logs, tokens, contratos, correos, configuraciones. Las herramientas de texto son pequeñas pero se usan todos los días - y justamente por eso procesarlas localmente importa: nada sale de tu navegador en SLIT.IO.

## Qué herramienta para cada tarea

| Tarea | Herramienta |
|---|---|
| Validar CPF/CNPJ | [abrir](../../herramientas/validador-cpf-cnpj/) |
| Contar palabras, caracteres y tiempo de lectura | [abrir](../../herramientas/contador-palabras/) |
| Formatear/validar JSON | [abrir](../../herramientas/formateador-json/) |
| Codificar/decodificar Base64 | [abrir](../../herramientas/base64/) |
| Comparar dos versiones de un texto | [abrir](../../herramientas/text-diff/) |
| Probar expresiones regulares | [abrir](../../herramientas/regex-tester/) |
| Inspeccionar un JWT | [abrir](../../herramientas/jwt-decoder/) |
| Generar hash (SHA-256, MD5...) | [abrir](../../herramientas/generador-hash/) |
| Convertir mayúsculas/minúsculas y camelCase | [abrir](../../herramientas/convertidor-mayusculas/) |
| Convertir timestamp en fecha | [abrir](../../herramientas/convertidor-timestamp/) |
| Generar texto de relleno | [abrir](../../herramientas/generador-lorem/) |
| Previsualizar Markdown | [abrir](../../herramientas/vista-markdown/) |
| Codificar URL | [abrir](../../herramientas/codificador-url/) |
| Entidades HTML | [abrir](../../herramientas/entidades-html/) |
| Colores (HEX/RGB/HSL) | [abrir](../../herramientas/selector-color/) |

## Flujos útiles

### Depurar un JWT

1. Decodifica el token en el JWT Decoder.
2. Revisa exp (¿expiró?), iss y aud.
3. Recuerda: decodificar no es verificar la firma.

### Limpiar un JSON de API

1. Formatea en el Formateador de JSON.
2. Si el error persiste, compara con la versión anterior en Text Diff.
3. Minifica antes de enviarlo de vuelta.

### Escribir para un límite

1. Redacta en tu editor.
2. Pega en el Contador de Palabras.
3. Ajusta título (60), meta description (155) y el cuerpo.

### Investigar un texto raro

¿Base64 sospechoso? Decodifícalo. ¿Acentos rotos? Prueba entidades HTML. ¿Caracteres invisibles? Compara los dos textos en el diff.

## Privacidad primero

Tokens de acceso, contratos y datos de clientes no deberían pasar por servidores de terceros. Como todas las herramientas de SLIT.IO corren en JavaScript/WebAssembly en el navegador, puedes incluso quedar offline después de abrir la página (el sitio es una PWA).

## Dica: instálalo como app

En el navegador del celular o de la computadora, usa "Instalar aplicación" / "Agregar a pantalla de inicio" para abrir las herramientas como una app, sin tienda.

## Preguntas frecuentes

### ¿Todas son gratis?
Sí, sin registro.

### ¿Mis textos se envían?
No. El procesamiento es local en el navegador.

### ¿Funciona sin conexión?
Después del primer acceso, sí, para la mayoría de las herramientas.

## Conclusión

Ten el kit de texto a mano: empieza por el [hub de herramientas](../../herramientas/) y elige según la tarea. Menos pestañas, menos subidas, menos riesgo.
