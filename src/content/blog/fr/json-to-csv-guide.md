---
lang: fr
title: "JSON vers CSV : Comment Convertir (et Quand Chaque Format a du Sens)"
description: "Convertissez du JSON en CSV sans perdre de données : tableaux d'objets, champs imbriqués, guillemets et virgules, accents et que faire quand le JSON n'est pas tabulaire. Pas à pas dans votre navigateur."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["json", "csv", "convertisseur", "développeur", "données"]
---

## Pourquoi convertir du JSON en CSV ?

JSON est parfait pour les API et les structures imbriquées. CSV est parfait pour les tableurs, Excel, Google Sheets, l'import en base et les rapports rapides. Convertir entre les deux est courant quand vous recevez du JSON d'une API et voulez l'analyser dans un tableur.

## La forme compte : le JSON "tabulaire"

Un CSV ne représente qu'une table (lignes et colonnes). Le JSON idéal pour la conversion est une **liste d'objets ayant les mêmes clés** :

```json
[
  { "id": 1, "nom": "Ana", "ville": "São Paulo" },
  { "id": 2, "nom": "Bruno", "ville": "Recife" }
]
```

Devient :

```csv
id,nom,ville
1,Ana,São Paulo
2,Bruno,Recife
```

Si le JSON est un objet unique, enveloppez-le dans une liste (`[{ ... }]`). S'il est profondément imbriqué, décidez du sort des sous-objets avant de convertir.

## Problèmes classiques de conversion

### Champs imbriqués

```json
{ "id": 1, "adresse": { "ville": "SP", "uf": "SP" } }
```

Options : aplatir les clés (`adresse.ville`), sérialiser le sous-objet dans une cellule ou l'ignorer. L'outil SLIT.IO aplatit les champs pour ne rien perdre.

### Virgules et guillemets dans les valeurs

Si une valeur contient une virgule, un retour à la ligne ou des guillemets, le CSV doit l'entourer de guillemets doubles et doubler les guillemets internes :

```csv
"...texte, avec virgule..."
"...guillemets ""internes""..."
```

Convertir « à l'œil » casse le fichier. Utilisez un outil qui échappe correctement.

### Accents et encodage

Enregistrez en UTF-8. Excel sous Windows a parfois besoin d'un **BOM** pour reconnaître les accents - si les mots sortent bizarres, importez via « Données > À partir de texte/CSV » en choisissant UTF-8.

### Séparateur

Excel dans certaines langues utilise `;` comme séparateur ; le CSV standard utilise `,`. Beaucoup d'outils permettent de choisir le délimiteur.

## Pas à pas

1. Ouvrez le [Convertisseur de Fichiers](../../outils/convertisseur-fichiers/).
2. Chargez le fichier JSON (ou collez le contenu).
3. Choisissez CSV en sortie.
4. Téléchargez-le et ouvrez le tableur en vérifiant l'encodage.

Tout se passe dans votre navigateur : données d'API, feuilles clients et rapports ne sont envoyés à aucun serveur.

## Quand NE PAS convertir

- Structure profondément imbriquée : le CSV perd la hiérarchie.
- Champs à types variables (liste dans un objet) : aplatissez d'abord.
- Données qui retourneront à l'API : gardez le JSON.
- Fichiers énormes : préférez un traitement par code (Node/Python) au tableur.

## JSON vs CSV en une phrase

JSON préserve la structure ; CSV préserve la simplicité. Convertissez quand la destination est un tableur ou un import tabulaire, et gardez le JSON comme source de vérité.

## Questions fréquentes

### La conversion perd-elle des données ?
Seulement si le JSON contient des structures qui ne tiennent pas en colonnes - c'est pourquoi les champs imbriqués sont aplatis.

### Cela marche avec un gros JSON d'API ?
Oui, limité par la mémoire du navigateur.

### Mon fichier est-il envoyé ?
Non, la conversion est locale.