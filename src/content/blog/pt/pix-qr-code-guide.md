---
lang: pt
title: "QR Code Pix: Como Gerar um BR Code Válido (Com e Sem Valor)"
description: "Entenda o que o QR Code Pix carrega, a diferença entre código estático e de cobrança, como gerar o BR Code correto com CRC16 no navegador e os erros que fazem o banco não reconhecer."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["pix", "qr code", "pagamento", "brasil", "receber"]
---

## O que é o QR Code Pix?

O QR Code Pix é a representação visual do **BR Code**: um payload de texto no padrão EMV que contém a chave Pix do recebedor, o nome, a cidade e, opcionalmente, o valor. O app do banco lê o texto e monta a transferência ou cobrança.

Ou seja: o QR não "guarda dinheiro" nem acessa sua conta. Ele só carrega informações que o app do pagador usa para preencher uma transferência Pix. Qualquer pessoa com a chave pode gerar um QR para a mesma chave - por isso a tela de confirmação do banco sempre mostra o recebedor antes de pagar.

## Estático x com valor

- **Sem valor (estático)**: o pagador digita quanto quer pagar. Bom para doação, gorjeta e recebimento geral.
- **Com valor**: o valor vai embutido no payload (campo 54). Bom para preço fixo, produto ou link de pagamento.

No BR Code, o indicador de iniciação muda: código reutilizável quando não há valor, de uso único quando há.

## O que existe dentro do payload

```
00 02 01               versão do formato
01 02 11|12            iniciação (11 = reutilizável, 12 = uso único)
26 xx                  00 br.gov.bc.pix + 01 <chave>
52 04 0000             categoria de comerciante
53 03 986              moeda: real
54 xx <valor>          valor (opcional)
58 02 BR               país
59 xx <nome>           recebedor (até 25)
60 xx <cidade>         cidade (até 15)
62 xx 05 xx <txid>     identificador
63 04 <CRC16>          checksum
```

Cada campo é **ID + tamanho (2 dígitos) + conteúdo**. O último campo é o **CRC16/CCITT-FALSE** calculado sobre todo o payload anterior - se estiver errado, o banco rejeita.

## Por que o QR comum com a chave em texto não funciona

Um gerador genérico de QR vai codificar algo como "minha-chave@pix.com". O app do banco não reconhece isso como BR Code: falta a estrutura EMV e o CRC. Para cobrança, precisa do payload completo.

## Passo a passo

1. Abra o [Gerador de QR Code](../../ferramentas/gerador-qrcode/).
2. Escolha a aba **Pix (Brasil)**.
3. Informe a chave Pix, o nome do recebedor, a cidade e, se quiser, valor e txid.
4. Baixe o PNG e **teste no app do seu banco antes de imprimir ou divulgar**.

## Dicas e segurança

- **Chave**: pode ser CPF/CNPJ, e-mail, telefone ou chave aleatória.
- **Nome/cidade**: use sem acentos, como o padrão espera (a ferramenta limpa automaticamente).
- **Teste sempre**: leia o QR com o app do banco e confira o recebedor.
- **Não cole QR de terceiros em cobrança própria** - o dinheiro vai para quem está no payload.
- **Impressão**: contraste alto e tamanho mínimo de ~2×2 cm.
- **Imposto e nota**: Pix recebido em conta pessoal não substitui emissão de nota para venda.

## Erros comuns

- Gerar QR de texto com a chave Pix dentro (não é cobrança).
- CRC inválido por montar o payload na mão.
- Valor com vírgula em vez de ponto (27.90).
- Nome ou cidade longos demais (truncam e mudam o payload).
- Divulgar um QR de valor fixo sem indicar o valor - o pagador só descobre na tela do banco.

## Perguntas frequentes

### O QR Code Pix expira?
O estático não expira. Cobranças dinâmicas (geradas por PSP) podem expirar.

### Posso receber em qualquer banco?
Sim, a chave Pix funciona entre bancos. O app do pagador resolve a instituição.

### O QR mostra meu saldo ou dados pessoais?
Não. Mostra apenas chave, nome, cidade, valor e txid.

### Preciso de máquina ou taxa?
Para QR estático, não. Taxas dependem de quem processa a cobrança.

## Conclusão

O QR Pix é um texto EMV bem estruturado - e um único caractere errado (o CRC) invalida tudo. Use o [Gerador de QR Code](../../ferramentas/gerador-qrcode/) na aba Pix, teste no banco e só depois divulgue.
