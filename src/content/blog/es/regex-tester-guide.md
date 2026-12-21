---
lang: es
title: "Testador de Regex: Cómo Probar Expresiones Regulares Sin Romper Nada"
description: "Aprende a probar regex online con seguridad: flags, anclas, codicia, grupos, trampas de backtracking (ReDoS) y una checklist antes de llevar el patrón al código."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["regex", "expresión regular", "desarrollador", "seguridad"]
---

## ¿Qué es regex?

Una expresión regular es un mini-lenguaje para describir patrones en texto: validar correo, extraer números de un log, renombrar archivos, encontrar fragmentos en código. Casi todo lenguaje la soporta de forma nativa.

El problema: regex es fácil de escribir y difícil de leer. Un testador permite ver el patrón funcionando (o rompiéndose) en casos reales antes de llegar a producción.

## Conceptos que aparecen en toda prueba

- **Flags**: `i` (ignora mayúsculas), `g` (todas las coincidencias), `m` (multilínea), `s` (el punto coincide con salto de línea), `u` (unicode).
- **Anclas**: `^` inicio, `$` fin. Sin ellas, el patrón coincide en medio del texto.
- **Clases**: `[a-z]`, `\d`, `\w`, `\s`.
- **Cuantificadores**: `*` (0+), `+` (1+), `?` (0 o 1), `{2,5}`.
- **Codicioso vs perezoso**: `.*` toma lo máximo posible; `.*?` toma lo mínimo.
- **Grupos**: `(...)` captura, `(?:...)` agrupa sin capturar.

## Paso a paso

1. Abre el [Testador de Regex](../../herramientas/regex-tester/).
2. Escribe el patrón y el texto de prueba.
3. Activa flags y ve las coincidencias y los grupos capturados.

Todo corre en tu navegador - útil cuando el texto probado tiene datos reales que no enviarías a un servidor.

## Errores comunes

### Escapar mal

En código, regex suele ser un string: `"\\d+"` en vez de `\d+`. Eso se convierte en `\\d+` y el patrón deja de funcionar. Prueba el patrón final, no el intermedio.

### Olvidar las anclas

`\d{3}` coincide con "abc123def". Si quieres exactamente tres dígitos, usa `^\d{3}$`.

### El punto no coincide con saltos de línea

Sin el flag `s`, `.` se detiene en `\n`. En textos multilínea eso cambia el resultado.

### Codicia

`<.*>` sobre `<b>a</b>` coincide con la cadena entera. Usa `<.*?>` o una clase negada `<[^>]+>`.

## Seguridad: cuidado con ReDoS

Algunos patrones tienen backtracking exponencial. `(a+)+$` sobre una secuencia larga de `a` puede colgar el proceso - un ataque conocido como ReDoS. En un servidor eso se vuelve denegación de servicio.

Consejos:
- Evita grupos anidados con cuantificadores.
- Prefiere clases explícitas a `.*`.
- Limita el tamaño de la entrada antes de aplicar regex.
- En sistemas críticos, usa motores sin backtracking (RE2, Rust regex).

## ¿Validar correo con regex?

Un regex simple cubre la mayoría de casos (`^[^@\s]+@[^@\s]+\.[^@\s]+$`), pero el RFC del correo es absurdamente complejo. Valida la forma básica y confirma con un correo enviado - no intentes demostrar lo imposible con regex.

## Checklist antes de usar el patrón

1. Prueba casos válidos, inválidos y límites (cadena vacía, unicode, muy larga).
2. Confirma flags en el entorno real (JavaScript, Python, Go y PHP difieren).
3. Usa anclas.
4. Piensa en la peor entrada posible (ReDoS).
5. Deja un caso de prueba automatizado en tu código.

## Conclusión

Prueba antes de confiar. El [Testador de Regex](../../herramientas/regex-tester/) muestra coincidencias, grupos y flags localmente - y la checklist anterior evita los errores que solo aparecen en producción.