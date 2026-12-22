---
lang: pt
title: "Binário, Decimal e Hexadecimal: Como Converter (e Por Que Programadores Usam Hex)"
description: "Entenda bases numéricas, como converter na mão, a relação hex↔binário (4 bits por dígito), por que hexadecimal aparece em cores, permissões e IPv6, e os erros mais comuns."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["binário", "hexadecimal", "base numérica", "desenvolvedor", "conversor"]
---

## Bases: a mesma quantidade, escritas diferentes

Nosso sistema decimal é só uma convenção: dez símbolos e o valor de cada posição multiplicado por potências de 10. Qualquer inteiro maior que 1 pode ser base:

```
255 (decimal) = 11111111 (binário) = 377 (octal) = ff (hexadecimal)
```

O computador trabalha em binário (bit = 0 ou 1). Octal e hexadecimal existem para humanos escreverem binário de forma curta.

## A relação mágica hex ↔ binário

Cada dígito hexadecimal vale exatamente **4 bits**:

```
f    = 1111
a    = 1010
0xff = 1111 1111 = 255
```

Do mesmo jeito, cada dígito octal vale 3 bits. Por isso hex é o formato natural para bytes: **2 dígitos = 1 byte**.

## Onde hexadecimal aparece

- **Cores CSS**: `#8B5CF6` = três bytes (R, G, B)
- **Permissões de arquivo no Unix**: `755`
- **Endereços IPv6**: `2001:db8::1`
- **Endereço MAC**: `00:1A:2B:3C:4D:5E`
- **Dumps de memória e depuração**
- **Identificadores de hash**: SHA-256 em 64 dígitos hex

## Convertendo na mão

**Decimal → binário**: divida por 2, anote os restos de baixo para cima.

```
13 / 2 = 6 resto 1
 6 / 2 = 3 resto 0
 3 / 2 = 1 resto 1
 1 / 2 = 0 resto 1
13 = 1101
```

**Binário → hex**: agrupe de 4 em 4 bits a partir da direita.

```
1101 0110 = d6
```

## Erros comuns

- **Confundir prefixo com número**: `0x` (hex), `0b` (binário), `0o` (octal) são convenções de linguagem. `010` em JavaScript antigo era octal; hoje é 10.
- **Zero à esquerda**: `0010` não é "dez em binário" - é 2.
- **Bit x byte**: 8 bits = 1 byte. "20 Mbps" de internet são 20 megabits por segundo ≈ 2,5 MB/s.
- **Números negativos**: complemento de dois não é "só um sinal".
- **Estouro de precisão**: números acima de 2^53 perdem precisão em JavaScript (`Number`); use BigInt.

## Passo a passo

1. Abra o [Conversor de Bases](../../ferramentas/conversor-bases/).
2. Cole o número.
3. Escolha a base de entrada.
4. Veja binário, octal, decimal e hexadecimal de uma vez.

Tudo roda no seu navegador, com BigInt (sem limite de 32/64 bits).

## Perguntas frequentes

### Qual base o computador usa?
Binário internamente; hex e octal são atalhos legíveis.

### Hex é case-sensitive?
Não: `ff` e `FF` são o mesmo valor.

### Como converter um número gigante?
Use o conversor (BigInt) - calculadoras comuns perdem precisão acima de 2^53.

## Conclusão

Entender bases é entender como o computador representa dados. Use o [Conversor de Bases](../../ferramentas/conversor-bases/) para conferir na hora e lembre: hex não é "outra matemática", é binário escrito de forma compacta.
