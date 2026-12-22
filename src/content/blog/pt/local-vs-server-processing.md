---
lang: pt
title: "Seus Arquivos São Enviados? Como Saber se uma Ferramenta Online Processa Localmente"
description: "Um roteiro prático para descobrir se um site processa seus arquivos no navegador ou no servidor: abas de rede, teste offline, limites de tamanho, políticas e sinais de alerta."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["privacidade", "ferramentas", "segurança", "processamento local"]
---

## Por que isso importa?

Quando você envia um PDF, uma foto de documento ou um JSON com dados de clientes para uma ferramenta online, dois cenários muito diferentes podem acontecer:

- **Processamento local**: o arquivo é lido e transformado na sua própria aba; nada trafega pela internet.
- **Processamento no servidor**: o arquivo é enviado, processado em outra máquina e devolvido - e pode ser armazenado, registrado ou usado para treino.

A interface é idêntica. A diferença está no que acontece nos bastidores, e é sua responsabilidade (ou da empresa) saber.

## Método 1: abra as ferramentas de desenvolvedor

1. Abra a ferramenta e pressione **F12** (ou Ctrl+Shift+I).
2. Vá para a aba **Rede** (Network) e limpe.
3. Use a ferramenta com um arquivo pequeno.
4. Observe requisições com corpo grande (POST/PUT) para o domínio do site ou outro.

Se nenhuma requisição carrega o conteúdo do seu arquivo, ele ficou local. Astro e páginas estáticas também geram requisições de JS/CSS - o que importa é o **corpo com o seu arquivo**.

## Método 2: teste offline

Carregue a página, ative o modo avião/desconecte a internet e tente usar a ferramenta.

- **Continua funcionando** → processamento local (ou já estava em cache).
- **Falha imediatamente** → provavelmente depende do servidor.

## Método 3: olhe os limites e a política

- Ferramentas com limite pequeno de MB e "faça login" costumam processar no servidor.
- A política de privacidade fala em "armazenamento temporário" ou "retenção por X dias"? É sinal de que o arquivo foi enviado.
- Sites open source permitem verificar o código - o melhor sinal possível.

## Método 4: velocidade e tamanho

Processar 500 MB no seu navegador fica limitado pela sua memória e CPU. Se o mesmo arquivo gigante "processa em 2 segundos" com internet lenta, algo aconteceu fora do seu computador.

## Sinais de alerta

- Barra de progresso de upload proporcional ao tamanho do arquivo
- "Seu arquivo será excluído em 24h" (se foi enviado, existe no servidor)
- Ferramenta exige conta para arquivos grandes
- Nenhuma menção ao processamento no navegador
- Resultado idêntico com a internet desligada? Teste - se falhar, era servidor

## O que o SLIT.IO faz

Todas as ferramentas do SLIT.IO rodam com JavaScript e WebAssembly no seu navegador (Canvas, Web Crypto, FFmpeg.wasm, ONNX). Você pode ficar offline após o primeiro carregamento - um PWA. Não há upload de arquivos para processamento.

## Perguntas frequentes

### Processamento local é sempre mais seguro?
Elimina o risco de o arquivo vazar do servidor, mas não protege contra extensões maliciosas no seu navegador. Mantenha o navegador e as extensões sob controle.

### Como sei se um site salvou meu arquivo?
Pela política de privacidade, pelo comportamento da rede e por não haver upload. Sem upload, não há o que salvar no servidor.

### Ferramentas locais podem ser mais lentas?
Em arquivos enormes, sim - seu computador é o limite. Em troca, nada sai do seu dispositivo.

## Conclusão

Antes de enviar documentos sensíveis, gaste 30 segundos: rede, offline, política. Se a ferramenta é local, seus arquivos ficam com você. Comece pelas [ferramentas do SLIT.IO](../../ferramentas/), todas locais.
