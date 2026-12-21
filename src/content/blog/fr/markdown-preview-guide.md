---
lang: fr
title: "Markdown : Guide de Syntaxe et Comment le Prévisualiser en Ligne"
description: "Apprenez Markdown du basique au GitHub Flavored : titres, listes, liens, tableaux, code et les erreurs qui cassent le format. Inclut comment prévisualiser dans le navigateur."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["markdown", "syntaxe", "documentation", "développeur"]
---

## Qu'est-ce que Markdown ?

Markdown est un langage de balisage léger conçu pour écrire du texte lisible **et** formatable. Vous écrivez des symboles simples et le résultat devient du HTML : titres, gras, listes, liens, code.

C'est le standard de fait des README, issues, wikis, notes (Obsidian, Notion), documentation d'API (MkDocs, Docusaurus), messages (Slack, Discord) et blogs générés depuis des fichiers `.md`.

## Syntaxe essentielle

### Titres

```
# Titre 1
## Titre 2
### Titre 3
```

Il faut un espace après le `#`. `#Titre` ne fonctionne pas.

### Emphase

```
**gras**
*italique*
~~barré~~
```

### Listes

```
- item
- item
  - sous-item

1. premier
2. second
```

### Liens et images

```
[texte du lien](https://exemple.com)
![alt de l'image](chemin.png)
```

### Code

Utilisez des accents graves pour le code inline : `const x = 1`. Pour des blocs, trois accents :

```
const somme = (a, b) => a + b;
```

### Citation

```
> texte cité
```

### Tableau (GFM)

```
| Colonne | Valeur |
|---------|--------|
| A       | 1      |
| B       | 2      |
```

## Markdown standard vs GitHub Flavored (GFM)

Le Markdown original n'avait ni tableaux ni barré. GFM (utilisé par GitHub, GitLab et beaucoup d'éditeurs) ajoute :

- les tableaux
- `~~barré~~`
- les listes de tâches : `- [x] fait`
- les autolinks d'URL
- le code coloré par langage

## Erreurs courantes

- **Pas d'espace après le `#`** : le titre n'est pas reconnu.
- **Ligne vide avant une liste** : les listes collées à un paragraphe peuvent devenir du texte.
- **Indentation incohérente des listes** : les sous-items exigent 2 ou 4 espaces selon le moteur.
- **Oublier la ligne vide entre blocs** : deux paragraphes n'en font qu'un.
- **HTML brut mélangé** : beaucoup de moteurs assainissent et suppriment les balises.
- **Tableau sans ligne de séparation** (`|---|---|`) : il ne devient pas un tableau.

## Prévisualiser avant de publier

1. Ouvrez le [Preview Markdown](../../outils/apercu-markdown/).
2. Collez ou saisissez le Markdown.
3. Voyez le HTML rendu côte à côte.

Tout est traité dans votre navigateur : brouillons de README, notes internes et documentation ne quittent pas votre ordinateur.

## Markdown au quotidien

- README de projets
- Pull requests et issues
- Notes personnelles
- Documentation technique
- Articles de blog générés depuis des fichiers `.md`

## Questions fréquentes

### Faut-il installer quelque chose ?
Non. Les éditeurs en ligne et le preview SLIT.IO fonctionnent dans le navigateur.

### Markdown accepte-t-il le HTML ?
Beaucoup de moteurs acceptent du HTML partiel, mais par sécurité les réseaux et entreprises le bloquent souvent.

### Quelle différence entre `.md` et `.mdx` ?
`.mdx` permet des composants JSX dans le Markdown.

## Conclusion

Markdown est simple, mais quelques détails d'espacement changent tout. Utilisez le [Preview Markdown](../../outils/apercu-markdown/) pour vérifier le résultat avant de publier.