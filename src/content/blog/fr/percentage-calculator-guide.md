---
lang: fr
title: "Pourcentages : Comment Calculer à la Main, Remises et le Piège de la Hausse puis Baisse"
description: "Les quatre formules de pourcentage qui résolvent presque tout, pourquoi +10 % puis -10 % ne ramène pas à la valeur d'origine, et la différence entre point de pourcentage et pour cent."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["pourcentage", "mathématiques", "calculatrice", "finance"]
---

## Les quatre formules qui résolvent presque tout

| Question | Formule | Exemple |
|----------|---------|---------|
| Combien font X % de Y ? | `(X / 100) × Y` | 20 % de 150 = 30 |
| X représente quel pourcentage de Y ? | `(X / Y) × 100` | 30 sur 150 = 20 % |
| Variation de A à B | `((B - A) / A) × 100` | 150 → 180 = +20 % |
| Appliquer X % à Y | `Y × (1 + X/100)` | 200 + 10 % = 220 |

Une remise, c'est la dernière formule avec X négatif : `200 × (1 - 0.15) = 170`.

## Le piège : +10 % puis −10 %

Un produit à 100 € monte de 10 % → 110 €. Puis baisse de 10 % → 99 €, pas 100 €.

Chaque pourcentage s'applique à une base différente. En multiplicatif : `1.10 × 0.90 = 0.99`. C'est pourquoi des remises successives ne s'additionnent pas : 10 % + 10 % de remise = `0.9 × 0.9 = 0.81`, soit 19 % au total - pas 20 %.

## Point de pourcentage vs pour cent

Un taux d'intérêt passe de 2 % à 3 % :

- Il a augmenté de **1 point de pourcentage** (2 → 3).
- Il a augmenté de **50 %** en relatif `((3-2)/2)×100`.

Les deux affirmations sont vraies et signifient des choses différentes. Dans la presse et les contrats, vérifiez quelle métrique est utilisée.

## Pourcentages au quotidien

- **Pourboire** : 10 % = valeur ÷ 10.
- **Remise** : multipliez par `(1 - remise/100)`.
- **Augmentation** : multipliez par `(1 + augmentation/100)`.
- **Intérêts composés** : appliquez la formule plusieurs fois (ou `(1+i)^n`).

## Faites les calculs dans votre navigateur

La [Calculatrice de Pourcentage](../../outils/calculatrice-pourcentage/) exécute les quatre calculs en direct, accepte la virgule décimale - et rien n'est envoyé à des serveurs.