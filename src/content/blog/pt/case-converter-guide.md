---
lang: pt
title: "camelCase, snake_case e kebab-case: Guia das Convenções de Nomes"
description: "Entenda as principais convenções de nomenclatura em programação, onde cada uma é usada (JS, Python, CSS, URLs, banco de dados) e como converter textos entre elas sem errar siglas e acentos."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["camelcase", "snake_case", "convenção", "desenvolvedor"]
---

## Por que convenção de nomes importa?

Nomes consistentes tornam o código previsível: `getUserById` parece função em JavaScript, `get_user_by_id` parece função em Python. Cada linguagem/ecossistema tem seu padrão, e misturar estilos no mesmo arquivo é uma das formas mais rápidas de deixar um projeto estranho.

## As convenções mais comuns

| Convenção | Exemplo | Onde é padrão |
|---|---|---|
| camelCase | `userProfile` | JavaScript/TS (variáveis), Java |
| PascalCase | `UserProfile` | Classes, componentes React, tipos |
| snake_case | `user_profile` | Python, Rust, SQL, JSON de APIs |
| SCREAMING_SNAKE | `MAX_RETRIES` | Constantes |
| kebab-case | `user-profile` | CSS, URLs, nomes de arquivos |
| dot.case | `user.profile` | Objetos, configurações |
| Title Case | `User Profile` | Títulos, labels |

## Onde cada uma é usada de verdade

- **JavaScript/TypeScript**: camelCase para variáveis e funções, PascalCase para componentes e tipos, SCREAMING_SNAKE para constantes.
- **Python**: snake_case para tudo, PascalCase para classes.
- **CSS**: kebab-case em classes e propriedades (`background-color`).
- **URLs**: kebab-case é o padrão de SEO (`/ferramentas/conversor-caso/`) - Google trata hífens como separador de palavras.
- **Banco de dados**: snake_case em tabelas e colunas.
- **APIs JSON**: varia - camelCase em APIs JS, snake_case em Python/Ruby. Escolha uma e seja consistente.
- **Nomes de arquivos**: kebab-case evita problemas em sistemas case-insensitive (Windows/macOS).

## Regras práticas ao converter

- **Siglas**: `HTTPServer` vira `http-server` ou `http_server`? Defina uma regra. O mais comum é tratar a sigla como palavra única: `http_server`.
- **Números**: `user2FA`, `user_2fa`, `user-2fa` - decida se o número separa ou gruda.
- **Acentos**: em slugs e identificadores, remova acentos (`ação` → `acao`). Em texto exibido, mantenha.
- **Espaços múltiplos e pontuação**: normalize antes de converter.
- **Case-sensitive**: `UserProfile` e `userprofile` podem ser o mesmo arquivo no Windows e diferentes no Linux.

## Passo a passo

1. Abra o [Conversor de Caixa](../../ferramentas/conversor-caso/).
2. Cole o texto ou uma lista de nomes.
3. Escolha o formato de saída.
4. Copie o resultado.

Processado localmente no navegador.

## Exemplo: de frase para identificador

```
"Meu perfil de usuário" 
  camelCase  -> meuPerfilDeUsuario
  snake_case -> meu_perfil_de_usuario
  kebab-case -> meu-perfil-de-usuario
  CONSTANTE  -> MEU_PERFIL_DE_USUARIO
```

## Conclusão

Escolher uma convenção por contexto (linguagem, URL, banco) e convertê-la sem erro manual evita bugs bobos de digitação. Use o [Conversor de Caixa](../../ferramentas/conversor-caso/) para padronizar listas inteiras de uma vez.
