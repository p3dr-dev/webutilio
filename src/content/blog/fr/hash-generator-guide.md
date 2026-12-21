---
lang: fr
title: "Générateur de Hash : SHA-256, MD5 et SHA-1 - Lequel Utiliser ?"
description: "Comprenez ce qu'est un hash, à quoi sert chaque algorithme (SHA-256, SHA-1, MD5), quand ils restent utiles et pourquoi il ne faut jamais stocker un mot de passe avec un hash simple."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["hash", "sha-256", "md5", "sécurité", "développeur"]
---

## Qu'est-ce qu'un hash ?

Une fonction de hash transforme n'importe quelle entrée (texte, fichier, mot de passe) en une sortie de taille fixe. SHA-256 produit toujours 64 caractères hexadécimaux, que l'entrée fasse 1 octet ou 1 Go.

Trois propriétés comptent :

- **Déterministe** : la même entrée donne toujours le même hash.
- **À sens unique** : impossible de « défaire » un hash et de retrouver l'entrée.
- **Sensible** : changer un seul bit change complètement le résultat (effet avalanche).

## À quoi sert le hash en pratique

- **Vérifier l'intégrité** : comparer le hash d'un téléchargement avec celui publié détecte corruption ou altération.
- **Détecter les doublons** : deux fichiers avec le même hash sont (presque sûrement) identiques.
- **Identité de contenu dans les caches/CDN** : ETags et signatures.
- **Signer des données** : avec des clés (HMAC, signatures numériques, JWT).
- **Blockchain et git** : les commits sont identifiés par des hashes.

## Comparaison des algorithmes

### MD5 (128 bits)

Rapide et astronomiquement cassé pour la sécurité : les collisions sont triviales à produire. Encore correct pour un checksum occasionnel (détecter un téléchargement corrompu), mais jamais pour l'intégrité face à un adversaire ni pour des mots de passe.

### SHA-1 (160 bits)

Cassé lui aussi pour les collisions (attaques pratiques depuis 2017). Git l'utilise encore pour compatibilité historique. À éviter dans les nouveaux systèmes.

### SHA-256 (256 bits)

Le standard actuel de la famille SHA-2. Sûr pour l'intégrité, les signatures et l'identification. C'est le choix par défaut.

### SHA-512

Similaire à SHA-256 avec une sortie plus grande ; utile dans des contextes précis, pas « plus sûr » en pratique pour l'usage courant.

## Le piège : les mots de passe NE se stockent PAS avec SHA-256

Un hash rapide est excellent pour des fichiers et catastrophique pour des mots de passe : les GPU testent des milliards de SHA-256 par seconde, et les hashes sont déterministes - deux personnes avec le même mot de passe partagent le même hash, et les plus courants comme « 123456 » sont publics.

Pour les mots de passe, utilisez des fonctions lentes et salées : **Argon2id**, **bcrypt** ou **scrypt**. Elles sont volontairement coûteuses et uniques par utilisateur.

## Pas à pas

1. Ouvrez le [Générateur de Hash](../../outils/generateur-hash/).
2. Collez le texte ou choisissez un fichier.
3. Choisissez l'algorithme (SHA-256 par défaut).
4. Copiez le résultat.

Le calcul est local : aucune donnée ni fichier n'est envoyé à un serveur.

## Comment vérifier un téléchargement

1. Téléchargez le fichier et le hash officiel (souvent dans `SHA256SUMS`).
2. Calculez le hash du fichier téléchargé.
3. Comparez caractère par caractère. Différent ? Le téléchargement est corrompu ou altéré : recommencez.

## Conclusion

Utilisez SHA-256 pour l'intégrité, MD5 seulement pour un checksum occasionnel et jamais un hash simple pour des mots de passe. Le [Générateur de Hash](../../outils/generateur-hash/) fait tout localement.
