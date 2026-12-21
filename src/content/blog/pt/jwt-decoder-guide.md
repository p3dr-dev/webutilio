---
lang: pt
title: "JWT Decoder: O Que É um JSON Web Token e Como Inspecionar com Segurança"
description: "Entenda a estrutura header.payload.signature de um JWT, a diferença entre decodificar e verificar, erros comuns (token expirado, alg none) e como debugar sem vazar dados."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["jwt", "json web token", "autenticação", "segurança", "desenvolvedor"]
---

## O que é um JWT?

JSON Web Token (JWT) é um formato compacto para transportar informações assinadas entre partes. Você o encontra em quase todo lugar: header `Authorization: Bearer`, cookies de sessão, links de confirmação, integrações OAuth.

Um JWT tem três partes separadas por ponto:

```
header.payload.signature
```

- **header** – algoritmo e tipo: `{"alg":"HS256","typ":"JWT"}`
- **payload** – as claims: `{"sub":"123","exp":1766352000,"role":"admin"}`
- **signature** – assinatura criptográfica dos dois primeiros blocos

Cada parte é Base64URL, não criptografia. **Qualquer pessoa que tenha o token consegue ler o payload.** JWT garante integridade, não sigilo.

## Decodificar x verificar

Essa é a distinção mais importante:

- **Decodificar**: converter Base64URL de volta para JSON. Qualquer pessoa faz isso.
- **Verificar**: checar se a assinatura é válida com a chave correta e se as claims (`exp`, `iss`, `aud`) estão dentro do esperado. Isso exige a chave secreta/pública, que nunca deve estar no cliente.

Um decoder mostra o conteúdo; ele não autentica ninguém. Nunca tome decisão de autorização só porque o payload decodificado diz `"role":"admin"` — sem verificar a assinatura, qualquer um edita o payload.

## Passo a passo

1. Abra o [JWT Decoder](../../ferramentas/jwt-decoder/).
2. Cole o token.
3. Veja header, payload formatado e datas (`exp`, `iat`, `nbf`) convertidas.

O processamento é local: nenhum token sai do seu navegador. Ainda assim, trate tokens de produção como senhas: prefira tokens de teste ao debugar.

## Erros comuns ao debugar

### Token expirado

`exp` é um timestamp Unix em segundos. Se estiver no passado, o servidor deve rejeitar. Compare com `Date.now() / 1000`.

### Clock skew

Servidor e cliente com relógios diferentes rejeitam tokens "válidos". Muitas libs aceitam uma tolerância de alguns segundos.

### Header usa outro alg

Se o token foi assinado com `RS256` e o servidor verifica como `HS256` (ou aceita `none`), há brecha grave. Sempre fixe o algoritmo esperado no servidor.

### Payload com caracteres estranhos

Base64URL não é o mesmo que Base64 padrão: `-` e `_` em vez de `+` e `/`, e sem padding `=`. Decoders corretos tratam isso.

### Token cortado

Colar um JWT truncado (comum em logs) gera erro de parse. Confira se as três partes estão completas.

## Boas práticas

- Não coloque dados sensíveis no payload (ele é legível).
- Use `exp` curto e refresh tokens.
- Verifique sempre `alg`, `iss` e `aud` no servidor.
- Guarde tokens em cookies `HttpOnly` quando possível, não em `localStorage`.

## Conclusão

JWT é fácil de ler e precisa ser tratado com cuidado. Use o [JWT Decoder](../../ferramentas/jwt-decoder/) para inspecionar tokens localmente e lembre: decodificar não é verificar.
