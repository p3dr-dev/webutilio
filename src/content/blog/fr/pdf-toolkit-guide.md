---
lang: fr
title: "Fusionner des PDF, extraire des pages et image en PDF sans envoyer de fichiers"
description: "Comment fusionner des PDF, extraire des plages de pages et convertir des images en PDF directement dans le navigateur, sans upload - et que faire si le PDF est protégé par mot de passe."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["pdf", "fichiers", "confidentialité", "utilitaire"]
---

## Pourquoi traiter les PDF localement ?

Un PDF contient souvent un contrat, un examen, une facture ou un CV : des documents que vous ne devriez pas envoyer au serveur d'un site inconnu. La bonne nouvelle : les bibliothèques JavaScript modernes (comme pdf-lib) font le gros du travail dans le navigateur lui-même.

## Ce que vous pouvez faire

### 1. Fusionner plusieurs PDF

Pratique pour combiner factures, chapitres, pièces jointes ou scans. L'ordre des fichiers dans la liste définit l'ordre des pages du PDF final.

### 2. Extraire des pages

Besoin d'une partie d'un gros document ? Indiquez la plage, par exemple :

- `5` - seulement la page 5
- `1-3` - pages 1 à 3
- `2-3,5,8-10` - en combinant plages et pages isolées

Le PDF d'origine n'est pas modifié : un nouveau fichier est généré.

### 3. Images en PDF

Photos et scans (JPG/PNG) deviennent un seul PDF, page par page. JPG et PNG gardent leur qualité d'origine ; les autres formats sont d'abord convertis en PNG.

## PDF protégé par mot de passe

Si le fichier demande un mot de passe, l'outil peut échouer ou produire un résultat corrompu. Ouvrez le PDF dans un lecteur, enregistrez une copie non protégée (imprimer en PDF fonctionne aussi) et réessayez.

## Étape par étape

1. Ouvrez la [Boîte à outils PDF](../../outils/boite-a-outils-pdf/).
2. Choisissez le mode : fusionner, extraire des pages ou images en PDF.
3. Ajoutez les fichiers (ou glissez-déposez-les).
4. Cliquez sur générer et téléchargez le résultat.

Tout se passe dans votre onglet : aucun fichier n'est envoyé à un serveur.
