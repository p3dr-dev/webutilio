---
lang: fr
title: "Binaire, Décimal et Hexadécimal : Comment Convertir (et Pourquoi les Devs Utilisent l'Hex)"
description: "Comprenez les bases numériques, comment convertir à la main, la relation hex↔binaire (4 bits par chiffre), pourquoi l'hexadécimal apparaît dans les couleurs, permissions et IPv6, et les erreurs courantes."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["binaire", "hexadécimal", "base numérique", "développeur", "convertisseur"]
---

## Bases : la même quantité, écrite autrement

Notre système décimal n'est qu'une convention : dix symboles et chaque position multipliée par des puissances de 10. Tout entier supérieur à 1 peut être une base :

```
255 (décimal) = 11111111 (binaire) = 377 (octal) = ff (hexadécimal)
```

L'ordinateur travaille en binaire (un bit vaut 0 ou 1). L'octal et l'hexadécimal existent pour écrire le binaire de façon courte.

## La relation magique hex ↔ binaire

Chaque chiffre hexadécimal vaut exactement **4 bits** :

```
f    = 1111
a    = 1010
0xff = 1111 1111 = 255
```

Idem : chaque chiffre octal vaut 3 bits. C'est pourquoi l'hex est le format naturel des octets : **2 chiffres = 1 octet**.

## Où l'hexadécimal apparaît

- **Couleurs CSS** : `#8B5CF6` = trois octets (R, G, B)
- **Permissions Unix** : `755`
- **Adresses IPv6** : `2001:db8::1`
- **Adresse MAC** : `00:1A:2B:3C:4D:5E`
- **Dumps mémoire et débogage**
- **Identifiants de hash** : SHA-256 en 64 chiffres hex

## Convertir à la main

**Décimal → binaire** : divisez par 2, notez les restes du bas vers le haut.

```
13 / 2 = 6 reste 1
 6 / 2 = 3 reste 0
 3 / 2 = 1 reste 1
 1 / 2 = 0 reste 1
13 = 1101
```

**Binaire → hex** : groupez par 4 bits depuis la droite.

```
1101 0110 = d6
```

## Erreurs courantes

- **Confondre préfixe et nombre** : `0x` (hex), `0b` (binaire), `0o` (octal) sont des conventions de langage. `010` en vieux JavaScript était octal ; aujourd'hui c'est 10.
- **Zéro en tête** : `0010` n'est pas « dix en binaire » - c'est 2.
- **Bit x octet** : 8 bits = 1 octet. Une connexion « 20 Mbps » fait 20 mégabits par seconde ≈ 2,5 Mo/s.
- **Nombres négatifs** : le complément à deux n'est pas « juste un signe ».
- **Dépassement de précision** : au-delà de 2^53, JavaScript (`Number`) perd en précision ; utilisez BigInt.

## Pas à pas

1. Ouvrez le [Convertisseur de Bases](../../outils/convertisseur-bases/).
2. Collez le nombre.
3. Choisissez la base d'entrée.
4. Voyez binaire, octal, décimal et hexadécimal d'un coup.

Tout tourne dans votre navigateur, avec BigInt (sans limite 32/64 bits).

## Questions fréquentes

### Quelle base l'ordinateur utilise-t-il ?
Le binaire en interne ; l'hex et l'octal sont des raccourcis lisibles.

### L'hex est-il sensible à la casse ?
Non : `ff` et `FF` sont la même valeur.

### Comment convertir un nombre géant ?
Utilisez le convertisseur (BigInt) - les calculatrices ordinaires perdent en précision au-delà de 2^53.

## Conclusion

Comprendre les bases, c'est comprendre comment l'ordinateur représente les données. Utilisez le [Convertisseur de Bases](../../outils/convertisseur-bases/) pour vérifier instantanément, et rappelez-vous : l'hex n'est pas « d'autres maths », c'est du binaire écrit de façon compacte.