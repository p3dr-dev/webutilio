---
lang: es
title: "UUID: Qué Es, Versiones (v4, v7) y Cuándo Usarlo en Bases de Datos"
description: "Entiende el formato UUID, la diferencia entre v4 aleatorio y v7 ordenable por tiempo, riesgos de colisión, uso como clave primaria y por qué v1 puede filtrar datos."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["uuid", "base de datos", "desarrollador", "seguridad"]
---

## ¿Qué es un UUID?

UUID (Universally Unique Identifier) es un identificador de 128 bits escrito como 32 dígitos hexadecimales en cinco grupos:

```
123e4567-e89b-12d3-a456-426614174000
```

La idea es ser único sin coordinación central - dos computadoras offline pueden generar IDs sin riesgo práctico de colisión.

## Las versiones que importan

### UUID v4 (aleatorio)

122 bits aleatorios. El más común: sin significado embebido, ideal para identificadores públicos, claves de API e IDs de recursos. Las colisiones son estadísticamente irrelevantes (como sacar dos veces el mismo grano de arena).

Genera con `crypto.randomUUID()` en el navegador o `uuid.uuid4()` en Python - nunca con `Math.random()`, que no es criptográfico.

### UUID v7 (ordenable por tiempo)

Los primeros 48 bits son un timestamp en milisegundos, seguidos de aleatoriedad. Eso lo hace **ordenable**, lo que importa enormemente en bases de datos: las inserciones caen al final del índice B-tree en vez de dispersas, evitando fragmentación y pérdida de rendimiento.

Si necesitas UUID como clave primaria, **v7 suele ser la mejor elección moderna**.

### UUID v1 (tiempo + MAC)

Incluye la dirección MAC de la máquina y un timestamp. Además de predecible, **puede filtrar información del dispositivo**. Evítalo en identificadores públicos.

## UUID vs auto-increment

| | UUID | Auto-increment |
|---|---|---|
| Unicidad distribuida | sí | depende de la base |
| Tamaño | 16 bytes (36 en texto) | 4-8 bytes |
| Rendimiento de índice | depende de la versión | excelente |
| Seguridad/enumeración | difícil de adivinar | fácil (1, 2, 3...) |
| Fusionar bases | trivial | problemático |

Para IDs expuestos en URL (evitar enumeración), UUID v4/v7 es mejor. Para tablas internas gigantes, un entero o ULID puede ser más eficiente.

## Paso a paso

1. Abre el [Generador de UUID](../../herramientas/generador-uuid/).
2. Elige cuántos IDs necesitas.
3. Copia la lista.

La generación usa aleatoriedad segura del navegador y es local - nada se envía.

## Errores comunes

- Usar `Math.random()` en lugar de `crypto`.
- Truncar el UUID "para que sea más corto" - cada bit eliminado aumenta la probabilidad de colisión.
- Usar v1 en una URL pública.
- Usar v4 como clave primaria en una tabla con millones de inserciones al día (prefiere v7/ULID).

## Conclusión

UUID resuelve la unicidad distribuida. Elige v4 para IDs públicos y v7 para claves primarias. Genéralos en el [Generador de UUID](../../herramientas/generador-uuid/) con aleatoriedad segura.