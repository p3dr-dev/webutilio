---
lang: es
title: "Conversión de unidades: factores exactos, temperatura y la confusión GB × GiB"
description: "Por qué una milla son 1609,344 m, cómo convertir temperatura sin olvidar el desplazamiento y cuándo 1 GB no son 1024 MB - con el conversor local de SLIT.IO."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["conversor", "unidades", "medidas", "utilidad"]
---

## Factores exactos, no aproximaciones

Muchas unidades tienen definición exacta por acuerdo internacional; el valor no está redondeado:

| Conversión | Factor exacto |
|------------|---------------|
| 1 pulgada | 2,54 cm |
| 1 pie | 0,3048 m |
| 1 milla | 1609,344 m |
| 1 libra | 0,45359237 kg |
| 1 milla náutica | 1852 m |

Usar factores aproximados acumula error: convertir 100 millas con 1,6 en vez de 1,609344 ya da 0,9 km de diferencia. El [Convertidor de Unidades](../../herramientas/convertidor-unidades/) usa los factores exactos y solo redondea al mostrar.

## La temperatura es distinta

Longitud y masa son proporcionales: basta multiplicar. La temperatura no:

- `°F = °C × 9/5 + 32`
- `K = °C + 273,15`

El `+ 32` es un desplazamiento. Por eso 20 °C no es "el doble de cálido" que 10 °C, y una regla de tres simple da respuestas incorrectas.

## GB × GiB: ¿quién tiene razón?

- **Decimal (SI)**: 1 KB = 1000 B, 1 GB = 1000 MB. Lo usan fabricantes de discos y redes.
- **Binario**: 1 KiB = 1024 B, 1 GiB = 1024 MiB. Lo usa Windows (que muestra "GB" para lo que es GiB) y algunos sistemas.

Por eso un "pendrive de 16 GB" aparece como ~14,9 GiB en Windows: el número es el mismo, la unidad cambia. El conversor ofrece ambas escalas para comparar.

## Otras categorías útiles

Área (m², hectáreas, acres), volumen (litros, galones, tazas), velocidad (km/h, mph, nudos), tiempo y datos digitales.

Abre el [Convertidor de Unidades](../../herramientas/convertidor-unidades/): el cálculo ocurre en tu navegador, sin enviar nada a servidores.
