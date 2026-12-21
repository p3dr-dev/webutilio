---
lang: fr
title: "Recadrer une image : ratios, pixels et pourquoi le faire dans le navigateur"
description: "Comment recadrer des photos avec précision, quand verrouiller un ratio (1:1, 16:9), ce qui arrive à la qualité en exportant PNG, JPEG ou WebP, et pourquoi traiter localement."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["image", "recadrage", "photo", "confidentialité"]
---

## Recadrer n'est pas redimensionner

- **Recadrer** choisit une partie de l'image et jette le reste ; les pixels restants ne changent pas.
- **Redimensionner** rééchantillonne toute l'image vers de nouvelles dimensions ; cela peut flouter les détails.

Pour cadrer un visage, retirer des bords ou isoler un détail, recadrez. Pour un fichier plus léger en gardant tout, utilisez le [Redimensionneur d'Image](../../outils/redimensionner-image/).

## Quand verrouiller un ratio

Les ratios verrouillés évitent le retravail :

| Ratio | Usage courant |
|-------|---------------|
| 1:1 | photo de profil, Instagram, marketplaces |
| 4:3 / 3:2 | photos d'appareil, présentations |
| 16:9 | couverture vidéo, bannière, slide |
| 9:16 | stories, reels, TikTok |

Avec `Libre`, vous réglez largeur et hauteur indépendamment : pratique pour les schémas et captures d'écran.

## Qualité : PNG, JPEG ou WebP

- **PNG** : sans perte, idéal pour captures d'écran, logos et transparence. Fichier plus gros.
- **JPEG** : plus petit, mais réencode ; utilisez une qualité élevée (90 %+) pour éviter le flou.
- **WebP** : plus petit que le JPEG à qualité perçue égale ; parfait pour le web.

Le recadrage lui-même ne perd rien : la zone choisie est copiée à sa résolution d'origine. La perte ne vient que du réencodage dans des formats avec perte.

## Coordonnées en pixels

Les outils sérieux affichent X, Y, largeur et hauteur en pixels de l'image d'origine, pas de l'écran. Cela rend les recadrages reproductibles (par ex. `x=320, y=180, largeur=800, hauteur=800`) et permet de réutiliser le même cadrage sur plusieurs projets.

## Pourquoi dans le navigateur

Photos de documents, captures de conversations, examens : des images que vous ne voulez pas envoyer au serveur d'un site quelconque. Le recadrage par canvas se fait sur votre machine.

Ouvrez le [Recadreur d'Image](../../outils/recadrer-image/) et essayez.
