---
lang: es
title: "Comparar JSON: Cómo Encontrar la Diferencia Entre Dos Documentos"
description: "Aprende a comparar JSON estructuralmente: por qué el orden de las claves no importa, cómo aparecen los arrays en el diff, los falsos positivos clásicos y el flujo para revisar respuestas de API."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["json", "diff", "api", "desarrollador"]
---

## Por qué comparar JSON como texto no funciona

Un mismo JSON puede escribirse de varias formas:

```json
{"a": 1, "b": 2}
{"b": 2, "a": 1}
```

Son el **mismo documento** semánticamente, pero una comparación textual (diff de líneas) marcaría todo como diferente. También hay diferencias de formato: espacios, indentación, saltos.

Comparar estructuralmente significa recorrer los **caminos** (claves e índices) y comparar el valor en cada uno.

## Cómo funciona el diff de JSON

1. Cada documento se aplana en pares camino → valor (`user.address.city` = "SP").
2. Caminos solo en el original son **eliminados**.
3. Caminos solo en la versión nueva son **añadidos**.
4. Caminos en ambos con valor distinto son **modificados**.
5. Los arrays usan índices numéricos: `list.0`, `list.1`.

## Falsos positivos clásicos

- **1 vs 1.0**: en JSON ambos son el número 1, pero algunos comparadores de texto los muestran distintos.
- **null vs ausente**: `{"a": null}` y `{}` no son iguales - el campo existe con valor nulo en uno y no existe en el otro.
- **Orden de arrays**: [1, 2] y [2, 1] son diferentes - los arrays están ordenados.
- **Claves duplicadas**: un JSON con dos claves iguales conserva solo la última; los validadores pueden avisar.
- **Tipos**: "1" (string) y 1 (número) son diferentes.

## Paso a paso

1. Abre el [Comparador de JSON](../../herramientas/comparador-json/).
2. Pega el documento original a la izquierda y la versión nueva a la derecha.
3. Si hay error de sintaxis, aparece bajo el campo - corrígelo.
4. Lee la lista de diferencias: cada ítem muestra el tipo (añadido/eliminado/modificado), el camino y los valores.

Todo corre en el navegador - respuestas de API con tokens o datos de clientes no se envían a servidor.

## Casos de uso

- Revisar una respuesta de API antes y después de un deploy.
- Ver qué cambió en un archivo de configuración.
- Validar que una migración conservó los campos.
- Depurar webhooks y payloads.
- Comparar dos entornos (`staging` x `production`) sin exponer secretos.

## Consejos

- Formatea ambos lados antes de comparar.
- Ignora mentalmente campos volátiles (timestamp, requestId) - o quítalos antes.
- En documentos enormes, compara por secciones (un objeto raíz a la vez).
- Si el diff está vacío, los documentos son iguales - aunque el texto no sea idéntico.

## Preguntas frecuentes

### ¿El diff muestra el JSON completo?
No - muestra solo los caminos que cambiaron, mucho más legible.

### ¿Funciona con arrays grandes?
Funciona: cada posición se vuelve un camino numerado, así los cambios de tamaño aparecen como eliminados/añadidos.

### ¿Claves con caracteres especiales (puntos) rompen el camino?
El camino es solo una etiqueta legible; el valor mostrado al lado resuelve la ambigüedad.

## Conclusión

Comparar JSON es una tarea diaria de quien integra sistemas. Usa el [Comparador de JSON](../../herramientas/comparador-json/) para ver solo lo que cambió, de forma segura y local.