---
lang: fr
title: "Intérêts Composés : Formule, Exemple et Comment les Simuler dans le Navigateur"
description: "Comprenez la formule des intérêts composés (avec et sans versements), convertissez un taux annuel en mensuel, voyez un exemple chiffré et les erreurs les plus courantes en simulation d'investissement."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["intérêts composés", "investissement", "finance", "mathématiques"]
---

## Qu'est-ce que l'intérêt composé ?

L'intérêt composé est un intérêt qui produit lui-même des intérêts. Au lieu de calculer toujours sur le montant initial, chaque période calcule sur le **solde accumulé** - c'est pourquoi la croissance est exponentielle, pas linéaire.

Einstein (de façon apocryphe) l'a appelé « la huitième merveille du monde ». Les mathématiques, elles, sont simples.

## La formule

Sans versements :

```
M = C × (1 + i)^n
```

- **M** : montant final
- **C** : capital initial
- **i** : taux par période (décimal : 1 % = 0,01)
- **n** : nombre de périodes

Avec un versement mensuel fixe (en fin de mois) :

```
M = C × (1 + i)^n + A × [((1 + i)^n - 1) / i]
```

Où **A** est le versement.

## Exemple chiffré

1 000 € initiaux, 1 % par mois, sur 24 mois :

- Sans versement : M = 1000 × 1,01^24 ≈ **1 269,73 €**
- Avec 200 €/mois : M ≈ 1 269,73 + 200 × [(1,01^24 − 1)/0,01] ≈ **6 678,05 €**
- Total investi : 1 000 + 24 × 200 = **5 800 €**
- Intérêts gagnés : **878,05 €**

Remarquez que les intérêts accélèrent vers la fin - l'effet boule de neige.

## Taux annuel vs mensuel (l'erreur classique)

Ne divisez jamais le taux annuel par 12 pour obtenir l'équivalent mensuel. La conversion correcte :

```
i_mensuel = (1 + i_annuel)^(1/12) - 1
```

Exemple : 12 % par an → (1,12)^(1/12) − 1 ≈ **0,949 % par mois** (pas 1 %).

Diviser par 12 surestime le résultat. La [Calculatrice d'Intérêts Composés](../../outils/calculatrice-interets-composes/) utilise un taux mensuel - convertissez d'abord.

## L'intérêt nominal n'est pas le rendement réel

Avec 5 % d'inflation annuelle, un rendement nominal de 12 % devient ~6,7 % réel :

```
réel = (1 + nominal) / (1 + inflation) - 1
```

Soustrayez aussi impôts et frais avant de comparer des investissements.

## Erreurs courantes en simulation

- **Taux dans la mauvaise unité** : mensuel dans une formule annuelle (ou l'inverse).
- **Versement en début vs fin de mois** : cela change le résultat (en début de mois, un mois de plus).
- **Ignorer impôts et frais**.
- **Confondre pourcentage et point de pourcentage** : de 1 % à 1,5 %, c'est +0,5 point, pas +0,5 %.
- **Supposer un rendement fixe** : les investissements varient ; une simulation est un scénario, pas une promesse.

## Pas à pas

1. Ouvrez la [Calculatrice d'Intérêts Composés](../../outils/calculatrice-interets-composes/).
2. Saisissez le montant initial et le versement mensuel.
3. Entrez le taux mensuel (%) et la durée en mois.
4. Comparez solde final, total investi et intérêts gagnés dans le tableau année par année.

Tout est calculé dans votre navigateur.

## Conclusion

L'intérêt composé est l'argument le plus fort pour commencer tôt et ne pas toucher à l'argent. Utilisez la [Calculatrice d'Intérêts Composés](../../outils/calculatrice-interets-composes/) pour tester des scénarios - et rappelez-vous que les performances passées ne garantissent pas les futures.