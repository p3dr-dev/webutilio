---
lang: fr
title: "QR Code Pix : Comment Générer un BR Code Valide (Avec et Sans Montant)"
description: "Ce que porte un QR Code Pix, la différence entre code statique et de facturation, comment générer le bon BR Code avec CRC16 dans le navigateur et les erreurs qui font que la banque ne le reconnaît pas."
pubDate: 2026-12-21
author: "SLIT.IO"
tags: ["pix", "qr code", "paiement", "brésil", "encaisser"]
---

## Qu'est-ce qu'un QR Code Pix ?

Le QR Code Pix est la représentation visuelle du **BR Code** : un payload texte au standard EMV contenant la clé Pix du bénéficiaire, le nom, la ville et, éventuellement, le montant. L'app de la banque lit le texte et construit le virement ou l'encaissement.

Autrement dit : le QR ne « stocke pas de l'argent » et n'accède pas à votre compte. Il porte seulement des informations que l'app du payeur utilise pour remplir un virement Pix. N'importe qui possédant la clé peut générer un QR pour cette clé - c'est pourquoi l'écran de confirmation de la banque affiche toujours le bénéficiaire avant de payer.

## Statique vs avec montant

- **Sans montant (statique)** : le payeur saisit combien il veut payer. Bien pour les dons, pourboires et encaissements généraux.
- **Avec montant** : le montant est intégré au payload (champ 54). Bien pour un prix fixe, un produit ou un lien de paiement.

Dans le BR Code, l'indicateur d'initiation change : code réutilisable sans montant, usage unique avec montant.

## Ce qu'il y a dans le payload

```
00 02 01               version du format
01 02 11|12            initiation (11 = réutilisable, 12 = usage unique)
26 xx                  00 br.gov.bc.pix + 01 <clé>
52 04 0000             catégorie de commerçant
53 03 986              devise : real
54 xx <montant>        montant (optionnel)
58 02 BR               pays
59 xx <nom>            bénéficiaire (jusqu'à 25)
60 xx <ville>          ville (jusqu'à 15)
62 xx 05 xx <txid>     identifiant
63 04 <CRC16>          checksum
```

Chaque champ est **ID + longueur (2 chiffres) + contenu**. Le dernier est le **CRC16/CCITT-FALSE** calculé sur tout le payload précédent - s'il est faux, la banque rejette.

## Pourquoi un QR classique avec la clé en texte ne fonctionne pas

Un générateur générique encodera quelque chose comme « ma-cle@pix.com ». L'app de la banque ne le reconnaît pas comme BR Code : la structure EMV et le CRC manquent. Pour encaisser, il faut le payload complet.

## Pas à pas

1. Ouvrez le [Générateur de QR Code](../../outils/generateur-qr/).
2. Choisissez l'onglet **Pix (Brésil)**.
3. Indiquez la clé Pix, le nom du bénéficiaire, la ville et, si vous voulez, le montant et le txid.
4. Téléchargez le PNG et **testez-le dans l'app de votre banque avant d'imprimer ou de partager**.

## Conseils et sécurité

- **Clé** : CPF/CNPJ, e-mail, téléphone ou clé aléatoire.
- **Nom/ville** : sans accents, comme l'exige le standard (l'outil les nettoie).
- **Testez toujours** : scannez le QR avec l'app de la banque et vérifiez le bénéficiaire.
- **N'utilisez pas le QR d'un tiers pour votre propre encaissement** - l'argent va à qui est dans le payload.
- **Impression** : contraste élevé et taille minimale d'environ 2×2 cm.
- **Impôts** : recevoir du Pix sur un compte personnel ne remplace pas la facturation des ventes.

## Erreurs courantes

- Générer un QR texte avec la clé Pix dedans (ce n'est pas un encaissement).
- CRC invalide parce que le payload a été assemblé à la main.
- Montant avec virgule au lieu d'un point (27.90).
- Nom ou ville trop longs (tronqués, ils changent le payload).
- Partager un QR à montant fixe sans indiquer le montant - le payeur ne le découvre qu'à l'écran de la banque.

## Questions fréquentes

### Le QR Code Pix expire-t-il ?
Le statique n'expire pas. Les encaissements dynamiques (générés par un PSP) peuvent expirer.

### Puis-je recevoir depuis n'importe quelle banque ?
Oui, la clé Pix fonctionne entre banques. L'app du payeur résout l'institution.

### Le QR montre-t-il mon solde ou mes données personnelles ?
Non. Seulement la clé, le nom, la ville, le montant et le txid.

### Faut-il un terminal ou des frais ?
Pour un QR statique, non. Les frais dépendent de qui traite l'encaissement.

## Conclusion

Le QR Pix est un texte EMV bien structuré - et un seul caractère faux (le CRC) invalide tout. Utilisez le [Générateur de QR Code](../../outils/generateur-qr/) dans l'onglet Pix, testez-le en banque et ne le diffusez qu'ensuite.