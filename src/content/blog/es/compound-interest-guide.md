---
lang: es
title: "Interés Compuesto: Fórmula, Ejemplo y Cómo Simularlo en el Navegador"
description: "Entiende la fórmula del interés compuesto (con y sin aportes), convierte la tasa anual en mensual, mira un ejemplo numérico y los errores más comunes en simulaciones de inversión."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["interés compuesto", "inversión", "finanzas", "matemática"]
---

## ¿Qué es el interés compuesto?

El interés compuesto es interés que genera interés. En lugar de calcular siempre sobre el monto inicial, cada período se calcula sobre el **saldo acumulado** - por eso el crecimiento es exponencial, no lineal.

Einstein (de forma apócrifa) lo llamó "la octava maravilla del mundo". La matemática, sin embargo, es simple.

## La fórmula

Sin aportes:

```
M = C × (1 + i)^n
```

- **M**: monto final
- **C**: capital inicial
- **i**: tasa por período (decimal: 1% = 0,01)
- **n**: número de períodos

Con aporte mensual fijo (al final de cada mes):

```
M = C × (1 + i)^n + A × [((1 + i)^n - 1) / i]
```

Donde **A** es el aporte.

## Ejemplo numérico

R$ 1.000 iniciales, 1% al mes, durante 24 meses:

- Sin aporte: M = 1000 × 1,01^24 ≈ **R$ 1.269,73**
- Con aporte de R$ 200/mes: M ≈ 1.269,73 + 200 × [(1,01^24 − 1)/0,01] ≈ **R$ 6.678,05**
- Total invertido: 1.000 + 24 × 200 = **R$ 5.800**
- Intereses ganados: **R$ 878,05**

Fíjate que los intereses crecen más rápido al final - el efecto bola de nieve.

## Tasa anual vs mensual (el error clásico)

Nunca dividas la tasa anual por 12 para obtener la mensual equivalente. La conversión correcta:

```
i_mensual = (1 + i_anual)^(1/12) - 1
```

Ejemplo: 12% al año → (1,12)^(1/12) − 1 ≈ **0,949% al mes** (no 1%).

Dividir por 12 sobreestima el resultado. La [Calculadora de Interés Compuesto](../../herramientas/calculadora-interes-compuesto/) usa tasa mensual - convierte antes.

## Interés nominal no es rendimiento real

Con una inflación anual del 5%, un 12% nominal se vuelve ~6,7% real:

```
real = (1 + nominal) / (1 + inflación) - 1
```

También descuenta impuestos y comisiones antes de comparar inversiones.

## Errores comunes en simulaciones

- **Tasa en la unidad equivocada**: mensual en una fórmula anual (o al revés).
- **Aporte al inicio vs al final del mes**: cambia el resultado (al inicio gana un mes extra).
- **Ignorar impuestos y comisiones**.
- **Confundir porcentaje con punto porcentual**: de 1% a 1,5% es +0,5 puntos porcentuales, no +0,5%.
- **Asumir rendimiento fijo**: las inversiones varían; una simulación es un escenario, no una promesa.

## Paso a paso

1. Abre la [Calculadora de Interés Compuesto](../../herramientas/calculadora-interes-compuesto/).
2. Ingresa el monto inicial y el aporte mensual.
3. Escribe la tasa mensual (%) y el plazo en meses.
4. Compara saldo final, total invertido e intereses ganados en la tabla año a año.

Todo se calcula en tu navegador.

## Conclusión

El interés compuesto es el argumento más fuerte para empezar temprano y no tocar el dinero. Usa la [Calculadora de Interés Compuesto](../../herramientas/calculadora-interes-compuesto/) para probar escenarios - y recuerda que la rentabilidad pasada no garantiza la futura.