---
lang: pt
title: "Ferramentas de Texto Grátis: Contador, JSON, Base64, Diff e Mais (Guia)"
description: "Qual ferramenta usar para cada tarefa de texto: contar palavras, formatar JSON, codificar Base64, comparar textos, testar regex, decodificar JWT e converter maiúsculas - tudo no navegador."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["ferramentas", "texto", "desenvolvedor", "privacidade", "json"]
---

## Por que tantas ferramentas de texto?

Texto é o formato mais comum de dados sensíveis: logs, tokens, contratos, e-mails, configurações. Ferramentas de texto são pequenas, mas usadas todo dia - e é justamente por isso que processá-las localmente importa: nada sai do seu navegador no SLIT.IO.

## Qual ferramenta para cada tarefa

| Tarefa | Ferramenta |
|---|---|
| Validar CPF/CNPJ | [abrir](../../ferramentas/validador-cpf-cnpj/) |
| Contar palavras, caracteres e tempo de leitura | [Contador de Palavras](../../ferramentas/contador-palavras/) |
| Formatar/validar JSON | [Formatador de JSON](../../ferramentas/formatador-json/) |
| Codificar/decodificar Base64 | [Base64](../../ferramentas/base64/) |
| Comparar duas versões de um texto | [Text Diff](../../ferramentas/text-diff/) |
| Testar expressões regulares | [Testador de Regex](../../ferramentas/regex-tester/) |
| Inspecionar um JWT | [JWT Decoder](../../ferramentas/jwt-decoder/) |
| Gerar hash (SHA-256, MD5...) | [Gerador de Hash](../../ferramentas/gerador-hash/) |
| Converter maiúsculas/minúsculas e camelCase | [Conversor de Caixa](../../ferramentas/conversor-caso/) |
| Converter timestamp em data | [Conversor de Timestamp](../../ferramentas/conversor-timestamp/) |
| Gerar texto de preenchimento | [Lorem Ipsum](../../ferramentas/gerador-lorem/) |
| Pré-visualizar Markdown | [Preview Markdown](../../ferramentas/preview-markdown/) |
| Codificar URL | [Codificador de URL](../../ferramentas/codificador-url/) |
| Entidades HTML | [Entidades HTML](../../ferramentas/entidades-html/) |
| Cores (HEX/RGB/HSL) | [Seletor de Cor](../../ferramentas/seletor-cor/) |

## Fluxos úteis

### Depurar um JWT

1. Decodifique o token no [JWT Decoder](../../ferramentas/jwt-decoder/).
2. Confira `exp` (expirou?), `iss` e `aud`.
3. Lembre: decodificar não é verificar a assinatura.

### Limpar um JSON de API

1. Formate no [Formatador de JSON](../../ferramentas/formatador-json/).
2. Se o erro persistir, compare com a versão anterior no [Text Diff](../../ferramentas/text-diff/).
3. Minifique antes de enviar de volta.

### Escrever para um limite

1. Redija no editor que preferir.
2. Cole no [Contador de Palavras](../../ferramentas/contador-palavras/).
3. Ajuste título (60), meta description (155) e o corpo.

### Investigar um texto estranho

Base64 suspeito? Decodifique. Acento quebrado? Teste entidades HTML. Caracteres invisíveis? Compare os dois textos no diff.

## Privacidade em primeiro lugar

Tokens de acesso, contratos e dados de clientes não deveriam passar por servidores de terceiros. Como todas as ferramentas do SLIT.IO rodam em JavaScript/WebAssembly no navegador, você pode até ficar offline depois de abrir a página (o site é um PWA).

## Dica: instale como app

No navegador do celular ou do PC, use "Instalar aplicativo" / "Adicionar à tela de início" para abrir as ferramentas como um app, sem loja.

## Perguntas frequentes

### Todas são gratuitas?
Sim, sem cadastro.

### Meus textos são enviados?
Não. O processamento é local no navegador.

### Funciona offline?
Depois do primeiro carregamento, sim, para a maioria das ferramentas.

## Conclusão

Tenha o kit de texto à mão: comece pelo [hub de ferramentas](../../ferramentas/) e escolha pela tarefa. Menos abas, menos upload, menos risco.
