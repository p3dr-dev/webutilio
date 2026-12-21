---
lang: es
title: "JSON a CSV: Cómo Convertir (y Cuándo Cada Formato Tiene Sentido)"
description: "Convierte JSON en CSV sin perder datos: arrays de objetos, campos anidados, comillas y comas, acentos y qué hacer cuando el JSON no es tabular. Paso a paso en tu navegador."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["json", "csv", "convertidor", "desarrollador", "datos"]
---

## ¿Por qué convertir JSON a CSV?

JSON es ideal para APIs y estructuras anidadas. CSV es ideal para hojas de cálculo, Excel, Google Sheets, importación en bases de datos y reportes rápidos. Convertir entre ambos es una tarea común cuando recibes JSON de una API y quieres analizarlo en una hoja de cálculo.

## La forma importa: JSON "tabular"

CSV solo representa una tabla (filas y columnas). El JSON ideal para convertir es una **lista de objetos con las mismas claves**:

```json
[
  { "id": 1, "nombre": "Ana", "ciudad": "São Paulo" },
  { "id": 2, "nombre": "Bruno", "ciudad": "Recife" }
]
```

Se convierte en:

```csv
id,nombre,ciudad
1,Ana,São Paulo
2,Bruno,Recife
```

Si el JSON es un único objeto, envuélvelo en una lista (`[{ ... }]`). Si está profundamente anidado, decide qué hacer con los subobjetos antes de convertir.

## Problemas clásicos de la conversión

### Campos anidados

```json
{ "id": 1, "direccion": { "ciudad": "SP", "uf": "SP" } }
```

Opciones: aplanar las claves (`direccion.ciudad`), serializar el subobjeto en una celda o ignorarlo. La herramienta de SLIT.IO aplana los campos para no perder datos.

### Comas y comillas dentro de los valores

Si un valor contiene coma, salto de línea o comillas, el CSV debe envolverlo en comillas dobles y duplicar las comillas internas:

```csv
"...texto, con coma..."
"...comillas ""internas""..."
```

Convertir "a ojo" rompe el archivo. Usa una herramienta que escape correctamente.

### Acentos y encoding

Guarda en UTF-8. Excel en Windows a veces necesita **BOM** para reconocer acentos - si las palabras salen raras, importa vía "Datos > De texto/CSV" eligiendo UTF-8.

### Separador

Excel en algunos idiomas usa `;` como separador; el CSV estándar usa `,`. Muchas herramientas permiten elegir el delimitador.

## Paso a paso

1. Abre el [Conversor de Archivos](../../herramientas/convertidor-archivos/).
2. Carga el archivo JSON (o pega el contenido).
3. Elige CSV como salida.
4. Descárgalo y ábrelo en la hoja de cálculo comprobando el encoding.

Todo ocurre en tu navegador: datos de API, hojas de clientes y reportes no se envían a ningún servidor.

## Cuándo NO convertir

- Estructura profundamente anidada: el CSV pierde la jerarquía.
- Campos con tipos variables (lista dentro de objeto): aplana antes.
- Datos que volverán a la API: conserva JSON.
- Archivos enormes: mejor procesar con código (Node/Python) que con la hoja de cálculo.

## JSON x CSV en una frase

JSON preserva la estructura; CSV preserva la simplicidad. Convierte cuando el destino sea hoja de cálculo o importación tabular, y conserva el JSON como fuente de verdad.

## Preguntas frecuentes

### ¿La conversión pierde datos?
Solo si el JSON tiene estructuras que no caben en columnas - por eso aplanamos campos anidados.

### ¿Funciona con JSON grande de API?
Funciona, limitado por la memoria del navegador.

### ¿Mi archivo se envía?
No, la conversión es local.