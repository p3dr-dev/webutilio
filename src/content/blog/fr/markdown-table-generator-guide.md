---
lang: fr
title: "Tableau Markdown : Comment en Créer (et Convertir du CSV) Sans Casser la Mise en Page"
description: "Comprenez la syntaxe de tableau du GitHub Flavored Markdown, l'alignement par colonne, les erreurs qui cassent le tableau et comment convertir CSV/TSV en tableau en quelques secondes."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["markdown", "tableau", "csv", "documentation", "développeur"]
---

## Tableau Markdown : les bases

Le Markdown d'origine n'avait pas de tableaux - ils sont arrivés avec **GitHub Flavored Markdown (GFM)** et fonctionnent aujourd'hui dans les README, issues, wikis, Notion, Obsidian et la plupart des éditeurs.

```md
| Nom | Âge |
| --- | --- |
| Ana | 30 |
| Bruno | 25 |
```

Règles essentielles :

- La **deuxième ligne** est obligatoire et définit les colonnes (`---`).
- Les pipes délimitent les cellules ; la première ligne est l'en-tête.
- Inutile d'aligner les pipes visuellement - cela facilite seulement la lecture du code.

## Alignement par colonne

```md
| Gauche | Centre | Droite |
| :-- | :-: | --: |
| a | b | c |
```

Deux-points au début aligne à gauche, à la fin à droite, des deux côtés au centre.

## Les erreurs qui cassent le tableau

### Pipe dans le texte

Une cellule contenant `|` crée une fausse colonne. Échappez-la avec une barre oblique inverse : `a\|b`.

### Nombre de colonnes incohérent

Des lignes avec plus ou moins de cellules que l'en-tête cassent le rendu dans beaucoup d'éditeurs. Complétez-les avec des vides.

### Ligne sans séparateur

Si la deuxième ligne n'a pas de `---`, le Markdown ne reconnaît pas de tableau.

### Ligne vide au milieu

Elle termine le tableau - le reste devient un paragraphe.

### Retour à la ligne dans une cellule

Il n'existe pas : transformez-le en espace ou utilisez `<br>` (HTML).

## Convertir du CSV en tableau

1. Ouvrez le [Générateur de Tableau Markdown](../../outils/generateur-tableau-markdown/).
2. Collez le CSV (ou TSV, ou du texte séparé par `;`).
3. Choisissez le délimiteur et l'alignement.
4. Copiez le tableau généré.

L'outil normalise des colonnes différentes, échappe les pipes et accepte des données accentuées - tout dans le navigateur.

## Quand NE PAS utiliser un tableau Markdown

- Contenu avec beaucoup de colonnes : illisible sur mobile.
- Cellules longues avec listes ou code.
- Données nécessitant tri/filtre : utilisez HTML ou un tableur.

## Pas à pas manuel

1. Collez le CSV dans un éditeur.
2. Remplacez le délimiteur par ` | `.
3. Entourez chaque ligne de `|` au début et à la fin.
4. Insérez `| --- | --- |` après l'en-tête.

Cela marche pour de petits tableaux - pour les gros, l'outil évite les erreurs d'échappement.

## Questions fréquentes

### Ça marche sur GitHub et GitLab ?
Oui, les deux supportent GFM.

### Puis-je utiliser du HTML dans une cellule ?
Oui : `<br>`, `<b>`, `<code>` fonctionnent dans beaucoup de moteurs de rendu.

### Faut-il des espaces autour des pipes ?
Pas obligatoire, mais cela améliore beaucoup la lisibilité du code.

## Conclusion

Un tableau Markdown est parfait pour des données courtes et alignées - à condition d'échapper les pipes et de garder des colonnes cohérentes. Utilisez le [Générateur de Tableau Markdown](../../outils/generateur-tableau-markdown/) pour convertir du CSV sans douleur.