---
lang: fr
title: "Générateur de mot de passe : comment créer des mots de passe forts (et mémorables) en 2026"
description: "Comprenez ce qui rend un mot de passe fort, les erreurs courantes, les phrases de passe mémorables et comment utiliser un générateur local sans rien exposer."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["générateur de mot de passe", "mot de passe sécurisé", "sécurité", "2fa", "confidentialité"]
---

## Qu'est-ce qui rend un mot de passe fort ?

La force vient de l'**entropie** : le nombre d'essais qu'un attaquant devrait faire pour le deviner. En pratique, deux facteurs :

- **Longueur** (le plus important)
- **Variété du jeu de caractères** (lettres, chiffres, symboles)

Un mot de passe de 8 caractères avec symboles est plus faible qu'une phrase de passe de 20 caractères composée seulement de lettres. Chaque caractère en plus multiplie les possibilités ; chaque caractère vaut plus que n'importe quel symbole.

## Aléatoires x phrases de passe

**Mot de passe aléatoire** (`k9#Qv!2mXp@7Lz`) : excellent pour les comptes importants, mais difficile à retenir. À réserver à ce qui reste dans le gestionnaire.

**Phrase de passe** (`cheval-batterie-herbe-fenetre`) : des mots aléatoires concaténés. Bien plus facile à mémoriser pour une entropie comparable. Meilleur choix pour le mot de passe maître du gestionnaire ou l'unique que vous mémorisez.

L'idéal : les deux. Une phrase de passe pour le maître, des aléatoires pour le reste.

## Les erreurs qui annulent un mot de passe fort

- **Réutiliser** le même mot de passe sur plusieurs sites : une fuite compromet tout.
- **Ne changer que la fin** (`Pass123!` → `Pass123@`) : les attaquants testent ces variantes automatiquement.
- **Utiliser des données personnelles** : noms, dates, équipes, surnoms.
- **Le garder dans un bloc-notes** ou un tableur du bureau.
- **Ne pas activer la 2FA** : mot de passe fort + second facteur, c'est la combinaison qui protège vraiment.

## Étape par étape avec le générateur

1. Ouvrez le [Générateur de Mot de Passe](../../outils/generateur-mot-de-passe/).
2. Choisissez la longueur (16+ pour les comptes importants, 20+ pour le maître).
3. Sélectionnez les types de caractères.
4. Copiez et gardez dans le gestionnaire de mots de passe.

La génération se fait dans votre navigateur avec `crypto.getRandomValues`, la source d'aléa cryptographique du navigateur. Le mot de passe n'est envoyé à aucun serveur et n'est pas journalisé.

## Le gestionnaire fait partie de la solution

Un mot de passe unique et fort par service n'est réaliste qu'avec un gestionnaire. Choisissez-en un de confiance, protégez-le par une longue phrase de passe + 2FA et synchronisez entre appareils.

## Astuce : vérifiez les fuites

Après avoir changé les mots de passe importants, vérifiez si vos e-mails apparaissent dans des fuites connues (haveibeenpwned.com) et priorisez les services les plus critiques : e-mail, banque, GitHub, Google.

## Conclusion

Mot de passe fort = longueur + aléa + unicité + 2FA. Utilisez le [Générateur de Mot de Passe](../../outils/generateur-mot-de-passe/) pour créer les vôtres localement et un gestionnaire pour ne pas avoir à les mémoriser.
