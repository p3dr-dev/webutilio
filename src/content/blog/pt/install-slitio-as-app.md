---
lang: pt
title: "Como Instalar o SLIT.IO como App (PWA) no Celular e no Computador"
description: "O SLIT.IO é um PWA: instale no Android, iPhone ou desktop para abrir em um toque e usar offline depois do primeiro acesso. Passo a passo e solução de problemas."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["pwa", "instalar", "offline", "aplicativo", "celular"]
---

## O que é um PWA?

PWA (Progressive Web App) é um site que se comporta como aplicativo: abre em uma janela própria, tem ícone na tela inicial, funciona offline depois do primeiro carregamento e atualiza sozinho. Sem loja de aplicativos, sem instalação de APK, sem atualização manual.

O SLIT.IO é um PWA - todas as [ferramentas](../../ferramentas/) rodam no navegador e ficam em cache para uso offline.

## Instalar no Android (Chrome)

1. Abra o SLIT.IO no Chrome.
2. Toque no menu (⋮) no canto superior direito.
3. Escolha **"Instalar aplicativo"** (ou "Adicionar à tela inicial").
4. Confirme - o ícone aparece junto aos seus apps.

Se a opção não aparecer: atualize o Chrome, verifique se está em HTTPS (o site é) e se não está em aba anônima.

## Instalar no iPhone/iPad (Safari)

1. Abra o SLIT.IO no **Safari** (no iOS, outros navegadores não instalam PWA).
2. Toque no botão **Compartilhar** (quadrado com seta).
3. Escolha **"Adicionar à Tela de Início"**.
4. Toque em "Adicionar".

O app abre em tela cheia, como um app nativo.

## Instalar no computador (Chrome/Edge)

1. Abra o site no navegador.
2. Clique no ícone de instalação na barra de endereço (ou menu → "Instalar SLIT.IO").
3. Confirme - ele abre em janela própria e aparece no menu iniciar/aplicativos.

## Funciona offline?

Sim, depois do primeiro acesso: o service worker guarda as páginas e scripts. As ferramentas que dependem de modelos de IA (remover fundo) precisam do modelo baixado uma vez - depois funcionam offline também.

Se uma página aparecer desatualizada, feche e reabra o app: ele busca a versão nova em segundo plano.

## Atualizar e desinstalar

- **Atualizar**: nada a fazer - o app se atualiza sozinho ao abrir com internet.
- **Desinstalar (Android)**: toque e segure o ícone → "Desinstalar".
- **iPhone**: toque e segure o ícone → "Remover app" → "Excluir da Tela de Início".
- **Desktop**: ícone do app → menu → "Desinstalar".

Desinstalar não apaga seus dados: o histórico de ferramentas recentes fica no armazenamento do navegador.

## Por que instalar?

- Abre em um toque, sem digitar URL.
- Tela cheia, sem distração de abas.
- Uso offline (útil em viagem ou internet ruim).
- Sem loja, sem cadastro, sem permissões invasivas.

## Perguntas frequentes

### É um app "de verdade"?
É um app web instalável: roda na engine do navegador, mas com janela, ícone e cache próprios.

### Ocupa espaço?
Pouco - o cache do site (poucos MB; os modelos de IA só se você usar essas ferramentas).

### Consigo instalar em qualquer navegador?
Chrome/Edge no Android e desktop; Safari no iPhone/iPad. Firefox tem suporte parcial.

## Conclusão

Instalar o SLIT.IO leva 15 segundos e deixa as 35 ferramentas a um toque de distância, inclusive offline. Comece pela [home](../../) e escolha o método do seu aparelho.
