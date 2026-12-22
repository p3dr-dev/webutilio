---
lang: es
title: "QR Code Pix: Cómo Generar un BR Code Válido (Con y Sin Valor)"
description: "Qué lleva un QR Code Pix, la diferencia entre código estático y de cobro, cómo generar el BR Code correcto con CRC16 en el navegador y los errores que hacen que el banco no lo reconozca."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["pix", "qr code", "pago", "brasil", "cobrar"]
---

## ¿Qué es el QR Code Pix?

El QR Code Pix es la representación visual del **BR Code**: un payload de texto en el estándar EMV que contiene la clave Pix del receptor, el nombre, la ciudad y, opcionalmente, el valor. La app del banco lee el texto y arma la transferencia o el cobro.

Es decir: el QR no "guarda dinero" ni accede a tu cuenta. Solo lleva información que la app del pagador usa para completar una transferencia Pix. Cualquier persona con la clave puede generar un QR para esa misma clave - por eso la pantalla de confirmación del banco siempre muestra al receptor antes de pagar.

## Estático vs con valor

- **Sin valor (estático)**: el pagador escribe cuánto quiere pagar. Bueno para donaciones, propinas y cobros generales.
- **Con valor**: el importe va embebido en el payload (campo 54). Bueno para precio fijo, producto o link de pago.

En el BR Code cambia el indicador de iniciación: código reutilizable cuando no hay valor, de uso único cuando lo hay.

## Qué hay dentro del payload

```
00 02 01               versión del formato
01 02 11|12            iniciación (11 = reutilizable, 12 = uso único)
26 xx                  00 br.gov.bc.pix + 01 <clave>
52 04 0000             categoría de comercio
53 03 986              moneda: real
54 xx <valor>          valor (opcional)
58 02 BR               país
59 xx <nombre>         receptor (hasta 25)
60 xx <ciudad>         ciudad (hasta 15)
62 xx 05 xx <txid>     identificador
63 04 <CRC16>          checksum
```

Cada campo es **ID + tamaño (2 dígitos) + contenido**. El último es el **CRC16/CCITT-FALSE** calculado sobre todo el payload anterior - si está mal, el banco rechaza.

## Por qué un QR común con la clave en texto no funciona

Un generador genérico codificará algo como "mi-clave@pix.com". La app del banco no lo reconoce como BR Code: faltan la estructura EMV y el CRC. Para cobrar, necesitas el payload completo.

## Paso a paso

1. Abre el [Generador de Código QR](../../herramientas/generador-qr/).
2. Elige la pestaña **Pix (Brasil)**.
3. Informa la clave Pix, el nombre del receptor, la ciudad y, si quieres, valor y txid.
4. Descarga el PNG y **pruébalo en la app de tu banco antes de imprimir o divulgar**.

## Consejos y seguridad

- **Clave**: puede ser CPF/CNPJ, correo, teléfono o clave aleatoria.
- **Nombre/ciudad**: sin acentos, como espera el estándar (la herramienta los limpia).
- **Prueba siempre**: escanea el QR con la app del banco y confirma el receptor.
- **No uses QR de terceros en tu propio cobro** - el dinero va a quien está en el payload.
- **Impresión**: contraste alto y tamaño mínimo de ~2×2 cm.
- **Impuestos**: recibir Pix en cuenta personal no reemplaza la emisión de factura para ventas.

## Errores comunes

- Generar QR de texto con la clave Pix dentro (no es cobro).
- CRC inválido por armar el payload a mano.
- Valor con coma en vez de punto (27.90).
- Nombre o ciudad demasiado largos (truncan y cambian el payload).
- Divulgar un QR de valor fijo sin indicar el valor - el pagador solo lo descubre en la pantalla del banco.

## Preguntas frecuentes

### ¿El QR Code Pix expira?
El estático no expira. Los cobros dinámicos (generados por PSP) pueden expirar.

### ¿Puedo recibir en cualquier banco?
Sí, la clave Pix funciona entre bancos. La app del pagador resuelve la institución.

### ¿El QR muestra mi saldo o datos personales?
No. Muestra solo clave, nombre, ciudad, valor y txid.

### ¿Necesito terminal o tarifa?
Para QR estático, no. Las tarifas dependen de quien procesa el cobro.

## Conclusión

El QR Pix es un texto EMV bien estructurado - y un solo carácter errado (el CRC) invalida todo. Usa el [Generador de Código QR](../../herramientas/generador-qr/) en la pestaña Pix, pruébalo en el banco y solo después divúlgalo.