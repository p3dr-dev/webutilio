---
lang: fr
title: "Base64 : qu'est-ce que c'est, quand l'utiliser (et quand l'éviter)"
description: "Base64 n'est pas du chiffrement. Comprenez l'encodage Base64, à quoi il sert vraiment (JSON, data URLs, pièces jointes, JWT), les erreurs courantes et comment encoder/décoder localement."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["base64", "encodage", "sécurité", "développeur"]
---

## Qu'est-ce que Base64 ?

Base64 est un **encodage** qui représente des données binaires avec seulement 64 caractères sûrs pour le texte : `A-Z`, `a-z`, `0-9`, `+` et `/` (avec `=` de remplissage). Il existe pour transporter des octets dans des systèmes qui n'acceptent que du texte.

Le contenu ne change pas : décoder rend exactement les octets d'origine. C'est une conversion de format, comme écrire un nombre dans une autre base.

## Base64 N'EST PAS du chiffrement

C'est l'erreur la plus courante : Base64 semble brouillé, mais n'importe qui le décode en quelques secondes. N'utilisez jamais Base64 pour cacher un mot de passe, un jeton ou une donnée sensible. Pour la confidentialité, utilisez un vrai chiffrement (AES-256, par exemple dans le Chiffreur de Fichiers).

## À quoi ça sert vraiment

- **JSON et API** : envoyer des octets (image, PDF, certificat) dans du texte JSON.
- **Data URLs** : `data:image/png;base64,...` intégré dans HTML/CSS.
- **E-mail (MIME)** : les pièces jointes voyagent en Base64.
- **JWT** : l'en-tête et la charge utile sont du Base64URL (variante avec `-` et `_`, sans remplissage).
- **Basic Auth** : `utilisateur:motdepasse` encodé - toujours avec HTTPS par-dessus.
- **SVG inline et certificats** (PEM) : `-----BEGIN CERTIFICATE-----` est du Base64 de DER.

## Le coût : ~33 % plus gros

3 octets deviennent 4 caractères, donc le texte est environ 33 % plus gros que le binaire. Pour les gros fichiers, préférez envoyer le binaire direct (multipart) plutôt que du Base64 dans du JSON.

## Étape par étape

1. Ouvrez l'outil [Base64](../../outils/base64/).
2. Collez le texte ou chargez le fichier.
3. Choisissez encoder ou décoder.
4. Copiez le résultat.

Tout tourne en local : vos données ne sont envoyées à aucun serveur.

## Erreurs courantes

- **Décoder du texte qui n'est pas du Base64** : seuls 64 caractères sont valides ; tout autre provoque une erreur.
- **Confondre les variantes** : Base64URL utilise `-` et `_` ; le remplissage `=` peut manquer.
- **Caractères accentués** : encodez les octets en UTF-8, pas la chaîne dans un vieil encodage.
- **Lignes coupées** : MIME insère un saut tous les 76 caractères ; supprimez-les avant de décoder.

## Conclusion

Base64 sert à **transporter**, pas à protéger. Utilisez l'outil [Base64](../../outils/base64/) pour encoder et décoder localement, et rappelez-vous : si le but est la sécurité, Base64 ne la donne pas.
