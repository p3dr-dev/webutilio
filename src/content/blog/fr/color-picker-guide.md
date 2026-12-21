---
lang: fr
title: "Couleurs HEX, RGB et HSL : Comment Convertir et Choisir des Palettes"
description: "Comprenez les modèles de couleur utilisés en CSS et en design, comment convertir HEX en RGB et HSL, quand utiliser chacun, le contraste accessible et des astuces pour des palettes cohérentes."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["couleur", "design", "css", "accessibilité"]
---

## Pourquoi plusieurs formats de couleur ?

Une couleur à l'écran est un mélange de lumière rouge, verte et bleue (RGB). Les formats ne sont que des façons différentes d'écrire le même mélange :

- **HEX** (`#8B5CF6`) : compact, le standard en CSS et dans les outils de design.
- **RGB** (`rgb(139, 92, 246)`) : direct, pratique quand on travaille par canaux.
- **HSL** (`hsl(258, 90%, 66%)`) : teinte, saturation et luminosité - le plus intuitif pour ajuster une couleur.
- **OKLCH** (`oklch(0.66 0.18 290)`) : moderne, perceptuellement uniforme ; de plus en plus utilisé dans les design systems.

## HEX vs RGB : conversion

HEX, c'est du RGB en hexadécimal, deux chiffres par canal :

```
#8B5CF6  ->  R: 8B (139)  G: 5C (92)  B: F6 (246)
```

`#FFF` est l'abréviation de `#FFFFFF` (chaque chiffre est doublé). Le canal supplémentaire optionnel est l'alpha : `#8B5CF680` correspond à 50 % d'opacité.

## Quand utiliser HSL

HSL sépare ce que l'œil comprend : `hsl(258, 90%, 66%)` c'est « violet, très saturé, clair ». Ajuster la luminosité pour générer hover, disabled ou des versions plus claires de la même couleur devient trivial :

- Base : `hsl(258, 90%, 66%)`
- Hover : `hsl(258, 90%, 58%)` (plus foncé)
- Fond doux : `hsl(258, 90%, 96%)`

Pour générer des échelles à partir d'une couleur de marque, c'est le chemin le plus rapide.

## Contraste et accessibilité

Une jolie couleur n'est pas une couleur lisible. Le WCAG définit des contrastes minimaux entre texte et fond :

- **4,5:1** pour le texte normal (AA)
- **3:1** pour le texte large et les composants d'interface
- **7:1** pour AAA

Exemple concret : du texte blanc sur du jaune clair échoue lamentablement. Avant de publier, calculez le contraste (de nombreux vérificateurs existent en ligne) et gardez le daltonisme en tête - n'utilisez jamais la couleur comme seul indicateur d'état (erreur/succès ont aussi besoin d'une icône ou d'un texte).

## Pas à pas avec le sélecteur

1. Ouvrez le [Sélecteur de Couleur](../../outils/selecteur-couleur/).
2. Choisissez une couleur visuellement ou saisissez une valeur HEX/RGB/HSL.
3. Copiez la valeur dans le format utilisé par votre CSS.

Le traitement est local - rien ne quitte le navigateur.

## Astuces pour des palettes cohérentes

- Choisissez **1 couleur primaire**, 1 neutre dominant et 1 accent.
- Générez des variations en HSL (même teinte, luminosités différentes).
- Vérifiez le contraste avant de tomber amoureux de la combinaison.
- Réutilisez des tokens (`--color-primary`, `--color-muted`) au lieu de disperser des HEX dans le code.
- Testez en mode clair et sombre - la même couleur se perçoit différemment sur fond sombre.
- Évitez plus de 3 couleurs « fortes » en concurrence.

## Erreurs courantes

- Utiliser du gris pur pour du texte sur fond coloré (ça paraît « sale »).
- Choisir une couleur par son nom (« bleu ») au lieu de la valeur exacte.
- Ignorer les états hover/focus.
- Utiliser une opacité faible pour du texte (le contraste chute).
- Ne pas documenter la palette.

## Conclusion

HEX, RGB et HSL décrivent la même couleur - choisissez le format selon la tâche : HEX pour écrire, HSL pour ajuster, RGB quand vous avez besoin des canaux. Utilisez le [Sélecteur de Couleur](../../outils/selecteur-couleur/) pour convertir et vérifier les valeurs dans le navigateur.