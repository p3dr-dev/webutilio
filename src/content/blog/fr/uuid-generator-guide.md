---
lang: fr
title: "UUID : Ce Que C'est, les Versions (v4, v7) et Quand l'Utiliser en Base de Données"
description: "Comprenez le format UUID, la différence entre v4 aléatoire et v7 triable par temps, les risques de collision, l'usage comme clé primaire et pourquoi v1 peut fuiter des données."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["uuid", "base de données", "développeur", "sécurité"]
---

## Qu'est-ce qu'un UUID ?

Un UUID (Universally Unique Identifier) est un identifiant de 128 bits écrit sous forme de 32 chiffres hexadécimaux en cinq groupes :

```
123e4567-e89b-12d3-a456-426614174000
```

L'idée est d'être unique sans coordination centrale - deux ordinateurs hors ligne peuvent générer des IDs sans risque pratique de collision.

## Les versions qui comptent

### UUID v4 (aléatoire)

122 bits aléatoires. Le plus courant : sans signification intégrée, parfait pour des identifiants publics, des clés d'API et des IDs de ressources. Les collisions sont statistiquement négligeables (comme tirer deux fois le même grain de sable).

Générez-le avec `crypto.randomUUID()` dans le navigateur ou `uuid.uuid4()` en Python - jamais avec `Math.random()`, qui n'est pas cryptographique.

### UUID v7 (triable par temps)

Les 48 premiers bits sont un horodatage en millisecondes, suivis d'aléatoire. Cela le rend **triable**, ce qui compte énormément en base de données : les insertions arrivent en fin d'index B-tree au lieu d'être dispersées, évitant la fragmentation et la perte de performance.

Si vous avez besoin d'un UUID comme clé primaire, **v7 est généralement le meilleur choix moderne**.

### UUID v1 (temps + MAC)

Inclut l'adresse MAC de la machine et un horodatage. En plus d'être prévisible, il **peut fuiter des informations sur l'appareil**. À éviter pour des identifiants exposés au public.

## UUID vs auto-increment

| | UUID | Auto-increment |
|---|---|---|
| Unicité distribuée | oui | dépend de la base |
| Taille | 16 octets (36 en texte) | 4-8 octets |
| Performance d'index | dépend de la version | excellente |
| Sécurité/énumération | difficile à deviner | facile (1, 2, 3...) |
| Fusion de bases | triviale | pénible |

Pour des IDs exposés dans des URL (éviter l'énumération), UUID v4/v7 est mieux. Pour d'énormes tables internes, un entier ou un ULID peut être plus efficace.

## Pas à pas

1. Ouvrez le [Générateur d'UUID](../../outils/generateur-uuid/).
2. Choisissez combien d'IDs il vous faut.
3. Copiez la liste.

La génération utilise l'aléatoire sûr du navigateur et est locale - rien n'est envoyé.

## Erreurs courantes

- Utiliser `Math.random()` au lieu de `crypto`.
- Tronquer l'UUID « pour le raccourcir » - chaque bit retiré augmente les chances de collision.
- Utiliser v1 dans une URL publique.
- Utiliser v4 comme clé primaire sur une table avec des millions d'insertions par jour (préférez v7/ULID).

## Conclusion

UUID résout l'unicité distribuée. Choisissez v4 pour des IDs publics et v7 pour des clés primaires. Générez-les dans le [Générateur d'UUID](../../outils/generateur-uuid/) avec un aléatoire sûr.