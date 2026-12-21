---
lang: pt
title: "Recortar imagem: proporções, pixels e por que fazer isso no navegador"
description: "Como recortar fotos com precisão, quando usar proporção fixa (1:1, 16:9), o que acontece com a qualidade ao exportar em PNG, JPEG ou WebP e por que processar localmente."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["imagem", "recorte", "foto", "privacidade"]
---

## Recortar não é redimensionar

- **Recortar** escolhe uma parte da imagem e descarta o resto - os pixels restantes ficam intactos.
- **Redimensionar** reamostra a imagem inteira para novas dimensões - pode borrar detalhes.

Se o objetivo é enquadrar um rosto, tirar bordas ou extrair um detalhe, recorte. Se é diminuir o peso mantendo tudo, use o [Redimensionador de Imagem](../../ferramentas/redimensionar-imagem/).

## Quando usar proporção fixa

Proporções travadas evitam retrabalho:

| Proporção | Uso comum |
|-----------|-----------|
| 1:1 | foto de perfil, Instagram, marketplace |
| 4:3 / 3:2 | fotos de câmera, apresentações |
| 16:9 | capa de vídeo, banner, slide |
| 9:16 | stories, reels, TikTok |

Sem trava (`Livre`), você ajusta largura e altura independentemente - útil para diagramas e capturas de tela.

## Qualidade: PNG, JPEG ou WebP

- **PNG**: sem perdas, ideal para capturas de tela, logos e transparência. Arquivo maior.
- **JPEG**: menor, mas recodifica - use qualidade alta (90%+) para não borrar.
- **WebP**: menor que o JPEG na mesma qualidade percebida; bom para web.

O recorte em si não perde qualidade: a área escolhida é copiada na resolução original. A perda vem só da recodificação em formatos com perdas.

## Coordenadas em pixels

Ferramentas sérias mostram X, Y, largura e altura em pixels da imagem original - não da tela. Isso permite recortes reproduzíveis (ex.: `x=320, y=180, largura=800, altura=800`) e projetos que precisam do mesmo enquadramento várias vezes.

## Por que no navegador

Foto de documento, print de conversa, exame: imagens que você não quer mandar para o servidor de um site aleatório. O recorte via canvas acontece na sua máquina.

Abra o [Recortador de Imagem](../../ferramentas/recortar-imagem/) e teste.
