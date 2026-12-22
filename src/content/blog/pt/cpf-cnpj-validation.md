---
lang: pt
title: "CPF e CNPJ: Como Funcionam os Dígitos Verificadores (e Como Validar)"
description: "Entenda o que é CPF/CNPJ, como o cálculo dos dígitos verificadores funciona, por que validar antes de salvar no banco e por que nunca colar documentos reais em sites aleatórios."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["cpf", "cnpj", "validação", "documento", "privacidade"]
---

## O que são CPF e CNPJ?

- **CPF**: Cadastro de Pessoas Físicas, 11 dígitos, identifica uma pessoa no sistema tributário brasileiro.
- **CNPJ**: Cadastro Nacional da Pessoa Jurídica, 14 dígitos, identifica empresas.

Ambos têm um formato com máscara (CPF: 000.000.000-00; CNPJ: 00.000.000/0000-00) e dois **dígitos verificadores** calculados a partir dos anteriores.

## Como funciona o dígito verificador

O algoritmo é simples e público:

1. Multiplique cada dígito por um peso.
2. Some os resultados.
3. Calcule o resto da divisão por 11.
4. Se o resto for 0 ou 1, o dígito é 0; caso contrário, é 11 − resto.

No CPF, os pesos vão de 10 a 2 para o primeiro dígito e de 11 a 2 para o segundo. No CNPJ, são dois conjuntos de pesos que começam em 5 e 6. O segundo dígito entra depois que o primeiro já foi calculado.

## Por que validar antes de salvar?

- **Evitar erro de digitação**: um dígito trocado passa em qualquer checagem de tamanho, mas não no verificador.
- **Melhorar formulários**: aviso imediato ao usuário em vez de erro no backend.
- **Higiene de dados**: planilhas e CRM cheios de documentos inválidos quebram integrações e relatórios.
- **Não é prova de existência**: o validador confirma o formato matemático, não que o número existe ou está ativo - isso só a Receita Federal sabe. Para isso, existe a consulta oficial (com dados do titular).

## Cuidados com privacidade

CPF é dado pessoal (LGPD). Cole em sites que você confia e que processam localmente - o [Validador de CPF e CNPJ](../../ferramentas/validador-cpf-cnpj/) roda no navegador, sem enviar nada a servidor.

Nunca cole documentos reais em sites aleatórios de "consulta" ou "gerador".

## Formatar e validar

1. Abra o [Validador de CPF e CNPJ](../../ferramentas/validador-cpf-cnpj/).
2. Digite ou cole o número - a máscara é aplicada enquanto você digita.
3. O tipo (CPF/CNPJ) é detectado pelo tamanho e o resultado aparece na hora.

## Perguntas frequentes

### 111.111.111-11 é válido?
Não. Sequências repetidas passam na matemática, mas não são documentos reais - o validador as rejeita.

### A validação consulta a Receita?
Não. Só confere formato e dígitos verificadores.

### Serve para CNPJ alfanumérico?
Sim. O novo formato da Receita (letras nas 12 primeiras posições e 2 dígitos verificadores numéricos) é aceito - o validador converte cada caractere pelo valor ASCII menos 48, como o padrão oficial.

### Posso gerar CPF válido para testes?
Use dados fictícios marcados claramente como teste; gerar documentos para se passar por outra pessoa pode ser fraude.

## Conclusão

Validar CPF/CNPJ é uma checagem barata que evita dados ruins e erros de cadastro. Use o [Validador de CPF e CNPJ](../../ferramentas/validador-cpf-cnpj/) localmente - e trate esses números como dados pessoais.
