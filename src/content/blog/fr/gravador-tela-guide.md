---
lang: fr
title: "Enregistreur d'écran en ligne : comment enregistrer votre écran avec le son sans rien installer"
description: "Enregistrez votre écran, une fenêtre ou un onglet directement dans le navigateur : quand l'audio fonctionne, quels formats sortent et des astuces pour un enregistrement propre - sans envoyer la vidéo nulle part."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["enregistreur d'écran", "vidéo", "tutoriel", "confidentialité"]
---

## Le navigateur sait déjà enregistrer votre écran

Depuis l'API `getDisplayMedia`, tout navigateur moderne peut capturer l'écran, une fenêtre ou un onglet - sans OBS ni extension. Combiné à `MediaRecorder`, la capture devient un fichier vidéo immédiatement.

## Audio : le point de panne habituel

L'audio est la partie déroutante :

- **Onglet Chrome** : vous pouvez capturer l'audio de l'onglet lui-même (parfait pour vidéos, cours, appels).
- **Fenêtre entière** : généralement vidéo seule.
- **Écran entier** : dépend du système - sous Windows, partager l'audio système est souvent possible.
- **Micro** : ce flux ne le capture pas ; pour une narration, enregistrez la voix séparément et combinez ensuite.

S'il n'y a pas de son, vérifiez que vous avez coché l'option audio dans le sélecteur du navigateur au moment du partage.

## Formats

Le navigateur enregistre du **WebM** (VP8/VP9/Opus) ou du **MP4** (H.264/AAC) si c'est pris en charge. WebM convient au web et à YouTube ; s'il vous faut du MP4 pour monter, convertissez ensuite avec le [Compresseur Multimédia](../../outils/compresser-media/) ou FFmpeg.

## Astuces pour un enregistrement propre

1. **Fermez les notifications** et les onglets contenant des informations sensibles - ils apparaissent dans la vidéo.
2. Enregistrez en **1080p maximum** : des résolutions plus grandes surchargent le traitement en temps réel.
3. Quand c'est possible, partagez **l'onglet** plutôt que tout l'écran : moins de distractions et un audio plus simple.
4. Faites un essai de 10 secondes avant d'enregistrer quelque chose d'important.

## Quand le navigateur ne suffit pas

Pour des enregistrements longs, plusieurs sources audio, du montage ou la caméra en plus de l'écran, une app dédiée (OBS, par exemple) est meilleure. Pour des tutoriels courts, des démos et du feedback, le navigateur suffit.

Ouvrez l'[Enregistreur d'Écran](../../outils/enregistreur-ecran/) : la vidéo est produite sur votre ordinateur et vous seul décidez quoi en faire.