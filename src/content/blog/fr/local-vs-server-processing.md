---
lang: fr
title: "Vos Fichiers Sont-ils Envoyés ? Comment Savoir si un Outil en Ligne Traite en Local"
description: "Checklist pratique pour savoir si un site traite vos fichiers dans le navigateur ou sur un serveur : onglet Réseau, test hors ligne, limites de taille, politiques et signaux d'alerte."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["confidentialité", "outils", "sécurité", "traitement local"]
---

## Pourquoi cela compte ?

Quand vous envoyez un PDF, une photo de pièce d'identité ou un JSON contenant des données clients à un outil en ligne, deux choses très différentes peuvent se produire :

- **Traitement local** : le fichier est lu et transformé dans votre propre onglet ; rien ne circule sur Internet.
- **Traitement serveur** : le fichier est envoyé, traité sur une autre machine et renvoyé - et peut être stocké, journalisé ou utilisé pour l'entraînement.

L'interface est identique. La différence se joue en coulisses, et c'est votre responsabilité (ou celle de votre entreprise) de le savoir.

## Méthode 1 : ouvrez les outils de développement

1. Ouvrez l'outil et appuyez sur **F12** (ou Ctrl+Shift+I).
2. Allez dans l'onglet **Réseau** (Network) et videz-le.
3. Utilisez l'outil avec un petit fichier.
4. Cherchez des requêtes avec un gros corps (POST/PUT) vers le domaine du site ou ailleurs.

Si aucune requête ne transporte le contenu de votre fichier, il est resté local. Les pages statiques font aussi des requêtes JS/CSS - ce qui compte, c'est le **corps contenant votre fichier**.

## Méthode 2 : testez hors ligne

Chargez la page, activez le mode avion/coupez Internet et essayez d'utiliser l'outil.

- **Ça fonctionne encore** → traitement local (ou déjà en cache).
- **Ça échoue immédiatement** → cela dépend probablement du serveur.

## Méthode 3 : examinez les limites et la politique

- Les outils avec une petite limite en Mo et « connectez-vous » traitent souvent côté serveur.
- La politique de confidentialité parle de « stockage temporaire » ou de « conservation pendant X jours » ? Indice que le fichier a été envoyé.
- Les sites open source permettent de vérifier le code - le meilleur signal possible.

## Méthode 4 : vitesse et taille

Traiter 500 Mo dans votre navigateur dépend de votre mémoire et de votre CPU. Si le même fichier énorme « se traite en 2 secondes » avec une connexion lente, quelque chose s'est passé hors de votre ordinateur.

## Signaux d'alerte

- Barre de progression d'envoi proportionnelle à la taille du fichier
- « Votre fichier sera supprimé dans 24 h » (s'il a été envoyé, il existe sur un serveur)
- L'outil exige un compte pour les gros fichiers
- Aucune mention de traitement dans le navigateur
- Est-ce que ça échoue sans Internet ? Alors c'était un serveur

## Ce que fait SLIT.IO

Tous les outils SLIT.IO tournent avec JavaScript et WebAssembly dans votre navigateur (Canvas, Web Crypto, FFmpeg.wasm, ONNX). Vous pouvez passer hors ligne après le premier chargement - c'est une PWA. Il n'y a aucun envoi de fichiers pour traitement.

## Questions fréquentes

### Le traitement local est-il toujours plus sûr ?
Il supprime le risque de fuite depuis un serveur, mais ne protège pas contre des extensions malveillantes dans votre navigateur. Gardez navigateur et extensions sous contrôle.

### Comment savoir si un site a enregistré mon fichier ?
Par la politique de confidentialité, le comportement du réseau et l'absence d'envoi. Sans envoi, il n'y a rien à enregistrer côté serveur.

### Les outils locaux peuvent-ils être plus lents ?
Pour d'énormes fichiers, oui - votre ordinateur est la limite. En échange, rien ne quitte votre appareil.

## Conclusion

Avant d'envoyer des documents sensibles, prenez 30 secondes : réseau, hors ligne, politique. Si l'outil est local, vos fichiers restent avec vous. Commencez par les [outils SLIT.IO](../../outils/), tous locaux.