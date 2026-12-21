---
lang: fr
title: "Conversion d'unités : facteurs exacts, température et la confusion Go × Gio"
description: "Pourquoi un mile vaut 1609,344 m, comment convertir la température sans oublier le décalage et quand 1 Go ne vaut pas 1024 Mo - avec le convertisseur local de SLIT.IO."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["convertisseur", "unités", "mesures", "utilitaire"]
---

## Des facteurs exacts, pas des approximations

Beaucoup d'unités ont une définition exacte par accord international ; la valeur n'est pas arrondie :

| Conversion | Facteur exact |
|------------|---------------|
| 1 pouce | 2,54 cm |
| 1 pied | 0,3048 m |
| 1 mile | 1609,344 m |
| 1 livre | 0,45359237 kg |
| 1 mille marin | 1852 m |

Des facteurs approximatifs accumulent l'erreur : convertir 100 miles avec 1,6 au lieu de 1,609344 donne déjà 0,9 km d'écart. Le [Convertisseur d'Unités](../../outils/convertisseur-unites/) utilise les facteurs exacts et n'arrondit qu'à l'affichage.

## La température est différente

Longueur et masse sont proportionnelles : il suffit de multiplier. La température, non :

- `°F = °C × 9/5 + 32`
- `K = °C + 273,15`

Le `+ 32` est un décalage. C'est pourquoi 20 °C n'est pas « deux fois plus chaud » que 10 °C, et une simple règle de trois donne des réponses fausses.

## Go × Gio : qui a raison ?

- **Décimal (SI)** : 1 Ko = 1000 o, 1 Go = 1000 Mo. Utilisé par les fabricants de disques et le réseau.
- **Binaire** : 1 Kio = 1024 o, 1 Gio = 1024 Mio. Utilisé par Windows (qui affiche « Go » pour des Gio) et certains systèmes.

C'est pourquoi une « clé USB de 16 Go » apparaît comme ~14,9 Gio dans Windows : même nombre, unité différente. Le convertisseur propose les deux échelles pour comparer.

## Autres catégories utiles

Surface (m², hectares, acres), volume (litres, gallons, tasses), vitesse (km/h, mph, nœuds), temps et données numériques.

Ouvrez le [Convertisseur d'Unités](../../outils/convertisseur-unites/) : le calcul se fait dans votre navigateur, rien n'est envoyé à des serveurs.
