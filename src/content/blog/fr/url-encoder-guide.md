---
lang: fr
title: "Encoder une URL : qu'est-ce que le percent-encoding et comment l'utiliser sans casser les liens"
description: "Quand utiliser encodeURIComponent ou encodeURI, pourquoi les espaces deviennent %20 et comment encoder et décoder des URL localement, sans envoyer de données à des serveurs."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["url", "encoding", "développeur", "web"]
---

## Que signifie encoder une URL ?

Les URL n'acceptent qu'un ensemble limité de caractères ASCII. Quand une adresse contient un espace, un accent, un emoji ou des symboles réservés (`?`, `&`, `=`, `#`), ils doivent devenir une représentation sûre : le **percent-encoding**, où chaque octet s'écrit `%` suivi de deux chiffres hexadécimaux.

- Un espace devient `%20`
- `é` (UTF-8 : `C3 A9`) devient `%C3%A9`
- `&` devient `%26`

Sans cela, `https://site.com/recherche?q=café & lait` casse : le `&` démarre un autre paramètre et l'espace termine l'URL.

## encodeURIComponent vs encodeURI

C'est la confusion la plus courante :

- **encodeURIComponent** échappe tout, y compris `/ ? & = #`. À utiliser pour une **valeur** de paramètre, un nom de fichier, un terme de recherche.
- **encodeURI** préserve les caractères structurels de l'URL (`https://`, `/`, `?`, `&`, `=`). À utiliser pour une **URL complète** dont la structure est déjà en place.

Règle simple : si la chaîne devient une partie de l'URL, utilisez la version composant ; si la chaîne est déjà l'URL, utilisez la version complète.

## Erreurs courantes

1. **Encoder deux fois** : `%20` devient `%2520` (le `%` devient `%25`). Si vous recevez une valeur déjà encodée, décodez-la avant de réencoder.
2. **`+` n'est pas un espace dans l'URL** : `+` ne signifie espace que dans les données de formulaire (`application/x-www-form-urlencoded`). Dans l'URL, l'espace est `%20`.
3. **Encoder toute l'URL avec encodeURIComponent** : `https://` devient `https%3A%2F%2F` et le lien ne fonctionne plus.
4. **Confondre encodage et sécurité** : ce n'est pas la même chose. Si la valeur va dans du HTML, l'échappement correct est différent (voir l'[outil d'entités HTML](../../outils/entites-html/)).

## Comment encoder et décoder localement

Ouvrez l'[Encodeur d'URL](../../outils/encodeur-url/), collez le texte, choisissez encoder ou décoder et copiez le résultat. Le traitement se fait entièrement dans votre navigateur : pratique quand l'URL contient un jeton, un e-mail ou un paramètre interne.

## Résumé

- Valeur de paramètre : `encodeURIComponent`
- URL complète : `encodeURI`
- Vous avez reçu quelque chose d'encodé ? Décodez-le une seule fois.
