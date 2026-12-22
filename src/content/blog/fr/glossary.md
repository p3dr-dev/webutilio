---
lang: fr
title: "Glossaire : Formats de Fichiers et Termes Présents dans les Outils"
description: "De PNG à PBKDF2 : un glossaire des formats, protocoles et termes de sécurité que vous trouvez dans SLIT.IO - avec des liens vers le bon outil pour chacun."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["glossaire", "formats", "sécurité", "web", "référence"]
---

## Images

### JPG/JPEG
Format photo avec compression **avec perte**. Universel, sans transparence. Excellent pour les photographies, mauvais pour le texte et les captures.

### PNG
Compression **sans perte** et transparence. Idéal pour les logos, icônes et captures avec du texte. Souvent plus lourd que JPG pour des photos.

### WebP
Format moderne avec transparence et animation, généralement 25-35 % plus léger que JPG/PNG à qualité équivalente. Convertissez-le dans le [Convertisseur de Fichiers](../../outils/convertisseur-fichiers/).

### AVIF
Encore plus léger que WebP dans bien des cas, avec HDR et transparence. Compatibilité un peu moindre.

### SVG
Image **vectorielle** décrite en XML : se redimensionne à l'infini sans perdre en netteté. Pour logos et icônes ; inutile pour des photos.

### HEIC
Format par défaut de l'iPhone. Doit être converti en JPG/PNG sur beaucoup de systèmes.

### EXIF
Métadonnées intégrées aux photos : appareil, date, **GPS** et plus. Inspectez-les dans l'[Extracteur EXIF](../../outils/extracteur-exif/) et retirez-les avant de publier.

### Transparence (canal alpha)
Capacité d'un pixel à être partiellement ou totalement transparent. Seuls des formats comme PNG et WebP le gèrent ; JPG non.

## Fichiers et compression

### ZIP
Le format d'archive le plus universel : regroupe et compresse des fichiers. Créez-le dans le [Compresseur](../../outils/compresser-fichier/) et ouvrez-le dans le [Décompresseur](../../outils/decompresser-fichier/).

### TAR
Regroupe des fichiers **sans** compresser. Courant dans les sauvegardes Linux, souvent combiné (`.tar.gz`).

### GZ
Compression gzip, forte pour le texte et les logs.

### 7z
Fort taux de compression, moindre compatibilité.

### Octet (byte)
8 bits. La taille des fichiers se mesure en octets (Ko, Mo, Go).

### Bit
La plus petite unité d'information (0 ou 1). Le débit Internet se mesure en **bits** par seconde : 20 Mbps ≈ 2,5 Mo/s.

## Texte et données

### JSON
Format de données structurées en clés et valeurs. Formatez et validez dans le [Formateur JSON](../../outils/formatteur-json/).

### CSV
Tableau en texte brut, valeurs séparées par des virgules (ou points-virgules). Parfait pour les tableurs et l'import.

### Markdown
Langage de balisage léger utilisé dans les README et blogs. Prévisualisez-le dans le [Preview Markdown](../../outils/apercu-markdown/).

### Base64
Encodage d'octets en texte (ce n'est pas du chiffrement !). Utile en JSON, data URLs et JWT. Utilisez l'outil [Base64](../../outils/base64/).

### JWT
JSON Web Token : jeton signé en trois parties (header.payload.signature). Décodez-le dans le [JWT Decoder](../../outils/jwt-decoder/) - décoder n'est pas vérifier.

### Hash
« Empreinte » de données (SHA-256, MD5...), utilisée pour l'intégrité. Générez-en dans le [Générateur de Hash](../../outils/generateur-hash/).

### Regex
Expression régulière : motif pour chercher/valider du texte. Testez-la dans le [Testeur de Regex](../../outils/regex-tester/).

### UTF-8
Encodage de texte représentant accents et emojis. C'est le standard du web.

## Sécurité

### Chiffrement symétrique
La même clé chiffre et déchiffre (ex. : AES). Rapide, utilisé pour des fichiers.

### AES-256
Chiffrement symétrique de 256 bits, l'un des standards les plus utilisés. Essayez-le dans le [Chiffreur de Fichiers](../../outils/chiffrer-fichier/).

### AES-GCM
Mode d'opération qui chiffre **et** détecte les altérations (authentifié).

### PBKDF2
Fonction qui transforme lentement un mot de passe en clé de chiffrement, résistant à la force brute. Elle utilise un **sel**.

### Sel (salt)
Valeur aléatoire par fichier/utilisateur qui empêche les tables précalculées et fait que le même mot de passe produit des clés différentes.

### IV
Vecteur d'initialisation : valeur aléatoire garantissant que le même contenu chiffré deux fois ne donne pas le même résultat.

### Hash de mot de passe
Pour les mots de passe, utilisez des fonctions **lentes** (Argon2id, bcrypt, scrypt), jamais SHA-256 simple.

## Web et PWA

### PWA
Progressive Web App : site installable, avec icône, fenêtre propre et usage hors ligne. Installez SLIT.IO comme app sur mobile ou bureau.

### Service Worker
Script en arrière-plan qui garde les fichiers pour fonctionner hors ligne.

### WebAssembly (WASM)
Binaire exécuté dans le navigateur à grande vitesse, utilisé par des outils comme FFmpeg.wasm.

### Canvas
Zone de dessin du navigateur utilisée pour recadrer, redimensionner et convertir des images.

### Web Crypto API
API native de cryptographie du navigateur, utilisée par le Chiffreur et le Générateur de Hash.

## Finance et mesures

### Intérêts composés
Des intérêts qui rapportent sur les intérêts accumulés. Simulez-les dans la [Calculatrice d'Intérêts Composés](../../outils/calculatrice-interets-composes/).

### Table Price
Système d'échéances fixes pour les prêts.

### SAC
Système d'amortissement constant : échéances décroissantes et moins d'intérêts totaux.

### IMC
Indice de masse corporelle (poids/taille²) : dépistage, pas diagnostic. Calculez-le dans la [Calculatrice d'IMC](../../outils/calculatrice-imc/).

### Bitrate
Quantité de données par seconde en vidéo/audio : le principal facteur de la taille finale.

## Conclusion

Garder ce glossaire à portée aide à déchiffrer toute extension ou terme qui apparaît dans les outils. Il en manque un ? Le [hub d'outils](../../outils/) a le reste.