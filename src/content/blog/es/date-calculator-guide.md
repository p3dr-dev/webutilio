---
lang: es
title: "Diferencia Entre Fechas: Cómo Calcular Días, Semanas y Edad (Sin Error de Zona Horaria)"
description: "Entiende cómo contar días entre fechas, el efecto de los años bisiestos y meses de 28-31 días, el clásico bug de zona horaria y cómo calcular la edad exacta con seguridad."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["fechas", "diferencia entre fechas", "edad", "calculadora"]
---

## Contar días parece simple, pero no lo es

¿Cuántos días hay entre el 1 y el 31 de enero? 30. ¿Entre el 28 de febrero de 2024 y el 1 de marzo de 2024? 2 (2024 es bisiesto). En 2023, el mismo intervalo daría 1 día.

Los tres villanos de la cuenta de fechas:

- **Meses de tamaños distintos** (28, 29, 30 o 31 días)
- **Años bisiestos** (múltiplos de 4, salvo siglos no múltiplos de 400)
- **Zona horaria** y horario de verano

## El clásico bug de zona horaria

En JavaScript, `new Date('2024-01-01')` se interpreta como **UTC** (para fechas ISO), pero `new Date(2024, 0, 1)` es **hora local**. Mezclar ambos, o usar fechas con hora, puede dar un error de un día entero.

Para diferencias de fechas de calendario, lo correcto es normalizar a UTC a medianoche (es lo que hace SLIT.IO):

```js
const d = new Date(Date.UTC(año, mes - 1, dia));
Math.round((b - a) / 86_400_000); // días
```

## Días corridos vs "años, meses y días"

- **Días corridos**: el total (ej.: 8.844).
- **Descomposición**: "24 años, 2 meses y 14 días" - más legible.

La descomposición requiere cuidado: sumar meses "en el calendario" tiene casos ambiguos (31 de enero + 1 mes = 29 o 28 de febrero?). La regla usada: avanza meses enteros (ajustando al último día del mes cuando el día no existe) y cuenta el resto en días.

## Edad exacta

Para la edad, la misma descomposición con la fecha de hoy como final da años/meses/días. Solo el año de nacimiento no alcanza - quien nació en diciembre puede tener un año menos hasta la fecha exacta.

## Casos de uso

- Plazos de contratos y garantías
- Días hasta un evento o vencimiento
- Edad exacta en formularios y exámenes
- Tiempo de proyecto entre fechas
- Diferencia entre fechas de una hoja de cálculo

## Paso a paso

1. Abre la [Calculadora de Fechas](../../herramientas/calculadora-fechas/).
2. Elige la fecha inicial y la final.
3. Mira el total en días, en semanas y la descomposición en años/meses/días.

Todo se calcula en tu navegador, en UTC (sin error de zona).

## Preguntas frecuentes

### ¿Importa el orden de las fechas?
No - el resultado es siempre positivo.

### ¿Cómo contar días hábiles?
La calculadora muestra los días hábiles (lunes a viernes) entre las fechas. No descuenta feriados - para eso, usa el calendario oficial.

### ¿Se consideran años bisiestos?
Sí, es una de las razones por las que la cuenta tiene un 29 de febrero.

## Conclusión

La diferencia entre fechas exige cuidado con bisiestos, tamaños de mes y zona horaria. Usa la [Calculadora de Fechas](../../herramientas/calculadora-fechas/) para el número correcto en segundos.