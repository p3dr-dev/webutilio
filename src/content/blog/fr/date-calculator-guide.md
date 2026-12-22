---
lang: fr
title: "Différence Entre Dates : Comment Compter Jours, Semaines et Âge (Sans Bug de Fuseau)"
description: "Comprenez comment compter les jours entre des dates, l'effet des années bissextiles et des mois de 28-31 jours, le bug classique de fuseau horaire et comment calculer l'âge exact sûrement."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["dates", "différence entre dates", "âge", "calculatrice"]
---

## Compter des jours paraît simple, mais non

Combien de jours entre le 1er et le 31 janvier ? 30. Entre le 28 février 2024 et le 1er mars 2024 ? 2 (2024 est bissextile). En 2023, le même intervalle donnerait 1 jour.

Les trois ennemis du calcul de dates :

- **Des mois de tailles différentes** (28, 29, 30 ou 31 jours)
- **Les années bissextiles** (multiples de 4, sauf les siècles non multiples de 400)
- **Le fuseau horaire** et l'heure d'été

## Le bug classique de fuseau horaire

En JavaScript, `new Date('2024-01-01')` est interprété comme **UTC** (pour les dates ISO), mais `new Date(2024, 0, 1)` est en **heure locale**. Mélanger les deux, ou utiliser des dates avec heure, peut produire une erreur d'un jour entier.

Pour des différences de dates calendaires, il faut normaliser en UTC à minuit (c'est ce que fait SLIT.IO) :

```js
const d = new Date(Date.UTC(année, mois - 1, jour));
Math.round((b - a) / 86_400_000); // jours
```

## Jours calendaires vs « années, mois et jours »

- **Jours calendaires** : le total (ex. : 8 844).
- **Décomposition** : « 24 ans, 2 mois et 14 jours » - plus lisible.

La décomposition demande du soin : ajouter des mois « au calendrier » a des cas ambigus (31 janvier + 1 mois = 29 ou 28 février ?). La règle utilisée : avancer des mois entiers (en bornant au dernier jour du mois quand le jour n'existe pas) et compter le reste en jours.

## Âge exact

Pour l'âge, la même décomposition avec la date du jour comme fin donne années/mois/jours. L'année de naissance seule ne suffit pas - une personne née en décembre peut avoir un an de moins jusqu'à la date exacte.

## Cas d'usage

- Échéances de contrats et garanties
- Jours avant un événement ou un paiement
- Âge exact dans des formulaires et examens
- Durée de projet entre deux dates
- Différence entre dates d'un tableur

## Pas à pas

1. Ouvrez la [Calculatrice de Dates](../../outils/calculatrice-dates/).
2. Choisissez les dates de début et de fin.
3. Voyez le total en jours, en semaines et la décomposition en années/mois/jours.

Tout est calculé dans votre navigateur, en UTC (sans bug de fuseau).

## Questions fréquentes

### L'ordre des dates compte-t-il ?
Non - le résultat est toujours positif.

### Comment compter les jours ouvrés ?
La calculatrice affiche les jours ouvrés (du lundi au vendredi) entre les dates. Les jours fériés ne sont pas déduits - utilisez le calendrier officiel pour cela.

### Les années bissextiles sont-elles prises en compte ?
Oui, c'est l'une des raisons pour lesquelles le compte a un 29 février.

## Conclusion

La différence entre dates exige du soin avec les années bissextiles, la taille des mois et les fuseaux. Utilisez la [Calculatrice de Dates](../../outils/calculatrice-dates/) pour le bon nombre en quelques secondes.