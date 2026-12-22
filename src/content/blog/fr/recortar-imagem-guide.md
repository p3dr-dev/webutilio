---
lang: fr
title: "Recadrage d'Image : Ratios, Pixels et Pourquoi le Faire dans le Navigateur"
description: "Comment recadrer des photos avec précision, quand verrouiller un ratio (1:1, 16:9), ce qu'il advient de la qualité en exportant PNG, JPEG ou WebP, et pourquoi le traitement local compte."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["image", "recadrer", "photo", "confidentialité"]
---

## Recadrer n'est pas redimensionner

- **Recadrer** prend une partie de l'image et jette le reste - les pixels restants sont intacts.
- **Redimensionner** rééchantillonne toute l'image vers de nouvelles dimensions - cela peut flouter les détails.

Pour cadrer un visage, retirer les bords ou isoler un détail, recadrez. Pour un fichier plus léger en gardant tout, utilisez le [Redimensionneur d'Image](../../outils/redimensionner-image/).

## Quand verrouiller un ratio

Les ratios verrouillés évitent le retravail :

| Ratio | Usage courant |
|-------|------------|
| 1:1 | photo de profil, Instagram, marketplaces |
| 4:3 / 3:2 | photos d'appareil, diapositives |
| 16:9 | couvertures vidéo, bannières |
| 9:16 | stories, reels, TikTok |

Avec « Libre », vous définissez largeur et hauteur séparément - pratique pour schémas et captures.

## Qualité : PNG, JPEG ou WebP

- **PNG** : sans perte, idéal pour captures, logos et transparence. Fichier plus gros.
- **JPEG** : plus léger, mais il réencode - utilisez une qualité élevée (90 %+) pour éviter le flou.
- **WebP** : plus léger que JPEG à qualité perçue égale ; excellent pour le web.

Le recadrage lui-même ne perd rien : la zone choisie est copiée à sa résolution d'origine. La perte vient seulement du réencodage en formats avec perte.

## Coordonnées en pixels

Les outils sérieux affichent X, Y, largeur et hauteur en pixels de l'image d'origine - pas en pixels d'écran. Cela rend les recadrages reproductibles (ex. : `x=320, y=180, width=800, height=800`) et permet de réutiliser le même cadrage entre projets.

## Pourquoi dans le navigateur

Photos de documents, captures de chat, examens médicaux : des images que vous ne voulez pas envoyer au serveur d'un site quelconque. Le recadrage Canvas se fait sur votre machine.

Ouvrez le [Recadreur d'Image](../../outils/recadrer-image/) et essayez.