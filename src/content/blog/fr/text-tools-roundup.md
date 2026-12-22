---
lang: fr
title: "Outils de Texte Gratuits : Compteur, JSON, Base64, Diff et Plus (Guide)"
description: "Quel outil utiliser pour chaque tâche de texte : compter des mots, formater du JSON, encoder du Base64, comparer des textes, tester une regex, décoder un JWT et convertir la casse - tout dans le navigateur."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["outils", "texte", "développeur", "confidentialité", "json"]
---

## Pourquoi autant d'outils de texte ?

Le texte est le format le plus courant des données sensibles : logs, tokens, contrats, e-mails, configurations. Les outils de texte sont petits mais utilisés tous les jours - et c'est précisément pour cela que les traiter localement compte : rien ne quitte votre navigateur dans SLIT.IO.

## Quel outil pour chaque tâche

| Tâche | Outil |
|---|---|
| Valider CPF/CNPJ | [ouvrir](../../outils/validateur-cpf-cnpj/) |
| Compter mots, caractères et temps de lecture | [ouvrir](../../outils/compteur-mots/) |
| Formater/valider du JSON | [ouvrir](../../outils/formatteur-json/) |
| Encoder/décoder du Base64 | [ouvrir](../../outils/base64/) |
| Comparer deux versions d'un texte | [ouvrir](../../outils/text-diff/) |
| Tester des expressions régulières | [ouvrir](../../outils/regex-tester/) |
| Inspecter un JWT | [ouvrir](../../outils/jwt-decoder/) |
| Générer un hash (SHA-256, MD5...) | [ouvrir](../../outils/generateur-hash/) |
| Convertir casse et camelCase | [ouvrir](../../outils/convertisseur-casse/) |
| Convertir un timestamp en date | [ouvrir](../../outils/convertisseur-timestamp/) |
| Générer du texte de remplissage | [ouvrir](../../outils/generateur-lorem/) |
| Prévisualiser du Markdown | [ouvrir](../../outils/apercu-markdown/) |
| Encoder une URL | [ouvrir](../../outils/encodeur-url/) |
| Entités HTML | [ouvrir](../../outils/entites-html/) |
| Couleurs (HEX/RGB/HSL) | [ouvrir](../../outils/selecteur-couleur/) |

## Flux utiles

### Déboguer un JWT

1. Décodez le token dans le JWT Decoder.
2. Vérifiez exp (expiré ?), iss et aud.
3. Rappelez-vous : décoder n'est pas vérifier la signature.

### Nettoyer du JSON d'API

1. Formatez dans le Formateur JSON.
2. Si l'erreur persiste, comparez avec la version précédente dans Text Diff.
3. Minifiez avant de le renvoyer.

### Écrire pour une limite

1. Rédigez dans votre éditeur.
2. Collez dans le Compteur de Mots.
3. Ajustez titre (60), meta description (155) et le corps.

### Enquêter sur un texte bizarre

Du Base64 suspect ? Décodez-le. Des accents cassés ? Essayez les entités HTML. Des caractères invisibles ? Comparez les deux textes dans le diff.

## La confidentialité d'abord

Tokens d'accès, contrats et données clients ne devraient pas passer par des serveurs tiers. Comme tous les outils SLIT.IO tournent en JavaScript/WebAssembly dans le navigateur, vous pouvez même passer hors ligne après avoir ouvert la page (le site est une PWA).

## Astuce : installez-le comme app

Dans le navigateur du téléphone ou de l'ordinateur, utilisez « Installer l'application » / « Ajouter à l'écran d'accueil » pour ouvrir les outils comme une app, sans store.

## Questions fréquentes

### Tous sont-ils gratuits ?
Oui, sans inscription.

### Mes textes sont-ils envoyés ?
Non. Le traitement est local dans le navigateur.

### Cela fonctionne-t-il hors ligne ?
Après le premier chargement, oui, pour la plupart des outils.

## Conclusion

Gardez le kit de texte à portée : commencez par le [hub d'outils](../../outils/) et choisissez selon la tâche. Moins d'onglets, moins d'envois, moins de risque.
