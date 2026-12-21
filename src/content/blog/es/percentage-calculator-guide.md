---
lang: es
title: "Porcentajes: cómo calcular a mano, descuentos y la trampa del aumento seguido de descuento"
description: "Las cuatro fórmulas de porcentaje que resuelven casi todo, por qué +10% y luego -10% no vuelve al valor original y la diferencia entre puntos porcentuales y por ciento."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["porcentaje", "matematica", "calculadora", "finanzas"]
---

## Las cuatro fórmulas que resuelven casi todo

| Pregunta | Fórmula | Ejemplo |
|----------|---------|---------|
| ¿Cuánto es X% de Y? | `(X / 100) × Y` | 20% de 150 = 30 |
| ¿X es qué % de Y? | `(X / Y) × 100` | 30 de 150 = 20% |
| Variación de A a B | `((B - A) / A) × 100` | 150 → 180 = +20% |
| Aplicar X% a Y | `Y × (1 + X/100)` | 200 + 10% = 220 |

El descuento es la última fórmula con X negativo: `200 × (1 - 0,15) = 170`.

## La trampa: +10% y luego −10%

Un producto de 100 sube 10% → 110. Luego baja 10% → 99, no 100.

Cada porcentaje se aplica sobre una base distinta. En multiplicaciones: `1,10 × 0,90 = 0,99`. Por eso los descuentos sucesivos no se suman: 10% + 10% de descuento = `0,9 × 0,9 = 0,81`, es decir, 19% en total, no 20%.

## Puntos porcentuales × por ciento

Una tasa de interés sube de 2% a 3%:

- Subió **1 punto porcentual** (2 → 3).
- Subió **50%** en términos relativos `((3-2)/2)×100`.

Ambas frases son correctas y significan cosas distintas. En noticias y contratos, conviene verificar qué métrica se usa.

## Porcentajes en el día a día

- **Propina**: 10% = valor ÷ 10.
- **Descuento**: multiplica por `(1 - descuento/100)`.
- **Ajuste**: multiplica por `(1 + ajuste/100)`.
- **Interés compuesto**: aplica la fórmula repetidamente (o `(1+i)^n`).

## Haz las cuentas en el navegador

La [Calculadora de Porcentaje](../../herramientas/calculadora-porcentaje/) hace los cuatro cálculos en vivo, acepta coma decimal y nada se envía a servidores.
