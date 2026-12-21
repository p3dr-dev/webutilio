---
lang: es
title: "Colores HEX, RGB y HSL: Cómo Convertir y Elegir Paletas"
description: "Entiende los modelos de color usados en CSS y diseño, cómo convertir HEX a RGB y HSL, cuándo usar cada uno, contraste accesible y consejos para paletas consistentes."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["color", "diseño", "css", "accesibilidad"]
---

## ¿Por qué hay varios formatos de color?

Un color en pantalla es una mezcla de luz roja, verde y azul (RGB). Los formatos son solo formas distintas de escribir la misma mezcla:

- **HEX** (`#8B5CF6`): compacto, el estándar en CSS y herramientas de diseño.
- **RGB** (`rgb(139, 92, 246)`): directo, útil cuando trabajas con canales.
- **HSL** (`hsl(258, 90%, 66%)`): matiz, saturación y luminosidad - el más intuitivo para ajustar un color.
- **OKLCH** (`oklch(0.66 0.18 290)`): moderno, perceptualmente uniforme; cada vez más usado en design systems modernos.

## HEX vs RGB: conversión

HEX es RGB en hexadecimal, dos dígitos por canal:

```
#8B5CF6  ->  R: 8B (139)  G: 5C (92)  B: F6 (246)
```

`#FFF` es la forma corta de `#FFFFFF` (cada dígito se duplica). El canal extra opcional es el alfa: `#8B5CF680` es 50% de opacidad.

## Cuándo usar HSL

HSL separa lo que el ojo entiende: `hsl(258, 90%, 66%)` es "violeta, muy saturado, claro". Ajustar la luminosidad para generar hover, disabled o versiones más claras del mismo color se vuelve trivial:

- Base: `hsl(258, 90%, 66%)`
- Hover: `hsl(258, 90%, 58%)` (más oscuro)
- Fondo suave: `hsl(258, 90%, 96%)`

Para generar escalas a partir de un color de marca, es el camino más rápido.

## Contraste y accesibilidad

Un color bonito no es un color legible. El WCAG define mínimos de contraste entre texto y fondo:

- **4,5:1** para texto normal (AA)
- **3:1** para texto grande y componentes de interfaz
- **7:1** para AAA

Ejemplo práctico: texto blanco sobre amarillo claro falla feo. Antes de publicar, calcula el contraste (hay muchos verificadores online) y ten en cuenta el daltonismo - nunca uses el color como único indicador de estado (error/éxito también necesitan ícono o texto).

## Paso a paso con el selector

1. Abre el [Selector de Color](../../herramientas/selector-color/).
2. Elige un color visualmente o escribe un valor HEX/RGB/HSL.
3. Copia el valor en el formato que usa tu CSS.

El procesamiento es local - nada sale del navegador.

## Consejos para paletas consistentes

- Elige **1 color primario**, 1 neutro dominante y 1 de acento.
- Genera variaciones en HSL (mismo matiz, luminosidades distintas).
- Verifica el contraste antes de enamorarte de la combinación.
- Reutiliza tokens (`--color-primary`, `--color-muted`) en vez de esparcir HEX por el código.
- Prueba en modo claro y oscuro - el mismo color cambia de percepción sobre fondo oscuro.
- Evita más de 3 colores "fuertes" compitiendo.

## Errores comunes

- Usar gris puro para texto sobre fondo de color (parece "sucio").
- Elegir color por nombre ("azul") en vez del valor exacto.
- Ignorar estados de hover/focus.
- Usar opacidad baja para texto (el contraste baja).
- No documentar la paleta.

## Conclusión

HEX, RGB y HSL describen el mismo color - elige el formato según la tarea: HEX para escribir, HSL para ajustar, RGB cuando necesites los canales. Usa el [Selector de Color](../../herramientas/selector-color/) para convertir y comprobar valores en el navegador.