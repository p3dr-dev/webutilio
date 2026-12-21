---
lang: pt
title: "Cores HEX, RGB e HSL: Como Converter e Escolher Paletas"
description: "Entenda os modelos de cor usados em CSS e design, como converter HEX para RGB e HSL, quando usar cada um, contraste acessível e dicas para montar paletas consistentes."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["cor", "design", "css", "acessibilidade"]
---

## Por que existem vários formatos de cor?

Uma cor na tela é uma combinação de luz vermelha, verde e azul (RGB). Os formatos são apenas formas diferentes de escrever essa mesma combinação:

- **HEX** (`#8B5CF6`): compacto, padrão em CSS e ferramentas de design.
- **RGB** (`rgb(139, 92, 246)`): direto, útil quando você calcula canais.
- **HSL** (`hsl(258, 90%, 66%)`): matiz, saturação e luminosidade - o mais intuitivo para ajustar uma cor.
- **OKLCH** (`oklch(0.66 0.18 290)`): moderno, perceptualmente uniforme; cada vez mais usado em design systems modernos.

## HEX x RGB: conversão

HEX é RGB em hexadecimal, dois dígitos por canal:

```
#8B5CF6  ->  R: 8B (139)  G: 5C (92)  B: F6 (246)
```

`#FFF` é a forma curta de `#FFFFFF` (cada dígito é duplicado). O canal extra opcional é o alfa: `#8B5CF680` tem 50% de opacidade.

## Quando usar HSL

HSL separa o que o olho entende: `hsl(258, 90%, 66%)` é "roxo, bem saturado, claro". Ajustar a luminosidade para gerar hover, disabled ou versões claras da mesma cor fica trivial:

- Base: `hsl(258, 90%, 66%)`
- Hover: `hsl(258, 90%, 58%)` (mais escuro)
- Fundo suave: `hsl(258, 90%, 96%)`

Para gerar escalas de uma cor de marca, esse é o caminho mais rápido.

## Contraste e acessibilidade

Cor bonita não é cor legível. O WCAG define mínimos de contraste entre texto e fundo:

- **4,5:1** para texto normal (AA)
- **3:1** para texto grande e componentes de interface
- **7:1** para AAA

Exemplo prático: texto branco sobre amarelo claro reprova feio. Antes de publicar, calcule o contraste (há verificadores online) e teste com daltonismo em mente - nunca use cor como único indicador de estado (erro/sucesso também precisa de ícone ou texto).

## Passo a passo com o seletor

1. Abra o [Seletor de Cor](../../ferramentas/seletor-cor/).
2. Escolha uma cor visualmente ou digite um valor HEX/RGB/HSL.
3. Copie o valor no formato que o seu CSS usa.

O processamento é local - nada sai do navegador.

## Dicas para paletas consistentes

- Escolha **1 cor primária**, 1 neutra dominante e 1 de destaque.
- Gere variações em HSL (mesmo matiz, luminosidades diferentes).
- Garanta contraste antes de se apaixonar pela combinação.
- Reaproveite tokens (`--color-primary`, `--color-muted`) em vez de espalhar HEX pelo código.
- Teste em modo claro e escuro - a mesma cor muda de percepção no fundo escuro.
- Evite mais de 3 cores "fortes" competindo.

## Erros comuns

- Usar cinza puro para texto em fundo colorido (parece "sujo").
- Escolher cor por nome ("azul") em vez do valor exato.
- Ignorar estados de hover/focus.
- Usar opacidade baixa para texto (contraste cai).
- Não documentar a paleta.

## Conclusão

HEX, RGB e HSL descrevem a mesma cor - escolha o formato pela tarefa: HEX para escrever, HSL para ajustar, RGB quando precisar dos canais. Use o [Seletor de Cor](../../ferramentas/seletor-cor/) para converter e conferir os valores no navegador.
