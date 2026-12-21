---
lang: pt
title: "EXIF: O Que Sua Foto Revela (GPS, Câmera, Data) e Como Remover Antes de Compartilhar"
description: "Toda foto de celular carrega metadados: localização GPS, modelo do aparelho, data e mais. Veja como inspecionar o EXIF localmente e por que remover antes de publicar."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["exif", "privacidade", "imagem", "fotografia"]
---

## O que é EXIF?

EXIF (Exchangeable Image File Format) é o bloco de metadados que câmeras e celulares gravam dentro de arquivos JPG, HEIC e TIFF. Ele descreve a captura: modelo do aparelho, lente, ISO, abertura, velocidade, data/hora e - o mais sensível - **coordenadas GPS** quando a localização está ativa.

É o mesmo mecanismo que permite fotos aparecerem "de pé" (tag Orientation) mesmo quando os pixels foram salvos deitados.

## Por que isso importa para privacidade

Uma foto tirada em casa e enviada por WhatsApp, e-mail ou postada em um site pode carregar:

- **Localização exata** (latitude/longitude) - em muitos casos deduz a residência
- **Data e hora** da captura
- **Modelo do celular/câmera** e até número de série
- **Software** usado e histórico de edição

Já houve casos públicos de pessoas expondo endereço ao vender itens online com foto original. O risco é real e silencioso: a imagem parece inofensiva.

## Passo a passo para inspecionar

1. Abra o [Extrator de EXIF](../../ferramentas/extrator-exif/).
2. Selecione a foto.
3. Veja os campos: aparelho, data, GPS, orientação, configurações de câmera.

A leitura acontece no seu navegador - nenhuma foto é enviada para servidor, o que é essencial justamente por causa dos dados sensíveis.

## Como remover os metadados

- **Direto na ferramenta**: depois de inspecionar, clique em **Baixar sem metadados** - ela reencoda a imagem e gera uma cópia sem EXIF/GPS (PNG continua PNG; os demais formatos viram JPG de alta qualidade).
- **Antes de compartilhar**: exporte/reescreva a imagem em um editor (GIMP, Photoshop, Paint.NET, apps de celular). Reencodar geralmente descarta o EXIF.
- **Redes sociais**: algumas removem, outras não - nunca confie nisso como garantia.
- **Marketplace e e-mail**: trate a foto como se o EXIF fosse público.
- **Para manter a orientação**: se a foto girar após a remoção, aplique a rotação no editor antes de exportar.

## Quando o EXIF é útil

- Fotógrafos conferem abertura, ISO e lente para aprender com as próprias fotos.
- Perícia e jornalismo verificam data, câmera e autenticidade.
- Organização de acervo por data e local.
- Debug de fotos que aparecem giradas.

O problema nunca foi o EXIF existir; é ele viajar junto sem você saber.

## Erros comuns

- Postar a foto original com GPS achando que "a rede social apaga".
- Remover só o GPS e esquecer data/modelo.
- Capturas de tela: geralmente não têm EXIF de câmera, mas podem carregar metadados do sistema.
- HEIC: alguns editores não removem; converta para JPG e reexporte.

## Conclusão

Inspecione antes de publicar. Use o [Extrator de EXIF](../../ferramentas/extrator-exif/) para ver exatamente o que a foto revela - e remova os metadados no editor antes de compartilhar.
