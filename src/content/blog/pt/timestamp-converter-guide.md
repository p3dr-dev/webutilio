---
lang: pt
title: "Timestamp Unix: O Que É e Como Converter (Segundos, Milissegundos e Datas)"
description: "Entenda o epoch Unix, a diferença entre segundos e milissegundos, UTC x fuso local, ISO 8601, o bug de 2038 e como depurar timestamps de APIs."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["timestamp", "unix", "data", "desenvolvedor"]
---

## O que é um timestamp Unix?

Timestamp Unix (epoch) é o número de segundos desde **1º de janeiro de 1970, 00:00:00 UTC** - escolha arbitrária que virou padrão em sistemas operacionais, bancos e APIs.

```
1766352000  →  2026-12-21T00:00:00Z
```

É um número simples, ordenável, independente de fuso horário e fácil de armazenar. Por isso aparece em `created_at`, logs, JWT (`exp`, `iat`), cookies e bancos de dados.

## Segundos x milissegundos (o erro nº 1)

| Linguagem/ambiente | Unidade padrão |
|---|---|
| Unix, Python (`time.time()`), PHP, JWT | segundos |
| JavaScript (`Date.now()`) | **milissegundos** |

Passar milissegundos onde a API espera segundos gera uma data no ano ~55.000. Divida por 1000 (e arredonde) ao trocar de ecossistema.

## UTC x fuso local

O timestamp é sempre UTC - ele não tem fuso. O fuso aparece na hora de **formatar** para humano. `1766352000` é a mesma instante no mundo inteiro; a data exibida muda conforme o fuso (Brasil UTC-3, Alemanha UTC+1, etc.).

Boas práticas:
- **Armazene** em UTC (timestamp ou ISO 8601 com `Z`).
- **Exiba** convertido para o fuso do usuário.
- **Nunca** misture um horário "local" com o do servidor.

## ISO 8601: o formato para humanos e máquinas

`2026-12-21T00:00:00Z` é legível, ordenável como string e inequívoco (o `Z` significa UTC). É o formato preferido em APIs e logs; `2026-12-21T00:00:00-03:00` indica UTC-3.

## Passo a passo

1. Abra o [Conversor de Timestamp](../../ferramentas/conversor-timestamp/).
2. Cole o timestamp (segundos ou milissegundos) ou uma data.
3. Veja a conversão nos dois sentidos, com fuso local e UTC.

Tudo é calculado no seu navegador.

## Erros comuns ao depurar

- **Unidade errada** (s × ms): o mais frequente.
- **Fuso do servidor**: um `new Date("2026-12-21")` interpretado como local pode virar o dia anterior em UTC.
- **Horário de verão**: offset muda com a data; nunca some (-3h) na mão, use uma biblioteca de fuso (IANA).
- **Ano 2038**: sistemas que guardam segundos em inteiro de 32 bits assinado estouram em 19/01/2038. Bancos e APIs modernos já usam 64 bits.
- **Arredondamento**: segundos truncados podem fazer um `exp` parecer expirado antes da hora.

## Conclusão

Timestamp é simples até alguém trocar segundos por milissegundos. Use o [Conversor de Timestamp](../../ferramentas/conversor-timestamp/) para conferir os dois lados e padronize UTC no armazenamento.
