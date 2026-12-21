---
lang: fr
title: "camelCase, snake_case et kebab-case : Guide des Conventions de Nommage"
description: "Comprenez les principales conventions de nommage en programmation, où chacune est utilisée (JS, Python, CSS, URLs, bases de données) et comment convertir du texte entre elles sans casser sigles et accents."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["camelcase", "snake_case", "convention", "développeur"]
---

## Pourquoi les conventions de nommage comptent

Des noms cohérents rendent le code prévisible : `getUserById` ressemble à une fonction JavaScript, `get_user_by_id` à du Python. Chaque langage/écosystème a son standard, et mélanger les styles dans un même fichier est l'un des moyens les plus rapides de rendre un projet étranger.

## Les conventions les plus courantes

| Convention | Exemple | Où c'est le standard |
|---|---|---|
| camelCase | `userProfile` | JavaScript/TS (variables), Java |
| PascalCase | `UserProfile` | Classes, composants React, types |
| snake_case | `user_profile` | Python, Rust, SQL, JSON d'API |
| SCREAMING_SNAKE | `MAX_RETRIES` | Constantes |
| kebab-case | `user-profile` | CSS, URLs, noms de fichiers |
| dot.case | `user.profile` | Objets, configuration |
| Title Case | `User Profile` | Titres, libellés |

## Où chacune est réellement utilisée

- **JavaScript/TypeScript** : camelCase pour variables et fonctions, PascalCase pour composants et types, SCREAMING_SNAKE pour constantes.
- **Python** : snake_case partout, PascalCase pour les classes.
- **CSS** : kebab-case dans les classes et propriétés (`background-color`).
- **URLs** : kebab-case est le standard SEO (`/outils/convertisseur-casse/`) - Google traite les tirets comme séparateurs de mots.
- **Bases de données** : snake_case pour tables et colonnes.
- **API JSON** : cela varie - camelCase dans les API JS, snake_case en Python/Ruby. Choisissez-en une et restez cohérent.
- **Noms de fichiers** : kebab-case évite les problèmes sur les systèmes insensibles à la casse (Windows/macOS).

## Règles pratiques lors de la conversion

- **Sigles** : `HTTPServer` devient-il `http-server` ou `http_server` ? Définissez une règle. Le plus courant est de traiter le sigle comme un mot : `http_server`.
- **Nombres** : `user2FA`, `user_2fa`, `user-2fa` - décidez si le nombre sépare ou colle.
- **Accents** : dans les slugs et identifiants, retirez les accents (`ação` → `acao`). Dans le texte affiché, gardez-les.
- **Espaces multiples et ponctuation** : normalisez avant de convertir.
- **Sensibilité à la casse** : `UserProfile` et `userprofile` peuvent être le même fichier sous Windows et différents sous Linux.

## Pas à pas

1. Ouvrez le [Convertisseur de Casse](../../outils/convertisseur-casse/).
2. Collez le texte ou une liste de noms.
3. Choisissez le format de sortie.
4. Copiez le résultat.

Traité localement dans le navigateur.

## Exemple : d'une phrase à un identifiant

```
"Meu perfil de usuário"
  camelCase  -> meuPerfilDeUsuario
  snake_case -> meu_perfil_de_usuario
  kebab-case -> meu-perfil-de-usuario
  CONSTANTE  -> MEU_PERFIL_DE_USUARIO
```

## Conclusion

Choisir une convention par contexte (langage, URL, base de données) et la convertir sans faute manuelle évite des bugs idiots de frappe. Utilisez le [Convertisseur de Casse](../../outils/convertisseur-casse/) pour standardiser des listes entières d'un coup.