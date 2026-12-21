---
lang: pt
title: "JSON para CSV: Como Converter (e Quando Cada Formato Faz Sentido)"
description: "Converta JSON em CSV sem perder dados: arrays de objetos, campos aninhados, aspas e vírgulas, acentos e o que fazer quando o JSON não é tabular. Passo a passo no navegador."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["json", "csv", "converter", "desenvolvedor", "dados"]
---

## Por que converter JSON para CSV?

JSON é ótimo para APIs e estruturas aninhadas. CSV é ótimo para planilhas, Excel, Google Sheets, importação em banco e relatórios rápidos. Converter entre os dois é uma tarefa comum quando você recebe um JSON de API e quer analisar os dados em uma planilha.

## O formato importa: JSON "tabular"

CSV só representa uma tabela (linhas e colunas). O JSON ideal para conversão é uma **lista de objetos com as mesmas chaves**:

```json
[
  { "id": 1, "nome": "Ana", "cidade": "São Paulo" },
  { "id": 2, "nome": "Bruno", "cidade": "Recife" }
]
```

Vira:

```csv
id,nome,cidade
1,Ana,São Paulo
2,Bruno,Recife
```

Se o JSON é um único objeto, envolva em uma lista (`[{ ... }]`). Se é profundamente aninhado, decida o que fazer com os subobjetos antes de converter.

## Problemas clássicos da conversão

### Campos aninhados

```json
{ "id": 1, "endereco": { "cidade": "SP", "uf": "SP" } }
```

Opções: achatar as chaves (`endereco.cidade`), serializar o subobjeto em uma célula ou ignorar. A ferramenta do SLIT.IO achata os campos para não perder dados.

### Vírgulas e aspas dentro dos valores

Se um valor contém vírgula, quebra de linha ou aspas, o CSV precisa envolvê-lo em aspas duplas e duplicar as aspas internas:

```csv
"...texto, com vírgula..."
"...aspas ""internas""..."
```

Converter "no olho" quebra o arquivo. Use uma ferramenta que escape corretamente.

### Acentos e encoding

Salve em UTF-8. O Excel no Windows às vezes precisa de **BOM** para reconhecer acentos - se as palavras vierem estranhas, importe via "Dados > De Texto/CSV" escolhendo UTF-8.

### Separador

Excel em português usa `;` como separador; CSV padrão usa `,`. Muitas ferramentas oferecem escolher o delimitador.

## Passo a passo

1. Abra o [Conversor de Arquivos](../../ferramentas/conversor-arquivos/).
2. Carregue o arquivo JSON (ou cole o conteúdo).
3. Escolha CSV como saída.
4. Baixe e abra na planilha, conferindo o encoding.

Tudo acontece no seu navegador: dados de API, planilhas de clientes e relatórios não são enviados para servidor nenhum.

## Quando NÃO converter

- Estrutura profundamente aninhada: CSV perde a hierarquia.
- Campos com tipo variável (lista dentro de objeto): achate antes.
- Dados que vão voltar para a API: mantenha o JSON.
- Arquivos enormes: prefira processar com código (Node/Python) em vez da planilha.

## JSON x CSV em uma frase

JSON preserva estrutura; CSV preserva simplicidade. Converta quando o destino é planilha ou importação tabular, e mantenha o JSON como fonte da verdade.

## Perguntas frequentes

### A conversão perde dados?
Só se o JSON tiver estruturas que não cabem em colunas - por isso achatamos campos aninhados.

### Funciona com JSON de API grande?
Funciona, limitado pela memória do navegador.

### Meu arquivo é enviado?
Não, a conversão é local.
