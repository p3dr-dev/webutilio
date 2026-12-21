---
lang: pt
title: "Gerador de Hash: SHA-256, MD5 e SHA-1 - Qual Usar?"
description: "Entenda o que é um hash, para que serve cada algoritmo (SHA-256, SHA-1, MD5), quando eles ainda são úteis e por que nunca se deve guardar senha com hash simples."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["hash", "sha-256", "md5", "segurança", "desenvolvedor"]
---

## O que é um hash?

Uma função de hash transforma qualquer entrada (texto, arquivo, senha) em uma saída de tamanho fixo. SHA-256 sempre produz 64 caracteres hexadecimais, independentemente de a entrada ter 1 byte ou 1 GB.

Três propriedades importam:

- **Determinístico**: a mesma entrada gera sempre o mesmo hash.
- **Unidirecional**: não dá para "desfazer" o hash e recuperar a entrada.
- **Sensível**: mudar um único bit muda completamente o resultado (efeito avalanche).

## Para que hash serve na prática

- **Verificar integridade**: comparar o hash de um download com o publicado pelo autor detecta corrupção ou adulteração.
- **Detectar duplicatas**: dois arquivos com o mesmo hash são (quase certamente) idênticos.
- **Identificar conteúdo em cache/CDN**: ETags e assinaturas.
- **Assinar dados**: em conjunto com chaves (HMAC, assinaturas digitais, JWT).
- **Blockchain e git**: commits são identificados por hashes.

## Comparando os algoritmos

### MD5 (128 bits)

Rápido e astronomicamente quebrado para segurança: colisões são triviais de gerar. Ainda serve para checksum casual (detectar download corrompido), mas nunca para integridade contra adversário nem para senha.

### SHA-1 (160 bits)

Também quebrado para colisões (ataques práticos desde 2017). Git ainda o usa por compatibilidade histórica. Evite em sistemas novos.

### SHA-256 (256 bits)

O padrão atual da família SHA-2. Seguro para integridade, assinaturas e identificação. É o que você deve escolher por padrão.

### SHA-512

Similar ao SHA-256 com saída maior; útil em contextos específicos, não "mais seguro" na prática para uso comum.

## A armadilha: senha NÃO se guarda com SHA-256

Hash rápido é bom para verificar arquivos e péssimo para senhas: placas de vídeo testam bilhões de SHA-256 por segundo, e hashes são determinísticos - duas pessoas com a mesma senha têm o mesmo hash, e chaves como "123456" têm valores públicos conhecidos.

Para senhas use funções lentas e com sal: **Argon2id**, **bcrypt** ou **scrypt**. Elas são deliberadamente caras e únicas por usuário.

## Passo a passo

1. Abra o [Gerador de Hash](../../ferramentas/gerador-hash/).
2. Cole o texto ou selecione o arquivo.
3. Escolha o algoritmo (SHA-256 por padrão).
4. Copie o resultado.

O cálculo é local - nenhum dado ou arquivo é enviado para servidor.

## Como verificar um download

1. Baixe o arquivo e o hash oficial (geralmente em `SHA256SUMS`).
2. Calcule o hash do arquivo baixado.
3. Compare caractere por caractere. Diferente? O download corrompeu ou foi adulterado: baixe de novo.

## Conclusão

Use SHA-256 para integridade, MD5 só para checksum casual e nunca hash simples para senha. O [Gerador de Hash](../../ferramentas/gerador-hash/) faz tudo localmente.
