---
lang: pt
title: "Juros Compostos: Fórmula, Exemplo e Como Simular no Navegador"
description: "Entenda a fórmula dos juros compostos (com e sem aportes), converta taxa anual em mensal, veja um exemplo numérico e os erros mais comuns em simulações de investimento."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["juros compostos", "investimento", "finanças", "matemática"]
---

## O que são juros compostos?

Juros compostos são juros que rendem sobre juros. Em vez de calcular sempre sobre o valor inicial, cada período calcula sobre o **saldo acumulado** - por isso o crescimento é exponencial, não linear.

Einstein (apócrifo) chamou isso de "a oitava maravilha do mundo". A matemática, porém, é simples.

## A fórmula

Sem aportes:

```
M = C × (1 + i)^n
```

- **M**: montante final
- **C**: capital inicial
- **i**: taxa por período (decimal: 1% = 0,01)
- **n**: número de períodos

Com aporte mensal fixo (no fim de cada mês):

```
M = C × (1 + i)^n + A × [((1 + i)^n - 1) / i]
```

Onde **A** é o aporte.

## Exemplo numérico

R$ 1.000 iniciais, 1% ao mês, por 24 meses:

- Sem aporte: M = 1000 × 1,01^24 ≈ **R$ 1.269,73**
- Com aporte de R$ 200/mês: M ≈ 1.269,73 + 200 × [(1,01^24 − 1)/0,01] ≈ **R$ 6.678,05**
- Total investido: 1.000 + 24 × 200 = **R$ 5.800**
- Juros ganhos: **R$ 878,05**

Repare: os juros crescem mais rápido no fim - é o efeito bola de neve.

## Taxa anual x mensal (o erro clássico)

Nunca divida a taxa anual por 12 para obter a mensal equivalente. A conversão correta:

```
i_mensal = (1 + i_anual)^(1/12) - 1
```

Exemplo: 12% ao ano → (1,12)^(1/12) − 1 ≈ **0,949% ao mês** (não 1%).

Dividir por 12 superestima o resultado. A [Calculadora de Juros Compostos](../../ferramentas/calculadora-juros-compostos/) usa taxa mensal - converta antes.

## Juros nominais não são ganho real

Com inflação de 5% ao ano, 12% ao ano de rendimento nominal viram ~6,7% reais:

```
real = (1 + nominal) / (1 + inflação) - 1
```

Também desconte impostos, taxas e IOF antes de comparar investimentos.

## Erros comuns em simulações

- **Taxa em unidade errada**: mensal em fórmula anual (ou vice-versa).
- **Aporte no início x no fim do mês**: muda o resultado (aporte no início rende um mês a mais).
- **Ignorar impostos e taxas**.
- **Confundir porcentagem com pontos percentuais**: de 1% para 1,5% é +0,5 ponto, não +0,5%.
- **Assumir rendimento fixo**: investimentos variam; a simulação é cenário, não promessa.

## Passo a passo

1. Abra a [Calculadora de Juros Compostos](../../ferramentas/calculadora-juros-compostos/).
2. Informe valor inicial e aporte mensal.
3. Digite a taxa mensal (%) e o prazo em meses.
4. Compare montante final, total investido e juros ganhos na tabela ano a ano.

Tudo é calculado no seu navegador.

## Conclusão

Juros compostos são o argumento mais forte a favor de começar cedo e não mexer no dinheiro. Use a [Calculadora de Juros Compostos](../../ferramentas/calculadora-juros-compostos/) para testar cenários - e lembre que rentabilidade passada não garante futura.
