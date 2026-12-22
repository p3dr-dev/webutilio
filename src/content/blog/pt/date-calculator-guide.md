---
lang: pt
title: "Diferença Entre Datas: Como Calcular Dias, Semanas e Idade (Sem Erro de Fuso)"
description: "Entenda como contar dias entre datas, o efeito de anos bissextos e meses de 28-31 dias, o bug clássico de fuso horário e como calcular idade exata com segurança."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["datas", "diferença entre datas", "idade", "calculadora"]
---

## Contar dias parece simples, mas não é

Quantos dias existem entre 1º de janeiro e 31 de janeiro? 30. Entre 28 de fevereiro de 2024 e 1º de março de 2024? 2 (2024 é bissexto). Em 2023, o mesmo intervalo daria 1 dia.

Os três vilões da conta de datas:

- **Meses de tamanhos diferentes** (28, 29, 30 ou 31 dias)
- **Anos bissextos** (múltiplos de 4, exceto séculos não múltiplos de 400)
- **Fuso horário** e horário de verão

## O bug clássico de fuso horário

Em JavaScript, `new Date('2024-01-01')` é interpretado como **UTC** (para datas ISO), mas `new Date(2024, 0, 1)` é **hora local**. Misturar os dois, ou usar datas com hora, pode dar uma diferença de um dia inteiro.

Para diferenças de datas de calendário, o correto é normalizar para UTC à meia-noite (é o que o SLIT.IO faz):

```js
const d = new Date(Date.UTC(ano, mes - 1, dia));
Math.round((b - a) / 86_400_000); // dias
```

## Diferença em dias x "anos, meses e dias"

- **Dias corridos**: o número total de dias (ex.: 8.844).
- **Decomposição**: "24 anos, 2 meses e 14 dias" - mais legível.

A decomposição precisa de cuidado: somar meses "no calendário" tem casos ambíguos (31 de janeiro + 1 mês = 29 ou 28 de fevereiro?). A regra usada é: avance meses inteiros (ajustando ao último dia do mês quando o dia não existe) e conte o resto em dias.

## Idade exata

Para idade, a mesma decomposição com a data de hoje como final dá anos/meses/dias. Só o ano de nascimento não basta - quem nasceu em dezembro pode ter um ano a menos até a data exata.

## Casos de uso

- Prazo de contratos e garantias
- Dias até um evento ou vencimento
- Idade exata em formulários e exames
- Tempo de projeto entre datas
- Diferença entre datas de uma planilha

## Passo a passo

1. Abra a [Calculadora de Datas](../../ferramentas/calculadora-datas/).
2. Escolha a data inicial e a final.
3. Veja o total em dias, em semanas e a decomposição em anos/meses/dias.

Tudo é calculado no seu navegador, em UTC (sem erro de fuso).

## Perguntas frequentes

### A ordem das datas importa?
Não - o resultado é sempre positivo.

### Como contar dias úteis?
A calculadora mostra os dias úteis (segunda a sexta) entre as datas. Feriados não são descontados - para isso, use o calendário oficial.

### Anos bissextos são considerados?
Sim, é uma das razões para a conta ter 29 de fevereiro.

## Conclusão

Diferença entre datas exige cuidado com bissextos, tamanhos de mês e fuso horário. Use a [Calculadora de Datas](../../ferramentas/calculadora-datas/) para o número certo em segundos.
