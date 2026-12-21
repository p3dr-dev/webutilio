---
lang: pt
title: "UUID: O Que É, Versões (v4, v7) e Quando Usar em Bancos de Dados"
description: "Entenda o formato UUID, a diferença entre v4 aleatório e v7 ordenável por tempo, riscos de colisão, uso como chave primária e por que v1 pode vazar dados."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["uuid", "banco de dados", "desenvolvedor", "segurança"]
---

## O que é um UUID?

UUID (Universally Unique Identifier) é um identificador de 128 bits, escrito como 32 dígitos hexadecimais em cinco grupos:

```
123e4567-e89b-12d3-a456-426614174000
```

A ideia é ser único sem precisar de coordenação central - dois computadores offline podem gerar IDs sem risco prático de colisão.

## Versões que importam

### UUID v4 (aleatório)

122 bits aleatórios. É o mais comum: sem significado embutido, ótimo para identificadores públicos, chaves de API e IDs de recursos. Colisão é estatisticamente irrelevante (equivalente a sortear o mesmo grão de areia duas vezes).

Gere com `crypto.randomUUID()` no navegador ou `uuid.uuid4()` no Python - nunca com `Math.random()`, que não é criptográfico.

### UUID v7 (ordenável por tempo)

Os primeiros 48 bits são um timestamp em milissegundos, seguidos de aleatoriedade. Isso o torna **ordenável**, o que faz enorme diferença em bancos de dados: inserções ficam no fim do índice B-tree em vez de espalhadas, evitando fragmentação e perda de performance.

Se você precisa de UUID como chave primária, **v7 costuma ser a melhor escolha moderna**.

### UUID v1 (tempo + MAC)

Inclui o endereço MAC da máquina e timestamp. Além de previsível, **pode vazar informação do dispositivo**. Evite em identificadores expostos ao público.

## UUID x auto-increment

| | UUID | Auto-increment |
|---|---|---|
| Unicidade distribuída | sim | depende do banco |
| Tamanho | 16 bytes (36 em texto) | 4-8 bytes |
| Performance de índice | depende da versão | excelente |
| Segurança/enumeração | difícil de adivinhar | fácil (1, 2, 3...) |
| Merge entre bancos | trivial | problemático |

Para IDs expostos em URL (evitar enumeração), UUID v4/v7 é melhor. Para tabelas internas gigantes, um inteiro ou ULID pode ser mais eficiente.

## Passo a passo

1. Abra o [Gerador de UUID](../../ferramentas/gerador-uuid/).
2. Escolha quantos IDs precisa.
3. Copie a lista.

A geração usa aleatoriedade segura do navegador e é local - nada é enviado.

## Erros comuns

- Usar `Math.random()` em vez de `crypto`.
- Truncar o UUID "para ficar menor" - cada bit removido aumenta a chance de colisão.
- Usar v1 em URL pública.
- Usar v4 em chave primária de tabela com milhões de inserts por dia (prefira v7/ULID).

## Conclusão

UUID resolve unicidade distribuída. Escolha v4 para IDs públicos e v7 para chaves primárias. Gere no [Gerador de UUID](../../ferramentas/gerador-uuid/) com aleatoriedade segura.
