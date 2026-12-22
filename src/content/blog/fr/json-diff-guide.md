---
lang: fr
title: "Comparer du JSON : Comment Trouver la Différence Entre Deux Documents"
description: "Apprenez à comparer du JSON structurellement : pourquoi l'ordre des clés n'importe pas, comment les tableaux apparaissent dans le diff, les faux positifs classiques et le flux pour réviser des réponses d'API."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["json", "diff", "api", "développeur"]
---

## Pourquoi comparer du JSON en texte ne marche pas

Un même JSON peut s'écrire de plusieurs façons :

```json
{"a": 1, "b": 2}
{"b": 2, "a": 1}
```

Ce sont le **même document** sémantiquement, mais une comparaison textuelle (diff de lignes) marquerait tout comme différent. Les différences de formatage (espaces, indentation, sauts) ajoutent aussi du bruit.

Comparer structurellement, c'est parcourir les **chemins** (clés et index) et comparer la valeur de chacun.

## Comment fonctionne le diff JSON

1. Chaque document est aplati en paires chemin → valeur (`user.address.city` = "SP").
2. Les chemins présents seulement dans l'original sont **supprimés**.
3. Les chemins présents seulement dans la nouvelle version sont **ajoutés**.
4. Les chemins présents dans les deux avec une valeur différente sont **modifiés**.
5. Les tableaux utilisent des index numériques : `list.0`, `list.1`.

## Faux positifs classiques

- **1 vs 1.0** : en JSON ce sont tous deux le nombre 1, mais certains comparateurs de texte les voient différents.
- **null vs absent** : `{"a": null}` et `{}` ne sont pas égaux - le champ existe avec null dans l'un et n'existe pas dans l'autre.
- **Ordre des tableaux** : [1, 2] et [2, 1] sont différents - les tableaux sont ordonnés.
- **Clés dupliquées** : un JSON avec deux clés égales ne garde que la dernière ; les validateurs peuvent avertir.
- **Types** : "1" (chaîne) et 1 (nombre) sont différents.

## Pas à pas

1. Ouvrez le [Comparateur de JSON](../../outils/comparateur-json/).
2. Collez le document original à gauche et la nouvelle version à droite.
3. S'il y a une erreur de syntaxe, elle apparaît sous le champ - corrigez-la.
4. Lisez la liste des différences : chaque élément montre le type (ajouté/supprimé/modifié), le chemin et les valeurs.

Tout tourne dans votre navigateur - les réponses d'API avec tokens ou données clients ne sont pas envoyées à un serveur.

## Cas d'usage

- Réviser une réponse d'API avant et après un déploiement.
- Voir ce qui a changé dans un fichier de configuration.
- Vérifier qu'une migration a conservé les champs.
- Déboguer webhooks et payloads.
- Comparer deux environnements (`staging` vs `production`) sans exposer de secrets.

## Astuces

- Formatez les deux côtés avant de comparer.
- Ignorez mentalement les champs volatils (timestamp, requestId) - ou retirez-les avant.
- Pour d'énormes documents, comparez par sections (un objet racine à la fois).
- Si le diff est vide, les documents sont égaux - même si le texte n'est pas identique.

## Questions fréquentes

### Le diff affiche-t-il tout le JSON ?
Non - seulement les chemins qui ont changé, bien plus lisible.

### Ça marche avec de grands tableaux ?
Oui : chaque position devient un chemin numéroté, donc les changements de taille apparaissent comme supprimés/ajoutés.

### Les clés avec des caractères spéciaux (points) cassent-elles le chemin ?
Le chemin n'est qu'une étiquette lisible ; la valeur affichée à côté lève l'ambiguïté.

## Conclusion

Comparer du JSON est une tâche quotidienne pour qui intègre des systèmes. Utilisez le [Comparateur de JSON](../../outils/comparateur-json/) pour ne voir que ce qui a changé, de façon sûre et locale.