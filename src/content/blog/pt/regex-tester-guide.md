---
lang: pt
title: "Testador de Regex: Como Testar Expressões Regulares sem Quebrar Nada"
description: "Aprenda a testar regex online com segurança: flags, âncoras, gananciosidade, grupos, armadilhas de backtracking (ReDoS) e uma checklist antes de levar o padrão para o código."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["regex", "expressão regular", "desenvolvedor", "segurança"]
---

## O que é regex?

Expressão regular é uma mini-linguagem para descrever padrões em texto: validar e-mail, extrair números de um log, renomear arquivos, encontrar trechos em código. Praticamente toda linguagem tem suporte nativo.

O problema é que regex é fácil de escrever e difícil de ler. Um testador permite ver o padrão funcionando (ou quebrando) em casos reais antes de colocá-lo em produção.

## Conceitos que aparecem em todo teste

- **Flags**: `i` (ignora maiúsculas), `g` (todas as ocorrências), `m` (multilinha), `s` (ponto casa quebra de linha), `u` (unicode).
- **Âncoras**: `^` início, `$` fim. Sem elas, o padrão casa no meio do texto.
- **Classes**: `[a-z]`, `\d`, `\w`, `\s`.
- **Quantificadores**: `*` (0+), `+` (1+), `?` (0 ou 1), `{2,5}`.
- **Ganancioso x preguiçoso**: `.*` tenta o máximo possível; `.*?` tenta o mínimo.
- **Grupos**: `(...)` captura, `(?:...)` agrupa sem capturar.

## Passo a passo

1. Abra o [Testador de Regex](../../ferramentas/regex-tester/).
2. Digite o padrão e o texto de teste.
3. Ative as flags e veja as correspondências e grupos capturados.

Tudo roda no navegador - útil quando o texto testado tem dados reais que você não quer enviar a um servidor.

## Erros comuns

### Escapar errado

Em código, a regex costuma ser uma string: `"\d+"` em vez de `\d+`. Isso gera `\\d+` e o padrão deixa de funcionar. Teste com o padrão final, não com o intermediário.

### Esquecer as âncoras

`\d{3}` casa "abc123def". Se você quer exatamente três dígitos, use `^\d{3}$`.

### Ponto não casa quebra de linha

Sem a flag `s`, `.` para no `\n`. Em textos multilinha isso muda o resultado.

### Gananciosidade

`<.*>` em `<b>a</b>` casa a string inteira. Use `<.*?>` ou uma classe negada `<[^>]+>`.

## Segurança: cuidado com ReDoS

Alguns padrões têm backtracking exponencial. `(a+)+$` em uma sequência longa de `a` pode travar o processo - um ataque conhecido como ReDoS. Em servidor, isso vira negação de serviço.

Dicas:
- Evite grupos aninhados com quantificadores.
- Prefira classes explícitas a `.*`.
- Limite o tamanho do input antes de aplicar regex.
- Em sistemas críticos, use motores sem backtracking (RE2, Rust regex).

## Validar e-mail com regex?

Um regex simples resolve a maioria dos casos (`^[^@\s]+@[^@\s]+\.[^@\s]+$`), mas o RFC do e-mail é absurdamente complexo. Valide o formato de forma básica e confirme por e-mail enviado - não tente provar o impossível com regex.

## Checklist antes de usar o padrão

1. Teste casos válidos, inválidos e limites (string vazia, unicode, muito longa).
2. Confirme flags no ambiente real (JavaScript, Python, Go e PHP divergem).
3. Use âncoras.
4. Pense no pior input possível (ReDoS).
5. Deixe um caso de teste automatizado no seu código.

## Conclusão

Teste antes de confiar. O [Testador de Regex](../../ferramentas/regex-tester/) mostra correspondências, grupos e flags localmente - e a checklist acima evita os erros que só aparecem em produção.
