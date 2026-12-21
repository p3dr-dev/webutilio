---
lang: es
title: "Markdown: Guía de Sintaxis y Cómo Previsualizarlo Online"
description: "Aprende Markdown de lo básico a GitHub Flavored: títulos, listas, enlaces, tablas, código y los errores que rompen el formato. Incluye cómo previsualizar en el navegador."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["markdown", "sintaxis", "documentación", "desarrollador"]
---

## ¿Qué es Markdown?

Markdown es un lenguaje de marcado ligero creado para escribir texto legible **y** formateable. Escribes símbolos simples y el resultado se convierte en HTML: títulos, negrita, listas, enlaces, código.

Es el estándar de facto en READMEs, issues, wikis, notas (Obsidian, Notion), documentación de API (MkDocs, Docusaurus), mensajes (Slack, Discord) y blogs generados desde archivos `.md`.

## Sintaxis esencial

### Títulos

```
# Título 1
## Título 2
### Título 3
```

Hace falta un espacio después del `#`. `#Título` no funciona.

### Énfasis

```
**negrita**
*itálica*
~~tachado~~
```

### Listas

```
- item
- item
  - subitem

1. primero
2. segundo
```

### Enlaces e imágenes

```
[texto del enlace](https://ejemplo.com)
![alt de la imagen](ruta.png)
```

### Código

Usa acentos graves para código inline: `const x = 1`. Para bloques, tres acentos:

```
const suma = (a, b) => a + b;
```

### Cita

```
> texto citado
```

### Tabla (GFM)

```
| Columna | Valor |
|---------|-------|
| A       | 1     |
| B       | 2     |
```

## Markdown estándar vs GitHub Flavored (GFM)

El Markdown original no tenía tablas ni tachado. GFM (usado por GitHub, GitLab y muchos editores) añade:

- tablas
- `~~tachado~~`
- listas de tareas: `- [x] hecho`
- autolinks de URL
- código con resaltado por lenguaje

## Errores comunes

- **Sin espacio después del `#`**: el título no se reconoce.
- **Línea en blanco antes de una lista**: las listas pegadas a párrafos pueden volverse texto.
- **Indentación inconsistente en listas**: los subitems exigen 2 o 4 espacios según el renderizador.
- **Olvidar la línea en blanco entre bloques**: dos párrafos se vuelven uno.
- **HTML crudo mezclado**: muchos renderizadores sanitizan y eliminan etiquetas.
- **Tabla sin la línea separadora** (`|---|---|`): no se convierte en tabla.

## Previsualizar antes de publicar

1. Abre el [Preview Markdown](../../herramientas/vista-markdown/).
2. Pega o escribe el Markdown.
3. Ve el HTML renderizado lado a lado.

Todo se procesa en tu navegador: borradores de README, notas internas y documentación no salen de tu computadora.

## Markdown en el día a día

- README de proyectos
- Pull requests e issues
- Notas personales
- Documentación técnica
- Posts de blog generados desde archivos `.md`

## Preguntas frecuentes

### ¿Necesito instalar algo?
No. Los editores online y el preview de SLIT.IO funcionan en el navegador.

### ¿Markdown acepta HTML?
Muchos renderizadores aceptan HTML parcial, pero por seguridad redes y empresas suelen bloquearlo.

### ¿Cuál es la diferencia entre `.md` y `.mdx`?
`.mdx` permite componentes JSX dentro del Markdown.

## Conclusión

Markdown es simple, pero algunos detalles de espaciado lo cambian todo. Usa el [Preview Markdown](../../herramientas/vista-markdown/) para revisar el resultado antes de publicar.