---
lang: pt
title: "Conversão de unidades: fatores exatos, temperatura e a confusão GB × GiB"
description: "Por que 1 milha são 1609,344 m, como converter temperatura sem errar o deslocamento e quando 1 GB não é 1024 MB - com o conversor local do SLIT.IO."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["conversor", "unidades", "medidas", "utilitario"]
---

## Fatores exatos, não aproximações

Muitas unidades têm definição exata por acordo internacional - o valor não é arredondado:

| Conversão | Fator exato |
|-----------|-------------|
| 1 polegada | 2,54 cm |
| 1 pé | 0,3048 m |
| 1 milha | 1609,344 m |
| 1 libra | 0,45359237 kg |
| 1 milha náutica | 1852 m |

Usar fatores aproximados encadeia erro: converter 100 milhas com 1,6 em vez de 1,609344 já dá 0,9 km de diferença. O [Conversor de Unidades](../../ferramentas/conversor-unidades/) usa os fatores exatos e só arredonda na exibição.

## Temperatura é diferente

Comprimento e massa são proporcionais: basta multiplicar. Temperatura não:

- `°F = °C × 9/5 + 32`
- `K = °C + 273,15`

O `+ 32` é um deslocamento. Por isso 20 °C não é "o dobro" de 10 °C em conforto térmico, e regra de três simples dá respostas erradas.

## GB × GiB: quem está certo?

- **Decimal (SI)**: 1 KB = 1000 B, 1 GB = 1000 MB. Usado por fabricantes de HD e pela rede.
- **Binário**: 1 KiB = 1024 B, 1 GiB = 1024 MiB. Usado pelo Windows (que exibe "GB" para o que é GiB) e por parte dos sistemas.

Por isso um "pen drive de 16 GB" aparece como ~14,9 GiB no Windows: o número é o mesmo, a unidade é que muda. O conversor oferece as duas escalas para você comparar.

## Outras categorias úteis

Área (m², hectares, acres), volume (litros, galões, xícaras), velocidade (km/h, mph, nós), tempo e dados digitais.

Abra o [Conversor de Unidades](../../ferramentas/conversor-unidades/) - o cálculo roda no seu navegador, sem enviar nada a servidores.
