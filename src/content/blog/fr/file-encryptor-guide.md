---
lang: fr
title: "Chiffrer des Fichiers dans le Navigateur avec AES-256 : Guide Pratique"
description: "Comment protéger des fichiers sensibles avec AES-256-GCM sans les envoyer à un serveur : mot de passe fort, ce qui arrive si vous l'oubliez, quand l'utiliser et le pas à pas."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["chiffrement", "aes-256", "sécurité", "fichier", "confidentialité"]
---

## Pourquoi chiffrer un fichier ?

Une sauvegarde cloud, un document avec des données clients, un contrat, une photo de pièce d'identité : à un moment, le fichier quitte votre ordinateur et passe par des services tiers. Chiffrer avant l'envoi garantit que, même en cas de fuite, le fichier est inutilisable sans le mot de passe.

Chiffrer n'est pas la même chose qu'un mot de passe ZIP. Un ZIP protégé utilise un schéma faible et vulnérable aux attaques par dictionnaire ; AES-256-GCM est un chiffrement authentifié de niveau professionnel.

## Comment l'outil procède

Le [Chiffreur de Fichiers](../../outils/chiffrer-fichier/) utilise la Web Crypto API dans votre navigateur, au sein d'un Web Worker :

1. Génère un **sel** et un **IV** aléatoires pour chaque fichier.
2. Dérive la clé de votre mot de passe avec **PBKDF2-SHA-256** (le sel bloque les tables précalculées et fait que le même mot de passe produit des clés différentes).
3. Chiffre avec **AES-256-GCM**, qui masque les données et détecte toute altération.

Sel et IV sont placés au début du fichier `.enc` ; sans eux, même le bon mot de passe échoue. Le mot de passe lui-même n'est jamais stocké.

## Et si j'oublie le mot de passe ?

Rien ne peut être fait : le fichier est irrécupérable. Ce n'est pas un bug, c'est ce qui fait fonctionner le chiffrement - personne, pas même vous, n'y accède sans le mot de passe. Enregistrez-le dans un gestionnaire avant de chiffrer.

## Pas à pas

1. Ouvrez le [Chiffreur de Fichiers](../../outils/chiffrer-fichier/).
2. Sélectionnez le fichier.
3. Saisissez un mot de passe long (16+ caractères, idéalement une phrase unique).
4. Téléchargez le `.enc` et stockez-le où vous voulez.
5. Pour restaurer, utilisez le mode déchiffrer avec le même mot de passe.

Rien n'est envoyé : tout le traitement se fait dans l'onglet du navigateur.

## Quand l'utiliser

- Avant d'envoyer des sauvegardes/fichiers sensibles vers Drive, Dropbox, e-mail ou WhatsApp.
- Envoyer des documents à quelqu'un par un canal non sécurisé (transmettez le mot de passe par un autre canal).
- Garder des copies locales de documents avec des données personnelles.
- Archiver ce que vous ne voulez pas voir exposé en cas de compromission de compte.

## Conseils de mot de passe

- Utilisez une phrase longue et unique (`nuit-bleue-train-sable-42`), pas « 123456 ».
- Ne réutilisez jamais le mot de passe de votre e-mail ou de votre banque.
- Si vous devez partager le mot de passe, utilisez un canal autre que le fichier (voix, messagerie séparée).

## Limites honnêtes

- Si le navigateur est compromis (extension malveillante), le mot de passe peut être capturé pendant la saisie.
- Le chiffrement ne remplace pas les sauvegardes : un fichier corrompu reste corrompu.
- Les très gros fichiers dépendent de la mémoire de l'appareil.

## Conclusion

Chiffrer localement offre l'un des meilleurs rapports effort/protection qui existent. Utilisez le [Chiffreur de Fichiers](../../outils/chiffrer-fichier/), gardez le mot de passe dans votre gestionnaire et dormez mieux.