---
lang: fr
title: "Base64 : Ce Que C'est, Quand l'Utiliser (et Quand Non)"
description: "Base64 n'est pas du chiffrement. Comprenez ce qu'est l'encodage Base64, à quoi il sert vraiment (JSON, data URLs, pièces jointes, JWT), les erreurs courantes et comment encoder/décoder localement."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["base64", "encodage", "sécurité", "développeur"]
---

## Qu'est-ce que Base64 ?

Base64 est un **encodage** qui représente des données binaires avec seulement 64 caractères sûrs pour du texte : `A-Z`, `a-z`, `0-9`, `+` et `/` (avec padding `=`). Il existe pour transporter des octets dans des systèmes qui n'acceptent que du texte.

Le contenu ne change pas : le décodage renvoie exactement les octets d'origine. C'est une conversion de format, comme écrire un nombre dans une autre base.

## Base64 n'est PAS du chiffrement

C'est l'erreur la plus courante : Base64 paraît brouillé, mais n'importe qui le décode en quelques secondes. N'utilisez jamais Base64 pour cacher un mot de passe, un token ou une donnée sensible. Pour du secret, utilisez un vrai chiffrement (AES-256, par exemple dans le Chiffreur de Fichiers).

## À quoi il sert vraiment

- **JSON et API** : envoyer des octets (image, PDF, certificat) dans du texte JSON.
- **Data URLs** : `data:image/png;base64,...` intégré dans du HTML/CSS.
- **E-mail (MIME)** : les pièces jointes voyagent en Base64.
- **JWT** : header et payload sont du Base64URL (variante avec `-` et `_`, sans padding).
- **Basic Auth** : `utilisateur:motdepasse` encodé - toujours derrière HTTPS.
- **SVG inline et certificats** (PEM) : le bloc `-----BEGIN CERTIFICATE-----` est du Base64 de DER.

## Le coût : ~33 % plus gros

Chaque 3 octets deviennent 4 caractères, donc le texte est ~33 % plus gros que le binaire. Pour de gros fichiers, préférez envoyer le binaire directement (multipart) plutôt que du Base64 dans du JSON.

## Pas à pas

1. Ouvrez l'outil [Base64](../../outils/base64/).
2. Collez du texte ou chargez un fichier.
3. Choisissez encoder ou décoder.
4. Copiez le résultat.

Tout tourne localement : vos données ne sont envoyées à aucun serveur.

## Erreurs courantes

- **Décoder du texte qui n'est pas du Base64** : seuls 64 caractères sont valides ; tout le reste échoue.
- **Mélanger les variantes** : Base64URL utilise `-` et `_` ; le padding `=` peut manquer.
- **Caractères accentués** : encodez les octets UTF-8, pas une chaîne dans un encodage ancien.
- **Lignes coupées** : MIME coupe tous les 76 caractères ; supprimez les retours à la ligne avant de décoder.

## Conclusion

Base64 sert au **transport**, pas à la protection. Utilisez l'outil [Base64](../../outils/base64/) pour encoder et décoder localement, et rappelez-vous : si le but est la sécurité, Base64 ne la fournit pas.
