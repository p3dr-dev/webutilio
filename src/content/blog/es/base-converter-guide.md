---
lang: es
title: "Binario, Decimal y Hexadecimal: Cómo Convertir (y Por Qué los Programadores Usan Hex)"
description: "Entiende las bases numéricas, cómo convertir a mano, la relación hex↔binario (4 bits por dígito), por qué el hexadecimal aparece en colores, permisos e IPv6, y los errores más comunes."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["binario", "hexadecimal", "base numérica", "desarrollador", "convertidor"]
---

## Bases: la misma cantidad, escrita distinto

Nuestro sistema decimal es solo una convención: diez símbolos y el valor de cada posición multiplicado por potencias de 10. Cualquier entero mayor que 1 puede ser base:

```
255 (decimal) = 11111111 (binario) = 377 (octal) = ff (hexadecimal)
```

La computadora trabaja en binario (bit = 0 o 1). Octal y hexadecimal existen para que los humanos escriban binario de forma corta.

## La relación mágica hex ↔ binario

Cada dígito hexadecimal vale exactamente **4 bits**:

```
f    = 1111
a    = 1010
0xff = 1111 1111 = 255
```

Igual: cada dígito octal vale 3 bits. Por eso hex es el formato natural para bytes: **2 dígitos = 1 byte**.

## Dónde aparece el hexadecimal

- **Colores CSS**: `#8B5CF6` = tres bytes (R, G, B)
- **Permisos de archivo en Unix**: `755`
- **Direcciones IPv6**: `2001:db8::1`
- **Dirección MAC**: `00:1A:2B:3C:4D:5E`
- **Volcados de memoria y depuración**
- **Identificadores de hash**: SHA-256 en 64 dígitos hex

## Convirtiendo a mano

**Decimal → binario**: divide por 2, anota los restos de abajo hacia arriba.

```
13 / 2 = 6 resto 1
 6 / 2 = 3 resto 0
 3 / 2 = 1 resto 1
 1 / 2 = 0 resto 1
13 = 1101
```

**Binario → hex**: agrupa de 4 en 4 bits desde la derecha.

```
1101 0110 = d6
```

## Errores comunes

- **Confundir prefijo con número**: `0x` (hex), `0b` (binario), `0o` (octal) son convenciones del lenguaje. `010` en JavaScript antiguo era octal; hoy es 10.
- **Cero a la izquierda**: `0010` no es "diez en binario" - es 2.
- **Bit x byte**: 8 bits = 1 byte. "20 Mbps" de internet son 20 megabits por segundo ≈ 2,5 MB/s.
- **Números negativos**: complemento a dos no es "solo un signo".
- **Desbordamiento de precisión**: números por encima de 2^53 pierden precisión en JavaScript (`Number`); usa BigInt.

## Paso a paso

1. Abre el [Convertidor de Bases](../../herramientas/convertidor-bases/).
2. Pega el número.
3. Elige la base de entrada.
4. Mira binario, octal, decimal y hexadecimal de una vez.

Todo corre en tu navegador, con BigInt (sin límite de 32/64 bits).

## Preguntas frecuentes

### ¿Qué base usa la computadora?
Binario internamente; hex y octal son atajos legibles.

### ¿Hex distingue mayúsculas?
No: `ff` y `FF` son el mismo valor.

### ¿Cómo convierto un número gigante?
Usa el convertidor (BigInt) - las calculadoras comunes pierden precisión por encima de 2^53.

## Conclusión

Entender bases es entender cómo la computadora representa datos. Usa el [Convertidor de Bases](../../herramientas/convertidor-bases/) para comprobar al instante y recuerda: hex no es "otra matemática", es binario escrito de forma compacta.