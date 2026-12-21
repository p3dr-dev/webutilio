---
lang: pt
title: "Criptografar Arquivos no Navegador com AES-256: Guia Prático"
description: "Como proteger arquivos sensíveis com AES-256-GCM sem enviá-los para servidor: senha forte, o que acontece se você esquecer a senha, quando usar e o passo a passo."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["criptografia", "aes-256", "segurança", "arquivo", "privacidade"]
---

## Por que criptografar um arquivo?

Backup em nuvem, documento com dados de cliente, contrato, foto de documento: em algum momento o arquivo sai do seu computador e passa por serviços de terceiros. Criptografar antes de enviar garante que, mesmo que o arquivo vaze, ele seja inútil sem a senha.

Criptografia é diferente de senha de ZIP. Um ZIP com senha usa um esquema fraco e sujeito a ataque de dicionário; AES-256-GCM é criptografia autenticada de nível profissional.

## Como a ferramenta faz

O [Criptografador de Arquivos](../../ferramentas/criptografar-arquivo/) usa a Web Crypto API no seu navegador, dentro de um Web Worker:

1. Gera um **sal aleatório** e um **IV aleatório** para cada arquivo.
2. Deriva a chave da sua senha com **PBKDF2-SHA-256** (o sal impede tabelas prontas e garante que a mesma senha gere chaves diferentes).
3. Criptografa com **AES-256-GCM**, que além de esconder os dados detecta adulteração.

Sal e IV ficam no início do arquivo `.enc`; sem eles, nem a senha certa decifra. A senha em si nunca é armazenada.

## O que acontece se eu esquecer a senha?

Nada pode ser feito: o arquivo é irrecuperável. Isso não é bug, é o que faz a criptografia funcionar - ninguém, nem você, tem acesso sem a senha. Guarde a senha em um gerenciador antes de criptografar.

## Passo a passo

1. Abra o [Criptografador de Arquivos](../../ferramentas/criptografar-arquivo/).
2. Selecione o arquivo.
3. Digite uma senha longa (16+ caracteres, idealmente uma passphrase única).
4. Baixe o `.enc` e guarde-o onde quiser.
5. Para restaurar, use o modo de decriptação com a mesma senha.

Nada é enviado: todo o processamento acontece na aba do navegador.

## Quando usar

- Antes de subir backup/arquivo sensível para Drive, Dropbox, e-mail ou WhatsApp.
- Enviar documentos para outra pessoa por um canal inseguro (a senha deve ir por outro canal).
- Guardar cópias locais de documentos com dados pessoais.
- Arquivar coisas que você não quer ver expostas em uma invasão de conta.

## Dicas de senha

- Use passphrase longa e única (`noite-azul-trem-areia-42`), não "senha123".
- Nunca reutilize a senha de e-mail ou banco.
- Se precisar passar a senha para alguém, use um canal diferente do arquivo (voz, mensageiro separado).

## Limitações honestas

- Se o navegador for comprometido (extensão maliciosa), a senha pode ser capturada enquanto você digita.
- Criptografia não substitui backup: um arquivo corrompido continua corrompido.
- Arquivos muito grandes dependem da memória do dispositivo.

## Conclusão

Criptografar localmente é uma das melhores relações esforço/proteção que existem. Use o [Criptografador de Arquivos](../../ferramentas/criptografar-arquivo/), guarde a senha no gerenciador e durma melhor.
