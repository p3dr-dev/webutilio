---
lang: pt
title: "Juntar PDF, extrair páginas e imagem para PDF sem enviar arquivos"
description: "Como unir PDFs, extrair intervalos de páginas e converter imagens em PDF direto no navegador, sem upload - e o que fazer quando o PDF está protegido por senha."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["pdf", "arquivos", "privacidade", "utilitario"]
---

## Por que processar PDF localmente?

PDF costuma conter contrato, exame, nota fiscal ou currículo - documentos que você não deveria mandar para o servidor de um site desconhecido. A boa notícia é que bibliotecas JavaScript modernas (como a pdf-lib) fazem o trabalho pesado dentro do próprio navegador.

## O que dá para fazer

### 1. Juntar vários PDFs

Útil para combinar boletos, capítulos, anexos ou digitalizações. A ordem dos arquivos na lista define a ordem das páginas no PDF final.

### 2. Extrair páginas

Precisa só de uma parte de um documento grande? Informe o intervalo, por exemplo:

- `5` - apenas a página 5
- `1-3` - páginas 1 a 3
- `2-3,5,8-10` - combinando intervalos e páginas soltas

O PDF original não é alterado: um novo arquivo é gerado.

### 3. Imagens para PDF

Fotos e digitalizações (JPG/PNG) viram um PDF único, página por página. JPG e PNG mantêm a qualidade original; outros formatos são convertidos para PNG antes.

## PDF protegido por senha

Se o arquivo pede senha, a ferramenta pode falhar ou gerar um resultado corrompido. Abra o PDF em um leitor, salve uma cópia sem proteção (imprimir para PDF também funciona) e tente de novo.

## Passo a passo

1. Abra a [Ferramenta PDF](../../ferramentas/ferramenta-pdf/).
2. Escolha o modo: juntar, extrair páginas ou imagens para PDF.
3. Adicione os arquivos (ou arraste e solte).
4. Clique em gerar e baixe o resultado.

Tudo acontece na sua aba: nenhum arquivo é enviado para servidor.
