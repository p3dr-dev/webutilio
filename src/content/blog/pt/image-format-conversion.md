---
lang: pt
title: "Converter Imagem: PNG, JPG, WebP, AVIF e SVG - Quando Usar Cada Formato"
description: "Guia dos formatos de imagem da web: transparência, compressão, vetor, animação e os erros clássicos ao converter (JPG para PNG não recupera qualidade). Com passo a passo no navegador."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["imagem", "converter", "webp", "formatos", "compress image"]
---

## Os formatos e para que cada um serve

- **JPG/JPEG**: fotos, compressão com perda, sem transparência. Universal e pequeno para fotos.
- **PNG**: transparência e compressão sem perda. Ótimo para capturas de tela, logos e ícones.
- **WebP**: formato moderno do Google, suporta transparência e animação, geralmente 25-35% menor que JPG/PNG com qualidade equivalente.
- **AVIF**: ainda menor que WebP em muitos casos, suporta HDR e transparência; compatibilidade um pouco menor.
- **SVG**: vetor (formas matemáticas), infinitamente escalável, ideal para logos e ícones; não serve para fotos.
- **GIF**: animação antiga e pesada; para animações, prefira vídeo (MP4/WebM) ou WebP animado.

## Converter não cria qualidade

O erro mais comum: converter um JPG para PNG achando que a imagem vai ficar melhor. A conversão preserva o que existe - um JPG já perdeu informação na compressão. Converter para PNG só aumenta o arquivo sem recuperar detalhe.

Regras:
- JPG → PNG: útil apenas quando você precisa de transparência (que o JPG não tem) - e ainda assim o fundo não vira transparente sozinho.
- PNG → WebP: quase sempre ganho de tamanho com transparência preservada.
- Qualquer → JPG: perde transparência (o fundo fica branco/preto).
- SVG → PNG: rasteriza no tamanho desejado - útil para usar um logo em contexto que exige raster.
- PNG → SVG: **não** vetoriza de verdade; só embute a imagem. Vetorização exige ferramenta própria (trace).

## Quando converter

- Deixar imagens mais leves para web (WebP/AVIF).
- Padronizar um acervo de fotos.
- Gerar ícone raster a partir de um SVG.
- Precisar de transparência (PNG/WebP).
- Compatibilidade com um sistema antigo que só aceita JPG.

## Passo a passo

1. Abra o [Conversor de Arquivos](../../ferramentas/conversor-arquivos/).
2. Selecione a imagem.
3. Escolha o formato de saída.
4. Baixe o resultado.

O processamento acontece no navegador - a imagem não é enviada para servidor.

## Dicas

- Escolha o formato **antes** de editar; converter depois é retrabalho.
- Para web, teste WebP e compare tamanho e nitidez.
- Redimensione para o tamanho de exibição antes de converter (veja o guia de [redimensionamento](../image-resizer-guide/)).
- Capturas de tela com texto: PNG ou WebP sem perda, nunca JPG.
- Transparência: PNG ou WebP; JPG descarta.

## Perguntas frequentes

### Converter JPG para PNG melhora a qualidade?
Não. O PNG não recupera o que o JPG descartou.

### Qual o melhor formato para fotos na web?
WebP ou AVIF; JPG como fallback universal.

### Meu arquivo é enviado?
Não - a conversão é local no navegador.

### SVG pode ser convertido para PNG?
Sim, rasterizando no tamanho desejado.

## Conclusão

Formato certo é parte da otimização: escolha pelo uso (foto, logo, transparência, animação), redimensione antes e converta localmente no [Conversor de Arquivos](../../ferramentas/conversor-arquivos/).
