---
lang: es
title: "JWT Decoder: Qué Es un JSON Web Token y Cómo Inspeccionarlo con Seguridad"
description: "Entiende la estructura header.payload.signature de un JWT, la diferencia entre decodificar y verificar, errores comunes (token expirado, alg none) y cómo depurar sin filtrar datos."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["jwt", "json web token", "autenticación", "seguridad", "desarrollador"]
---

## ¿Qué es un JWT?

JSON Web Token (JWT) es un formato compacto para transportar información firmada entre partes. Lo encuentras en casi todas partes: cabeceras `Authorization: Bearer`, cookies de sesión, enlaces de confirmación, integraciones OAuth.

Un JWT tiene tres partes separadas por punto:

```
header.payload.signature
```

- **header** - algoritmo y tipo: `{"alg":"HS256","typ":"JWT"}`
- **payload** - los claims: `{"sub":"123","exp":1766352000,"role":"admin"}`
- **signature** - firma criptográfica de las dos primeras partes

Cada parte es Base64URL, no cifrado. **Cualquiera con el token puede leer el payload.** JWT garantiza integridad, no secreto.

## Decodificar vs verificar

Es la distinción más importante:

- **Decodificar**: convertir Base64URL de vuelta a JSON. Cualquiera lo hace.
- **Verificar**: comprobar que la firma es válida con la clave correcta y que los claims (`exp`, `iss`, `aud`) están dentro de lo esperado. Eso exige la clave secreta/pública, que nunca debe estar en el cliente.

Un decoder muestra el contenido; no autentica a nadie. Nunca tomes una decisión de autorización solo porque el payload decodificado diga `"role":"admin"` - sin verificar la firma, cualquiera edita el payload.

## Paso a paso

1. Abre el [JWT Decoder](../../herramientas/jwt-decoder/).
2. Pega el token.
3. Inspecciona header, payload formateado y fechas convertidas (`exp`, `iat`, `nbf`).

El procesamiento es local: ningún token sale de tu navegador. Aun así, trata tokens de producción como contraseñas: prefiere tokens de prueba al depurar.

## Errores comunes al depurar

### Token expirado

`exp` es un timestamp Unix en segundos. Si está en el pasado, el servidor debe rechazarlo. Compáralo con `Date.now() / 1000`.

### Clock skew

Servidor y cliente con relojes distintos rechazan tokens "válidos". Muchas librerías aceptan unos segundos de tolerancia.

### El header usa otro alg

Si el token se firmó con `RS256` y el servidor verifica como `HS256` (o acepta `none`), hay una vulnerabilidad grave. Fija siempre el algoritmo esperado en el servidor.

### Caracteres raros en el payload

Base64URL no es Base64 estándar: `-` y `_` en vez de `+` y `/`, y sin padding `=`. Los decoders correctos lo manejan.

### Token truncado

Pegar un JWT truncado (común en logs) causa error de parse. Comprueba que las tres partes estén completas.

## Buenas prácticas

- No pongas datos sensibles en el payload (es legible).
- Usa `exp` corto y refresh tokens.
- Verifica siempre `alg`, `iss` y `aud` en el servidor.
- Guarda tokens en cookies `HttpOnly` cuando sea posible, no en `localStorage`.

## Conclusión

Los JWT son fáciles de leer y deben tratarse con cuidado. Usa el [JWT Decoder](../../herramientas/jwt-decoder/) para inspeccionar tokens localmente y recuerda: decodificar no es verificar.
