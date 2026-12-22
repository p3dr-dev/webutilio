---
lang: es
title: "CPF y CNPJ: Cómo Funcionan los Dígitos Verificadores (y Cómo Validar)"
description: "Entiende qué son CPF/CNPJ, cómo se calculan los dígitos verificadores, por qué validar antes de guardar en la base y por qué nunca pegar documentos reales en sitios aleatorios."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["cpf", "cnpj", "validación", "documento", "privacidad"]
---

## ¿Qué son CPF y CNPJ?

- **CPF**: registro tributario de personas físicas de Brasil, 11 dígitos, identifica a una persona.
- **CNPJ**: registro nacional de personas jurídicas, 14 dígitos, identifica empresas.

Ambos tienen formato con máscara (CPF: 000.000.000-00; CNPJ: 00.000.000/0000-00) y dos **dígitos verificadores** calculados a partir de los anteriores.

## Cómo funciona el dígito verificador

El algoritmo es simple y público:

1. Multiplica cada dígito por un peso.
2. Suma los resultados.
3. Calcula el resto de la división por 11.
4. Si el resto es 0 o 1, el dígito es 0; si no, es 11 − resto.

En el CPF, los pesos van de 10 a 2 para el primer dígito y de 11 a 2 para el segundo. En el CNPJ, son dos conjuntos que empiezan en 5 y 6. El segundo dígito se calcula después del primero.

## ¿Por qué validar antes de guardar?

- **Evitar errores de tipeo**: un dígito cambiado pasa cualquier control de largo, pero no el verificador.
- **Mejorar formularios**: aviso inmediato en vez de error en el backend.
- **Higiene de datos**: planillas y CRM llenos de documentos inválidos rompen integraciones y reportes.
- **No es prueba de existencia**: el validador confirma el formato matemático, no que el número exista o esté activo - eso solo lo sabe la Receita Federal. Para eso existe la consulta oficial.

## Cuidados con la privacidad

El CPF es dato personal (LGPD). Pégalo solo en sitios de confianza que procesen localmente - el [Validador de CPF y CNPJ](../../herramientas/validador-cpf-cnpj/) corre en tu navegador, sin enviar nada a un servidor.

Nunca pegues documentos reales en sitios aleatorios de "consulta" o "generador".

## Formatear y validar

1. Abre el [Validador de CPF y CNPJ](../../herramientas/validador-cpf-cnpj/).
2. Escribe o pega el número - la máscara se aplica mientras escribes.
3. El tipo (CPF/CNPJ) se detecta por el largo y el resultado aparece al instante.

## Preguntas frecuentes

### ¿111.111.111-11 es válido?
No. Las secuencias repetidas pasan la matemática, pero no son documentos reales - el validador las rechaza.

### ¿La validación consulta la Receita?
No. Solo verifica formato y dígitos verificadores.

### ¿Sirve para CNPJ alfanumérico?
Sí. El nuevo formato de la Receita (letras en las 12 primeras posiciones y 2 dígitos verificadores numéricos) se acepta - el validador convierte cada carácter por su valor ASCII menos 48, como el estándar oficial.

### ¿Puedo generar un CPF válido para pruebas?
Usa datos ficticios claramente marcados como prueba; generar documentos para hacerse pasar por otra persona puede ser fraude.

## Conclusión

Validar CPF/CNPJ es una verificación barata que evita datos malos y errores de registro. Usa el [Validador de CPF y CNPJ](../../herramientas/validador-cpf-cnpj/) localmente - y trata esos números como datos personales.