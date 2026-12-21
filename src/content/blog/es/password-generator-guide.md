---
lang: es
title: "Generador de Contraseñas: cómo crear contraseñas fuertes (y memorizables) en 2026"
description: "Entiende qué hace fuerte a una contraseña, errores comunes, passphrases memorizables y cómo usar un generador local sin exponer nada."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["generador de contraseñas", "contraseña segura", "seguridad", "2fa", "privacidad"]
---

## ¿Qué hace fuerte a una contraseña?

La fuerza de una contraseña viene de la **entropía**: cuántos intentos necesitaría un atacante para adivinarla. En la práctica depende de dos factores:

- **Longitud** (lo que más importa)
- **Variedad del conjunto de caracteres** (letras, números, símbolos)

Una contraseña de 8 caracteres con símbolos es más débil que una passphrase de 20 caracteres solo con letras. Cada carácter extra multiplica las posibilidades; cada carácter adicional vale más que cualquier símbolo.

## Contraseñas aleatorias x passphrases

**Contraseña aleatoria** (`k9#Qv!2mXp@7Lz`): excelente para cuentas importantes, pero difícil de memorizar. Úsala para contraseñas que vivirán en el gestor.

**Passphrase** (`caballo-bateria-hierba-ventana`): palabras aleatorias concatenadas. Mucho más fácil de memorizar con entropía comparable. Es la mejor opción para la contraseña maestra del gestor o para la única que memorizas.

Lo ideal es usar ambas: passphrase para la maestra, aleatorias para todo lo demás.

## Errores que anulan cualquier contraseña fuerte

- **Reutilizar** la misma contraseña en varios sitios: una filtración compromete todo.
- **Cambiar solo el final** (`Pass123!` → `Pass123@`): los atacantes prueban esas variaciones automáticamente.
- **Usar datos personales**: nombres, fechas, equipos, apodos.
- **Guardarla en notas** o en una planilla del escritorio.
- **No activar 2FA**: contraseña fuerte + segundo factor es la combinación que realmente protege.

## Paso a paso con el generador

1. Abre el [Generador de Contraseñas](../../herramientas/generador-contrasena/).
2. Elige la longitud (16+ para cuentas importantes, 20+ para la maestra).
3. Selecciona los tipos de carácter.
4. Copia y guarda en el gestor de contraseñas.

La generación ocurre en tu navegador con `crypto.getRandomValues`, la fuente de aleatoriedad criptográfica del propio navegador. La contraseña no se envía a ningún servidor y no queda en logs.

## El gestor de contraseñas es parte de la solución

Una contraseña única y fuerte por servicio solo es viable con un gestor. Elige uno de confianza, protégelo con una passphrase larga + 2FA y sincroniza entre dispositivos.

## Tip extra: revisa filtraciones

Después de cambiar contraseñas importantes, comprueba si tus correos aparecen en filtraciones conocidas (haveibeenpwned.com) y prioriza los servicios que más importan: correo, banco, GitHub, Google.

## Conclusión

Contraseña fuerte = longitud + aleatoriedad + exclusividad + 2FA. Usa el [Generador de Contraseñas](../../herramientas/generador-contrasena/) para crear las tuyas localmente y un gestor para no tener que memorizarlas.
