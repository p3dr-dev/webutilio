---
lang: fr
title: "EXIF : Ce Que Votre Photo Révèle (GPS, Appareil, Date) et Comment le Retirer Avant de Partager"
description: "Chaque photo de téléphone porte des métadonnées : position GPS, modèle de l'appareil, date et plus. Voyez comment inspecter l'EXIF localement et pourquoi le retirer avant de publier."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["exif", "confidentialité", "image", "photographie"]
---

## Qu'est-ce que l'EXIF ?

EXIF (Exchangeable Image File Format) est le bloc de métadonnées que les appareils et téléphones écrivent dans les fichiers JPG, HEIC et TIFF. Il décrit la prise de vue : modèle de l'appareil, objectif, ISO, ouverture, vitesse, date/heure et - le plus sensible - les **coordonnées GPS** quand la localisation est active.

C'est le même mécanisme qui fait apparaître les photos droites (balise Orientation) même quand les pixels ont été enregistrés couchés.

## Pourquoi cela compte pour la vie privée

Une photo prise à la maison et envoyée par WhatsApp, e-mail ou publiée sur un site peut contenir :

- **La position exacte** (latitude/longitude) - souvent de quoi déduire votre domicile
- **La date et l'heure** de la prise
- **Le modèle du téléphone/appareil** et même le numéro de série
- **Le logiciel** utilisé et l'historique des retouches

Des cas publics existent de personnes exposant leur adresse en vendant des objets en ligne avec la photo d'origine. Le risque est réel et silencieux : l'image paraît inoffensive.

## Pas à pas pour inspecter

1. Ouvrez l'[Extracteur EXIF](../../outils/extracteur-exif/).
2. Sélectionnez la photo.
3. Lisez les champs : appareil, date, GPS, orientation, réglages.

La lecture se fait dans votre navigateur - aucune photo n'est envoyée à un serveur, ce qui compte précisément à cause des données sensibles.

## Comment retirer les métadonnées

- **Directement dans l'outil** : après inspection, cliquez sur **Télécharger sans métadonnées** - il réencode l'image et produit une copie sans EXIF/GPS (le PNG reste PNG ; les autres formats deviennent du JPG de haute qualité).
- **Avant de partager** : exportez/réécrivez l'image dans un éditeur (GIMP, Photoshop, Paint.NET, apps mobiles). Le réencodage supprime généralement l'EXIF.
- **Réseaux sociaux** : certains le retirent, d'autres non - ne prenez jamais cela pour une garantie.
- **Marketplaces et e-mail** : traitez la photo comme si l'EXIF était public.
- **Garder l'orientation** : si la photo pivote après suppression, appliquez la rotation dans l'éditeur avant l'export.

## Quand l'EXIF est utile

- Les photographes vérifient ouverture, ISO et objectif pour apprendre de leurs propres clichés.
- Expertise et journalisme vérifient date, appareil et authenticité.
- Organisation d'archives par date et lieu.
- Déboguer des photos qui apparaissent tournées.

Le problème n'a jamais été que l'EXIF existe ; c'est qu'il voyage avec le fichier sans que vous le sachiez.

## Erreurs courantes

- Publier l'original avec GPS en croyant que « le réseau social l'efface ».
- Retirer seulement le GPS et oublier date/modèle.
- Captures d'écran : généralement sans EXIF d'appareil, mais pouvant porter des métadonnées système.
- HEIC : certains éditeurs ne le retirent pas ; convertissez en JPG et réexportez.

## Conclusion

Inspectez avant de publier. Utilisez l'[Extracteur EXIF](../../outils/extracteur-exif/) pour voir exactement ce qu'une photo révèle - et retirez les métadonnées dans un éditeur avant de partager.