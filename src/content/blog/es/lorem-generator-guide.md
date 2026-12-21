---
lang: es
title: "Lorem Ipsum: Qué Es y Cómo Generar Texto de Relleno"
description: "De dónde viene el lorem ipsum, por qué se usa en vez de texto legible, cuándo tiene sentido (y cuándo estorba) y cómo generar párrafos, listas y HTML en el navegador."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["lorem ipsum", "placeholder", "diseño", "texto"]
---

## ¿Qué es lorem ipsum?

"Lorem ipsum dolor sit amet..." es un texto derivado de una obra de Cicerón (De Finibus, 45 a.C.), mezclado a lo largo de los siglos por la industria tipográfica. Se volvió el estándar de texto de relleno en diseño, impresión y desarrollo.

## ¿Por qué usar texto "sin sentido"?

El objetivo es justamente no distraer. Cuando evalúas un layout, una fuente o un espaciado, el texto legible hace que el cerebro lea en vez de mirar. El lorem tiene una distribución de letras y palabras parecida a la de un texto real (sin ser idioma alguno), así que el bloque visual se comporta como contenido de verdad.

Sirve para:

- mockups y prototipos de layout
- probar tipografía, espaciado y alineación
- rellenar componentes antes del contenido final
- demostrar grid y responsividad

## Cuándo el lorem estorba

- **Pruebas de UI con contenido real**: títulos largos, números, emojis y nombres de producto rompen layouts que el lorem no rompió.
- **Tests automatizados** que dependen de texto.
- **Contenido final** - obvio, pero pasa.
- **Accesibilidad**: los lectores de pantalla van a anunciar el lorem. Marca bloques puramente decorativos con aria-hidden o usa la prop de placeholder del componente.

Consejo: prueba también con palabras largas (alemán, nombres técnicos) y textos cortos - el lorem por defecto es demasiado generoso.

## Variantes

- **Clásico**: empieza con "Lorem ipsum dolor sit amet".
- **Aleatorio**: mezcla las palabras en cada generación.
- **Por tamaño**: párrafos, palabras, frases, listas.
- **Con markdown/HTML**: sale formateado para pegar en el editor.

## Paso a paso

1. Abre el [Generador de Lorem Ipsum](../../herramientas/generador-lorem/).
2. Elige la cantidad de párrafos (o palabras).
3. Activa la variación aleatoria si quieres evitar repetición.
4. Copia el resultado.

Todo se genera en tu navegador.

## Alternativa: texto realista

Para proyectos en producción, considera usar contenido realista de prueba (datos ficticios pero plausibles: nombres, precios, fechas). Muchos equipos mantienen un archivo de "fixtures" con textos reales por tipo de pantalla. Lorem sirve para explorar lo visual; el contenido realista sirve para validar el producto.

## Preguntas frecuentes

### ¿El lorem tiene derechos de autor?
No - es texto mezclado de dominio público, libre para usar.

### ¿Puedo usarlo en proyectos comerciales?
Sí.

### ¿Importa cuántas palabras?
Sí: si el párrafo real tendrá 300 palabras, prueba con 300, no con 30.

## Conclusión

Lorem ipsum es una herramienta de foco visual, no contenido. Usa el [Generador de Lorem Ipsum](../../herramientas/generador-lorem/) para crear los bloques que necesites - y luego prueba con texto real.