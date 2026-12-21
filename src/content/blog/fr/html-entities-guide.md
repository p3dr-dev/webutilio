---
lang: fr
title: "Entités HTML : quand échapper & < > et pourquoi cela évite le XSS"
description: "Comprenez les entités HTML, la différence entre nommées et numériques, quand échapper du texte et comment décoder en toute sécurité, dans votre navigateur."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["html", "sécurité", "xss", "développeur"]
---

## Que sont les entités HTML ?

En HTML, certains caractères ont un sens propre. Pour les afficher comme texte, on utilise une **entité** : un code qui commence par `&` et finit par `;`.

| Caractère | Entité | À quoi ça sert |
|-----------|--------|----------------|
| `&` | `&amp;` | début d'entité |
| `<` | `&lt;` | début de balise |
| `>` | `&gt;` | fin de balise |
| `"` | `&quot;` | attributs |
| `'` | `&#39;` | attributs |

Il existe aussi des entités nommées pour les accents et symboles (`&eacute;` = é, `&copy;` = ©) et des numériques (`&#233;` = é, `&#x1F600;` = 😀).

## Pourquoi échapper ? Le cas du XSS

Imaginez que le site construise :

```html
<p>Bonjour, {nomUtilisateur}</p>
```

Si `nomUtilisateur` vient d'un formulaire sans traitement et que quelqu'un tape `<script>volerCookies()</script>`, le navigateur exécute le code. C'est le **cross-site scripting (XSS)**.

Une fois échappé, le navigateur reçoit `&lt;script&gt;...` et affiche le texte littéral au lieu de l'exécuter. La règle est simple : **échappez dès qu'un contenu non fiable est inséré dans du HTML**.

## Où échapper

- Texte entre balises : `& < >`
- Valeurs d'attributs entre guillemets : ajoutez `" ' `
- Dans `<script>`, du CSS ou des attributs d'URL : les entités HTML **ne suffisent pas** ; chaque contexte exige son propre échappement.

## Nommées ou numériques ?

- **Nommées** (`&amp;`) sont lisibles, mais l'ensemble varie.
- **Numériques** (`&#233;`) fonctionnent pour tout caractère Unicode et n'ont pas besoin de table.

## Comment décoder en toute sécurité

L'[outil d'entités HTML](../../outils/entites-html/) échappe les cinq caractères spéciaux, convertit les accents en entités numériques et décode le texte en retour. Le décodage utilise un champ de texte isolé : le navigateur interprète les entités comme du texte, sans exécuter de balisage.
