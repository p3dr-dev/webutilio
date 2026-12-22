---
lang: pt
title: "Glossário: Formatos de Arquivo e Termos que Aparecem nas Ferramentas"
description: "De PNG a PBKDF2: um glossário em português dos formatos, protocolos e termos de segurança que você encontra no SLIT.IO - com links para a ferramenta certa de cada um."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["glossário", "formatos", "segurança", "web", "referência"]
---

## Imagens

### JPG/JPEG
Formato de foto com compressão **com perda**. Universal, sem transparência. Ótimo para fotografias, ruim para texto e capturas de tela.

### PNG
Compressão **sem perda** e transparência. Ideal para logos, ícones e capturas com texto. Costuma ser maior que JPG para fotos.

### WebP
Formato moderno com transparência e animação, geralmente 25-35 % menor que JPG/PNG com qualidade equivalente. Converta no [Conversor de Arquivos](../../ferramentas/conversor-arquivos/).

### AVIF
Ainda mais leve que WebP em muitos casos, com HDR e transparência. Compatibilidade um pouco menor.

### SVG
Imagem **vetorial** descrita em XML: escala infinitamente sem perder nitidez. Para logos e ícones; não serve para fotos.

### HEIC
Formato padrão do iPhone. Precisa ser convertido para JPG/PNG em muitos sistemas.

### EXIF
Metadados embutidos em fotos: câmera, data, **GPS** e mais. Inspecione no [Extrator de EXIF](../../ferramentas/extrator-exif/) e remova antes de publicar.

### Transparência (canal alfa)
Capacidade de um pixel ser parcialmente ou totalmente transparente. Só formatos como PNG e WebP suportam; JPG não.

## Arquivos e compressão

### ZIP
O formato de compactação mais universal: agrupa e comprime arquivos. Crie no [Compactador](../../ferramentas/comprimir-arquivo/) e abra no [Descompactador](../../ferramentas/descompactar-arquivo/).

### TAR
Agrupa arquivos **sem** comprimir. Comum em backups Linux, muitas vezes combinado (\`.tar.gz\`).

### GZ
Compressão do gzip, forte para texto e logs.

### 7z
Alta taxa de compressão, menor compatibilidade.

### Byte
8 bits. Tamanho de arquivo é medido em bytes (KB, MB, GB).

### Bit
Menor unidade de informação (0 ou 1). Velocidade de internet é em **bits** por segundo: 20 Mbps ≈ 2,5 MB/s.

## Texto e dados

### JSON
Formato de dados estruturados por chaves e valores. Formate e valide no [Formatador de JSON](../../ferramentas/formatador-json/).

### CSV
Tabela em texto puro, valores separados por vírgula (ou ponto e vírgula). Ótimo para planilhas e importação.

### Markdown
Linguagem de marcação leve usada em READMEs e blogs. Pré-visualize no [Preview Markdown](../../ferramentas/preview-markdown/).

### Base64
Codificação de bytes em texto (não é criptografia!). Útil em JSON, data URLs e JWT. Use o [Base64](../../ferramentas/base64/).

### JWT
JSON Web Token: token assinado em três partes (header.payload.signature). Decodifique no [JWT Decoder](../../ferramentas/jwt-decoder/) - decodificar não é verificar.

### Hash
"Impressão digital" de dados (SHA-256, MD5...), usada para integridade. Gere no [Gerador de Hash](../../ferramentas/gerador-hash/).

### Regex
Expressão regular: padrão para buscar/validar texto. Teste no [Testador de Regex](../../ferramentas/regex-tester/).

### UTF-8
Codificação de texto que representa acentos e emojis. É o padrão da web.

## Segurança

### Criptografia simétrica
Mesma chave cifra e decifra (ex.: AES). Rápida e usada em arquivos.

### AES-256
Cifra simétrica de 256 bits, um dos padrões mais usados. Use no [Criptografador de Arquivos](../../ferramentas/criptografar-arquivo/).

### AES-GCM
Modo de operação que cifra **e** detecta adulteração (autenticado).

### PBKDF2
Função que transforma uma senha em chave de criptografia lentamente, resistindo a força bruta. Usa um **sal**.

### Sal (salt)
Valor aleatório por arquivo/usuário que impede tabelas pré-computadas e faz a mesma senha gerar chaves diferentes.

### IV
Vetor de inicialização: valor aleatório que garante que o mesmo conteúdo cifrado duas vezes não gere o mesmo resultado.

### Hash de senha
Para senhas use funções **lentas** (Argon2id, bcrypt, scrypt), nunca SHA-256 simples.

## Web e PWA

### PWA
Progressive Web App: site instalável, com ícone, janela própria e uso offline. Instale o SLIT.IO como app no celular ou desktop.

### Service Worker
Script em segundo plano que guarda os arquivos para funcionar offline.

### WebAssembly (WASM)
Binário executado no navegador em alta velocidade, usado por ferramentas como o FFmpeg.wasm.

### Canvas
Área de desenho do navegador usada para recortar, redimensionar e converter imagens.

### Web Crypto API
API nativa de criptografia do navegador, usada no Criptografador e no Gerador de Hash.

## Finanças e medidas

### Juros compostos
Juros que rendem sobre juros acumulados. Simule na [Calculadora de Juros Compostos](../../ferramentas/calculadora-juros-compostos/).

### Tabela Price
Sistema de parcelas fixas em financiamentos.

### SAC
Sistema de amortização constante: parcelas decrescentes e menos juros totais.

### IMC
Índice de massa corporal (peso/altura²): triagem, não diagnóstico. Calcule na [Calculadora de IMC](../../ferramentas/calculadora-imc/).

### bitrate
Quantidade de dados por segundo em vídeo/áudio: o principal fator do tamanho final.

## Conclusão

Guardar este glossário ajuda a decifrar qualquer extensão ou termo que apareça nas ferramentas. Faltou algum? O [hub de ferramentas](../../ferramentas/) tem o resto.