---
lang: pt
title: "Lorem Ipsum: O Que É e Como Gerar Texto de Preenchimento"
description: "De onde vem o lorem ipsum, por que ele é usado em vez de texto legível, quando faz sentido (e quando atrapalha) e como gerar parágrafos, listas e HTML no navegador."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["lorem ipsum", "placeholder", "design", "texto"]
---

## O que é lorem ipsum?

"Lorem ipsum dolor sit amet..." é um texto derivado de uma obra de Cícero (De Finibus, 45 a.C.), embaralhado ao longo dos séculos pela indústria tipográfica. Ele virou o padrão de texto de preenchimento em design, impressão e desenvolvimento.

## Por que usar texto "sem sentido"?

O objetivo é justamente não distrair. Quando você está avaliando um layout, uma fonte ou um espaçamento, texto legível faz o cérebro ler em vez de olhar. O lorem tem distribuição de letras e palavras parecida com a de um texto real (sem ser idioma nenhum), então o bloco visual se comporta como conteúdo de verdade.

É útil para:

- mockups e protótipos de layout
- testar tipografia, espaçamento e alinhamento
- preencher componentes antes do conteúdo final
- demonstrar grid e responsividade

## Quando lorem atrapalha

- **Testes de UI com conteúdo real**: títulos longos, números, emojis e nomes de produto quebram layouts que o lorem não quebrou.
- **Testes automatizados** que dependem de texto.
- **Conteúdo final** - óbvio, mas acontece.
- **Acessibilidade**: leitores de tela vão anunciar o lorem. Marque blocos puramente decorativos com `aria-hidden="true"` ou use a prop de placeholder do próprio componente.

Dica: teste também com palavras longas (alemão, nomes técnicos) e textos curtos - o lorem padrão é generoso demais.

## Variantes

- **Clássico**: começa com "Lorem ipsum dolor sit amet".
- **Aleatório**: embaralha as palavras a cada geração.
- **Por tamanho**: parágrafos, palavras, frases, listas.
- **Com markdown/HTML**: já sai formatado para colar no editor.

## Passo a passo

1. Abra o [Gerador de Lorem Ipsum](../../ferramentas/gerador-lorem/).
2. Escolha a quantidade de parágrafos (ou palavras).
3. Ative a variação aleatória se quiser evitar repetição.
4. Copie o resultado.

Tudo é gerado no seu navegador.

## Alternativa: texto realista

Para projetos em produção, considere usar conteúdo realista de teste (dados fictícios porém plausíveis: nomes, preços, datas). Muitas equipes mantêm um arquivo de "fixtures" com textos reais por tipo de tela. Lorem serve para explorar o visual; conteúdo realista serve para validar o produto.

## Perguntas frequentes

### O lorem tem direitos autorais?
Não - é texto embaralhado de domínio público, livre para uso.

### Posso usar em projetos comerciais?
Sim.

### Faz diferença quantas palavras?
Sim: se o parágrafo real terá 300 palavras, teste com 300, não com 30.

## Conclusão

Lorem ipsum é uma ferramenta de foco visual, não conteúdo. Use o [Gerador de Lorem Ipsum](../../ferramentas/gerador-lorem/) para criar os blocos que precisar - e teste depois com texto real.
