---
lang: pt
title: "Como Calcular Horas Trabalhadas (e o Valor por Hora) Sem Errar"
description: "Aprenda a somar horas e minutos, descontar intervalo, lidar com turno noturno e converter 8h30 em 8,5 horas decimais para calcular o valor a receber."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["horas trabalhadas", "folha de ponto", "freelancer", "calculadora"]
---

## O básico: horas não são decimais

O erro mais comum é somar 8h30 + 8h45 e dizer "16h75". Não existe 75 minutos: 60 minutos viram 1 hora.

```
8h30 + 8h45 = 17h15
```

O mesmo vale ao calcular o valor: 8h30 **não** é 8,30 horas - é **8,5** horas (8 + 30/60). Para pagamento, sempre converta.

## Passo a passo manual

1. Converta entrada e saída em minutos desde 00:00.
2. Subtraia (se a saída for menor que a entrada, some 24h - turno noturno).
3. Desconte o intervalo em minutos.
4. Converta para horas decimais: minutos ÷ 60.
5. Multiplique pelo valor da hora.

Exemplo: 09:00 → 18:00, intervalo de 60 min:

```
18:00 - 09:00 = 540 min
540 - 60 = 480 min
480 / 60 = 8 horas
8 h × R$ 20 = R$ 160
```

## Automatize

1. Abra a [Calculadora de Horas](../../ferramentas/calculadora-horas/).
2. Informe entrada e saída (HH:MM).
3. Digite o intervalo em minutos.
4. Veja o total, as horas decimais e o valor a receber.

Tudo roda no navegador - seus horários e salário não vão para servidor.

## Turno noturno

Quem trabalha 22:00 → 06:00 precisa da regra "se saída < entrada, é o dia seguinte". A calculadora faz isso automaticamente. Adicional noturno e hora reduzida são regras trabalhistas específicas - a calculadora mostra o tempo real, não o adicional.

## Cuidados

- **Intervalo**: use o real, não o "estimado".
- **Hora extra**: calcule separadamente e aplique o percentual (50%, 100%).
- **Arredondamento**: sistemas de ponto costumam arredondar para 5 ou 10 min - confira a política da empresa.
- **Feriados e domingos**: podem ter multiplicador próprio.
- **Freelancer**: guarde o registro de cada dia; horas decimais evitam discussão no acerto.

## Perguntas frequentes

### Como transformo 7h45 em decimal?
45/60 = 0,75 → **7,75 h**.
### Turno que passa da meia-noite funciona?
Sim, a calculadora soma 24h quando necessário.
### Posso usar para calcular salário mensal?
Some os dias trabalhados e multiplique pelo valor da hora; para salário fixo, use a jornada contratual.

## Conclusão

Somar horas exige converter minutos corretamente e descontar o intervalo. Use a [Calculadora de Horas](../../ferramentas/calculadora-horas/) para evitar erro de folha de ponto.
