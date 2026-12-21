---
lang: fr
title: "JWT Decoder : Qu'est-ce qu'un JSON Web Token et Comment l'Inspecter Sûrement"
description: "Comprenez la structure header.payload.signature d'un JWT, la différence entre décoder et vérifier, les bugs courants (token expiré, alg none) et comment déboguer sans fuiter de données."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["jwt", "json web token", "authentification", "sécurité", "développeur"]
---

## Qu'est-ce qu'un JWT ?

Un JSON Web Token (JWT) est un format compact pour transporter des informations signées entre des parties. On en trouve partout : en-têtes `Authorization: Bearer`, cookies de session, liens de confirmation, intégrations OAuth.

Un JWT a trois parties séparées par des points :

```
header.payload.signature
```

- **header** – algorithme et type : `{"alg":"HS256","typ":"JWT"}`
- **payload** – les claims : `{"sub":"123","exp":1766352000,"role":"admin"}`
- **signature** – signature cryptographique des deux premières parties

Chaque partie est du Base64URL, pas du chiffrement. **Quiconque détient le token peut lire le payload.** JWT garantit l'intégrité, pas le secret.

## Décoder vs vérifier

C'est la distinction la plus importante :

- **Décoder** : reconvertir du Base64URL en JSON. Tout le monde peut le faire.
- **Vérifier** : contrôler que la signature est valide avec la bonne clé et que les claims (`exp`, `iss`, `aud`) sont dans les attentes. Cela exige la clé secrète/publique, qui ne doit jamais être côté client.

Un décodeur montre le contenu ; il n'authentifie personne. Ne prenez jamais une décision d'autorisation parce que le payload décodé dit `"role":"admin"` - sans vérification de signature, n'importe qui modifie le payload.

## Pas à pas

1. Ouvrez le [JWT Decoder](../../outils/jwt-decoder/).
2. Collez le token.
3. Inspectez le header, le payload formaté et les dates converties (`exp`, `iat`, `nbf`).

Le traitement est local : aucun token ne quitte votre navigateur. Traitez quand même les tokens de production comme des mots de passe : préférez des tokens de test en débogage.

## Bugs courants en débogage

### Token expiré

`exp` est un timestamp Unix en secondes. S'il est dans le passé, le serveur doit le rejeter. Comparez avec `Date.now() / 1000`.

### Clock skew

Serveur et client avec des horloges différentes rejettent des tokens « valides ». Beaucoup de librairies acceptent quelques secondes de tolérance.

### Le header utilise un autre alg

Si le token est signé en `RS256` et que le serveur vérifie en `HS256` (ou accepte `none`), c'est une vulnérabilité grave. Fixez toujours l'algorithme attendu côté serveur.

### Caractères bizarres dans le payload

Base64URL n'est pas du Base64 standard : `-` et `_` au lieu de `+` et `/`, et sans padding `=`. Les bons décodeurs le gèrent.

### Token tronqué

Coller un JWT tronqué (fréquent dans les logs) provoque une erreur de parse. Vérifiez que les trois parties sont complètes.

## Bonnes pratiques

- Ne mettez pas de données sensibles dans le payload (il est lisible).
- Utilisez un `exp` court et des refresh tokens.
- Vérifiez toujours `alg`, `iss` et `aud` côté serveur.
- Stockez les tokens dans des cookies `HttpOnly` si possible, pas dans `localStorage`.

## Conclusion

Les JWT sont faciles à lire et doivent être manipulés avec soin. Utilisez le [JWT Decoder](../../outils/jwt-decoder/) pour inspecter les tokens localement, et rappelez-vous : décoder n'est pas vérifier.
