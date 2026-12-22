---
lang: es
title: "Tabla Markdown: Cómo Crear (y Convertir CSV) Sin Romper el Diseño"
description: "Entiende la sintaxis de tabla de GitHub Flavored Markdown, la alineación por columnas, los errores que rompen la tabla y cómo convertir CSV/TSV en tabla en segundos."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["markdown", "tabla", "csv", "documentación", "desarrollador"]
---

## Tabla en Markdown: lo básico

El Markdown original no tenía tablas - llegaron con **GitHub Flavored Markdown (GFM)** y hoy funcionan en README, issues, wikis, Notion, Obsidian y la mayoría de editores.

```md
| Nombre | Edad |
| --- | --- |
| Ana | 30 |
| Bruno | 25 |
```

Reglas esenciales:

- La **segunda línea** es obligatoria y define las columnas (`---`).
- Los pipes delimitan celdas; la primera línea es el encabezado.
- No hace falta alinear los pipes visualmente - solo ayuda a leer el código.

## Alineación por columna

```md
| Izquierda | Centro | Derecha |
| :-- | :-: | --: |
| a | b | c |
```

Dos puntos al inicio alinean a la izquierda, al final a la derecha, en ambos lados al centro.

## Los errores que rompen la tabla

### Pipe dentro del texto

Una celda con `|` crea una columna falsa. Escápala con barra invertida: `a\|b`.

### Número de columnas inconsistente

Filas con más o menos celdas que el encabezado rompen el render en muchos editores. Complétalas con vacíos.

### Línea sin el separador

Si la segunda línea no tiene `---`, el Markdown no reconoce la tabla.

### Línea en blanco en el medio

Termina la tabla - el resto se vuelve párrafo.

### Salto de línea dentro de la celda

No existe: conviértelo en espacio o usa `<br>` (HTML).

## Convirtiendo CSV en tabla

1. Abre el [Generador de Tabla Markdown](../../herramientas/generador-tabla-markdown/).
2. Pega el CSV (o TSV, o texto separado por `;`).
3. Elige el delimitador y la alineación.
4. Copia la tabla generada.

La herramienta normaliza columnas distintas, escapa pipes y acepta datos con acento - todo en el navegador.

## Cuándo NO usar tabla Markdown

- Contenido con muchas columnas: se vuelve ilegible en el celular.
- Celdas largas con listas o código.
- Datos que necesitan orden/filtro: usa HTML o planilla.

## Paso a paso manual

1. Pega el CSV en un editor.
2. Reemplaza el delimitador por ` | `.
3. Envuelve cada línea con `|` al inicio y al final.
4. Inserta `| --- | --- |` tras el encabezado.

Funciona para tablas pequeñas - para grandes, la herramienta evita errores de escape.

## Preguntas frecuentes

### ¿Funciona en GitHub y GitLab?
Sí, ambos soportan GFM.

### ¿Puedo usar HTML dentro de la celda?
Sí: `<br>`, `<b>`, `<code>` funcionan en muchos renderizadores.

### ¿La tabla necesita espacios alrededor de los pipes?
No es obligatorio, pero mejora mucho la lectura del código.

## Conclusión

La tabla Markdown es ideal para datos cortos y alineados - siempre que los pipes estén escapados y las columnas sean consistentes. Usa el [Generador de Tabla Markdown](../../herramientas/generador-tabla-markdown/) para convertir CSV sin dolor.