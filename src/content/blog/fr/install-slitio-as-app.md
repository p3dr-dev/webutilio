---
lang: fr
title: "Comment Installer SLIT.IO comme App (PWA) sur Mobile et Ordinateur"
description: "SLIT.IO est une PWA : installez-la sur Android, iPhone ou bureau pour l'ouvrir en un geste et travailler hors ligne après la première visite. Pas à pas et dépannage."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["pwa", "installer", "hors ligne", "application", "mobile"]
---

## Qu'est-ce qu'une PWA ?

PWA (Progressive Web App) est un site qui se comporte comme une app : ouverture dans sa propre fenêtre, icône sur l'écran d'accueil, fonctionnement hors ligne après le premier chargement et mise à jour automatique. Sans store, sans APK, sans mise à jour manuelle.

SLIT.IO est une PWA - tous les [outils](../../outils/) tournent dans le navigateur et restent en cache pour un usage hors ligne.

## Installer sur Android (Chrome)

1. Ouvrez SLIT.IO dans Chrome.
2. Touchez le menu (⋮) en haut à droite.
3. Choisissez **« Installer l'application »** (ou « Ajouter à l'écran d'accueil »).
4. Confirmez - l'icône apparaît avec vos apps.

Si l'option manque : mettez Chrome à jour, vérifiez que vous êtes en HTTPS (le site l'est) et pas en navigation privée.

## Installer sur iPhone/iPad (Safari)

1. Ouvrez SLIT.IO dans **Safari** (sur iOS, les autres navigateurs n'installent pas de PWA).
2. Touchez le bouton **Partager** (carré avec flèche).
3. Choisissez **« Sur l'écran d'accueil »**.
4. Touchez « Ajouter ».

L'app s'ouvre en plein écran, comme une app native.

## Installer sur ordinateur (Chrome/Edge)

1. Ouvrez le site dans le navigateur.
2. Cliquez sur l'icône d'installation dans la barre d'adresse (ou menu → « Installer SLIT.IO »).
3. Confirmez - elle s'ouvre dans sa propre fenêtre et apparaît dans le menu démarrer/applications.

## Cela fonctionne-t-il hors ligne ?

Oui, après la première visite : le service worker garde les pages et les scripts. Les outils qui dépendent de modèles d'IA (suppression d'arrière-plan) ont besoin du modèle téléchargé une fois - ensuite ils fonctionnent aussi hors ligne.

Si une page semble obsolète, fermez et rouvrez l'app : elle récupère la nouvelle version en arrière-plan.

## Mettre à jour et désinstaller

- **Mettre à jour** : rien à faire - l'app se met à jour seule quand on l'ouvre avec Internet.
- **Désinstaller (Android)** : appui long sur l'icône → « Désinstaller ».
- **iPhone** : appui long → « Supprimer l'app » → « Supprimer de l'écran d'accueil ».
- **Bureau** : icône de l'app → menu → « Désinstaller ».

Désinstaller n'efface pas vos données : l'historique des outils récents reste dans le stockage du navigateur.

## Pourquoi installer ?

- Ouverture en un geste, sans taper d'URL.
- Plein écran, sans distraction des onglets.
- Usage hors ligne (pratique en voyage ou avec une connexion faible).
- Sans store, sans inscription, sans permissions invasives.

## Questions fréquentes

### Est-ce une « vraie » app ?
C'est une app web installable : elle tourne sur le moteur du navigateur, mais avec fenêtre, icône et cache dédiés.

### Prend-elle beaucoup de place ?
Peu - le cache du site (quelques Mo ; les modèles d'IA seulement si vous utilisez ces outils).

### Puis-je l'installer dans n'importe quel navigateur ?
Chrome/Edge sur Android et bureau ; Safari sur iPhone/iPad. Firefox a un support partiel.

## Conclusion

Installer SLIT.IO prend 15 secondes et garde les 35 outils à portée de geste, même hors ligne. Commencez par l'[accueil](../../) et choisissez la méthode de votre appareil.