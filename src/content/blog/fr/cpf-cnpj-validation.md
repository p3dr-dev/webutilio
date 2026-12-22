---
lang: fr
title: "CPF et CNPJ : Comment Fonctionnent les Chiffres de Contrôle (et Comment Valider)"
description: "Comprenez ce que sont CPF/CNPJ, comment les chiffres de contrôle sont calculés, pourquoi valider avant d'enregistrer en base et pourquoi ne jamais coller de vrais documents sur des sites au hasard."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["cpf", "cnpj", "validation", "document", "confidentialité"]
---

## Que sont CPF et CNPJ ?

- **CPF** : registre fiscal des personnes physiques au Brésil, 11 chiffres, identifie une personne.
- **CNPJ** : registre national des personnes morales, 14 chiffres, identifie les entreprises.

Les deux ont un format masqué (CPF : 000.000.000-00 ; CNPJ : 00.000.000/0000-00) et deux **chiffres de contrôle** calculés à partir des précédents.

## Comment fonctionne le chiffre de contrôle

L'algorithme est simple et public :

1. Multipliez chaque chiffre par un poids.
2. Additionnez les résultats.
3. Calculez le reste de la division par 11.
4. Si le reste vaut 0 ou 1, le chiffre est 0 ; sinon, c'est 11 − reste.

Pour le CPF, les poids vont de 10 à 2 pour le premier chiffre et de 11 à 2 pour le second. Pour le CNPJ, deux séries de poids commencent à 5 et 6. Le second chiffre est calculé après le premier.

## Pourquoi valider avant d'enregistrer ?

- **Éviter les fautes de frappe** : un chiffre inversé passe tout contrôle de longueur, mais pas le chiffre de contrôle.
- **Améliorer les formulaires** : retour immédiat au lieu d'une erreur côté backend.
- **Hygiène des données** : tableurs et CRM remplis de documents invalides cassent les intégrations et les rapports.
- **Ce n'est pas une preuve d'existence** : le validateur confirme le format mathématique, pas que le numéro existe ou est actif - seul le fisc brésilien le sait. Pour cela, il y a la consultation officielle.

## Précautions de confidentialité

Le CPF est une donnée personnelle (LGPD). Ne le collez que sur des sites de confiance qui traitent localement - le [Validateur de CPF et CNPJ](../../outils/validateur-cpf-cnpj/) tourne dans votre navigateur sans rien envoyer à un serveur.

Ne collez jamais de vrais documents sur des sites « consultation » ou « générateur » au hasard.

## Formater et valider

1. Ouvrez le [Validateur de CPF et CNPJ](../../outils/validateur-cpf-cnpj/).
2. Saisissez ou collez le numéro - le masque s'applique pendant la frappe.
3. Le type (CPF/CNPJ) est détecté par la longueur et le résultat apparaît immédiatement.

## Questions fréquentes

### 111.111.111-11 est-il valide ?
Non. Les séquences répétées passent les calculs, mais ce ne sont pas de vrais documents - le validateur les rejette.

### La validation consulte-t-elle le fisc ?
Non. Elle vérifie seulement le format et les chiffres de contrôle.

### Gère-t-elle le CNPJ alphanumérique ?
Oui. Le nouveau format du fisc (lettres aux 12 premières positions et 2 chiffres de contrôle numériques) est accepté - le validateur convertit chaque caractère par sa valeur ASCII moins 48, comme le standard officiel.

### Puis-je générer un CPF valide pour des tests ?
Utilisez des données fictives clairement marquées comme tests ; générer des documents pour usurper l'identité peut être une fraude.

## Conclusion

Valider CPF/CNPJ est un contrôle bon marché qui évite des données fausses et des erreurs d'enregistrement. Utilisez le [Validateur de CPF et CNPJ](../../outils/validateur-cpf-cnpj/) localement - et traitez ces numéros comme des données personnelles.