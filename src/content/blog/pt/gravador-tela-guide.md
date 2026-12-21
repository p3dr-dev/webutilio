---
lang: pt
title: "Gravador de tela online: como gravar a tela com áudio sem instalar nada"
description: "Grave a tela, uma janela ou uma aba direto no navegador: quando o áudio funciona, quais formatos saem e dicas para uma gravação limpa - sem enviar o vídeo a servidor nenhum."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["gravador de tela", "video", "tutorial", "privacidade"]
---

## O navegador já consegue gravar sua tela

Desde a API `getDisplayMedia`, qualquer navegador moderno consegue capturar a tela, uma janela ou uma aba - sem instalar OBS ou extensões. Combinada com o `MediaRecorder`, a captura vira um arquivo de vídeo na hora.

## Áudio: o que costuma falhar

O áudio é a parte mais confusa:

- **Aba do Chrome**: é possível capturar o áudio da própria aba (bom para vídeos, aulas, chamadas).
- **Janela inteira**: geralmente só vídeo.
- **Tela inteira**: depende do sistema - no Windows costuma ser possível compartilhar o áudio do sistema.
- **Microfone**: não é capturado por esse fluxo; para narração, grave a voz em paralelo e junte depois.

Se o som não sair, verifique se você marcou a opção de áudio no seletor do navegador na hora de compartilhar.

## Formatos

O navegador grava em **WebM** (VP8/VP9/Opus) ou **MP4** (H.264/AAC) quando suportado. WebM é excelente para web e YouTube; se precisar de MP4 para edição, converta depois com o [Compressor de Mídia](../../ferramentas/comprimir-midia/) ou com FFmpeg.

## Dicas para uma gravação limpa

1. **Feche notificações** e abas com informação sensível - elas aparecem no vídeo.
2. Grave em **1080p no máximo**: resoluções maiores pesam no processamento em tempo real.
3. Se possível, use a **aba** em vez da tela inteira: menos distração e áudio mais fácil.
4. Faça um teste de 10 segundos antes de gravar algo importante.

## Quando o navegador não basta

Para gravação longa, múltiplas fontes de áudio, edição ou câmera junto da tela, um app dedicado (OBS, por exemplo) é melhor. Para tutoriais curtos, demonstrações e feedback, o navegador resolve.

Abra o [Gravador de Tela](../../ferramentas/gravador-tela/): o vídeo é gerado no seu computador e só você decide o que fazer com ele.
