---
lang: fr
title: "Enregistreur d'écran en ligne : comment enregistrer l'écran avec audio sans rien installer"
description: "Enregistrez l'écran, une fenêtre ou un onglet depuis le navigateur : quand l'audio fonctionne, quels formats sortent et des conseils pour un enregistrement propre - sans envoyer la vidéo à un serveur."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["enregistreur d'écran", "vidéo", "tutoriel", "confidentialité"]
---

## Le navigateur sait déjà enregistrer votre écran

Depuis l'API `getDisplayMedia`, tout navigateur moderne capture l'écran, une fenêtre ou un onglet - sans OBS ni extension. Combinée à `MediaRecorder`, la capture devient un fichier vidéo immédiatement.

## L'audio : la partie qui rate souvent

L'audio est le plus déroutant :

- **Onglet Chrome** : on peut capturer l'audio de l'onglet lui-même (idéal pour vidéos, cours, appels).
- **Fenêtre entière** : en général vidéo seule.
- **Écran entier** : dépend du système - sous Windows, partager l'audio système est souvent possible.
- **Micro** : ce flux ne le capture pas ; pour une voix off, enregistrez-la séparément et assemblez ensuite.

Pas de son ? Vérifiez que l'option audio était cochée dans le sélecteur du navigateur au moment du partage.

## Formats

Le navigateur enregistre en **WebM** (VP8/VP9/Opus) ou **MP4** (H.264/AAC) quand c'est pris en charge. WebM convient au web et à YouTube ; pour du MP4 destiné au montage, convertissez avec le [Compresseur de Médias](../../outils/compresser-media/) ou FFmpeg.

## Conseils pour un enregistrement propre

1. **Fermez les notifications** et les onglets contenant des informations sensibles - ils apparaissent dans la vidéo.
2. Enregistrez en **1080p maximum** : les résolutions plus grandes pèsent sur le traitement temps réel.
3. Si possible, partagez l'**onglet** plutôt que tout l'écran : moins de distraction et audio plus simple.
4. Faites un test de 10 secondes avant d'enregistrer quelque chose d'important.

## Quand le navigateur ne suffit pas

Pour un enregistrement long, plusieurs sources audio, du montage ou de la caméra en plus de l'écran, une application dédiée (OBS, par exemple) est meilleure. Pour des tutoriels courts, des démos et du feedback, le navigateur suffit.

Ouvrez l'[Enregistreur d'Écran](../../outils/enregistreur-ecran/) : la vidéo est produite sur votre ordinateur et vous seul décidez quoi en faire.
