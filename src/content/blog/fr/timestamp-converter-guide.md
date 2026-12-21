---
lang: fr
title: "Timestamp Unix : Ce Que C'est et Comment le Convertir (Secondes, Millisecondes et Dates)"
description: "Comprenez l'epoch Unix, secondes vs millisecondes, UTC vs heure locale, ISO 8601, le bug de l'an 2038 et comment déboguer des timestamps d'API."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["timestamp", "unix", "date", "développeur"]
---

## Qu'est-ce qu'un timestamp Unix ?

Un timestamp Unix (epoch) est le nombre de secondes depuis le **1er janvier 1970, 00:00:00 UTC** - un choix arbitraire devenu standard dans les systèmes d'exploitation, bases de données et API.

```
1766352000  →  2026-12-21T00:00:00Z
```

C'est un nombre simple, triable, indépendant du fuseau horaire et facile à stocker. D'où sa présence dans `created_at`, les logs, les JWT (`exp`, `iat`), les cookies et les bases de données.

## Secondes vs millisecondes (erreur n° 1)

| Langage/environnement | Unité par défaut |
|---|---|
| Unix, Python (`time.time()`), PHP, JWT | secondes |
| JavaScript (`Date.now()`) | **millisecondes** |

Envoyer des millisecondes là où l'API attend des secondes donne une date autour de l'an ~55 000. Divisez par 1000 (et arrondissez) en changeant d'écosystème.

## UTC vs heure locale

Un timestamp est toujours en UTC : il n'a pas de fuseau. Le fuseau n'apparaît qu'au moment de **formater** pour un humain. `1766352000` est le même instant partout ; la date affichée change selon le fuseau (Brésil UTC-3, Allemagne UTC+1, etc.).

Bonnes pratiques :
- **Stocker** en UTC (timestamp ou ISO 8601 avec `Z`).
- **Afficher** converti dans le fuseau de l'utilisateur.
- **Ne jamais** mélanger une heure « locale » avec celle du serveur.

## ISO 8601 : le format pour humains et machines

`2026-12-21T00:00:00Z` est lisible, triable comme texte et sans ambiguïté (le `Z` signifie UTC). C'est le format privilégié des API et des logs ; `2026-12-21T00:00:00-03:00` indique UTC-3.

## Pas à pas

1. Ouvrez le [Convertisseur de Timestamp](../../outils/convertisseur-timestamp/).
2. Collez le timestamp (secondes ou millisecondes) ou une date.
3. Voyez la conversion dans les deux sens, avec l'heure locale et UTC.

Tout est calculé dans votre navigateur.

## Erreurs courantes de débogage

- **Mauvaise unité** (s × ms) : la plus fréquente.
- **Fuseau du serveur** : un `new Date("2026-12-21")` interprété comme local peut devenir la veille en UTC.
- **Heure d'été** : l'offset change selon la date ; ne soustrayez jamais (-3h) à la main, utilisez une librairie de fuseaux (IANA).
- **An 2038** : les systèmes stockant des secondes en entier signé 32 bits débordent le 19/01/2038. Les bases et API modernes utilisent déjà 64 bits.
- **Arrondi** : des secondes tronquées peuvent faire paraître un `exp` expiré trop tôt.

## Conclusion

Les timestamps sont simples jusqu'à ce que quelqu'un échange des secondes contre des millisecondes. Utilisez le [Convertisseur de Timestamp](../../outils/convertisseur-timestamp/) pour vérifier les deux côtés et standardisez l'UTC pour le stockage.
