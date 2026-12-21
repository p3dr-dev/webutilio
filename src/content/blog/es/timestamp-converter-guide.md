---
lang: es
title: "Timestamp Unix: Qué Es y Cómo Convertirlo (Segundos, Milisegundos y Fechas)"
description: "Entiende el epoch Unix, segundos vs milisegundos, UTC vs hora local, ISO 8601, el bug del año 2038 y cómo depurar timestamps de APIs."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["timestamp", "unix", "fecha", "desarrollador"]
---

## ¿Qué es un timestamp Unix?

Un timestamp Unix (epoch) es el número de segundos desde el **1 de enero de 1970, 00:00:00 UTC** - una elección arbitraria que se volvió estándar en sistemas operativos, bases de datos y APIs.

```
1766352000  →  2026-12-21T00:00:00Z
```

Es un número simple, ordenable, independiente de la zona horaria y fácil de guardar. Por eso aparece en `created_at`, logs, JWT (`exp`, `iat`), cookies y bases de datos.

## Segundos vs milisegundos (error n.º 1)

| Lenguaje/entorno | Unidad por defecto |
|---|---|
| Unix, Python (`time.time()`), PHP, JWT | segundos |
| JavaScript (`Date.now()`) | **milisegundos** |

Pasar milisegundos donde la API espera segundos produce una fecha alrededor del año ~55.000. Divide por 1000 (y redondea) al cruzar ecosistemas.

## UTC vs hora local

Un timestamp siempre es UTC - no tiene zona horaria. La zona aparece solo al **formatear** para humanos. `1766352000` es el mismo instante en todo el mundo; la fecha mostrada cambia con la zona (Brasil UTC-3, Alemania UTC+1, etc.).

Buenas prácticas:
- **Guardar** en UTC (timestamp o ISO 8601 con `Z`).
- **Mostrar** convertido a la zona del usuario.
- **Nunca** mezclar una hora "local" con la del servidor.

## ISO 8601: el formato para humanos y máquinas

`2026-12-21T00:00:00Z` es legible, ordenable como texto e inequívoco (la `Z` significa UTC). Es el formato preferido en APIs y logs; `2026-12-21T00:00:00-03:00` indica UTC-3.

## Paso a paso

1. Abre el [Conversor de Timestamp](../../herramientas/convertidor-timestamp/).
2. Pega el timestamp (segundos o milisegundos) o una fecha.
3. Ve la conversión en ambos sentidos, con hora local y UTC.

Todo se calcula en tu navegador.

## Errores comunes al depurar

- **Unidad equivocada** (s × ms): el más frecuente.
- **Zona horaria del servidor**: un `new Date("2026-12-21")` interpretado como local puede convertirse en el día anterior en UTC.
- **Horario de verano**: el offset cambia con la fecha; nunca restes (-3h) a mano, usa una librería de zonas (IANA).
- **Año 2038**: sistemas que guardan segundos en entero de 32 bits con signo desbordan el 19/01/2038. Bases y APIs modernas ya usan 64 bits.
- **Redondeo**: segundos truncados pueden hacer que un `exp` parezca expirado antes de tiempo.

## Conclusión

Los timestamps son simples hasta que alguien cambia segundos por milisegundos. Usa el [Conversor de Timestamp](../../herramientas/convertidor-timestamp/) para revisar ambos lados y estandariza UTC al guardar.
