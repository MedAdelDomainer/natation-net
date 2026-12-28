# Natation.net

Site d'information sur la natation (Astro, statique), hébergé sur Cloudflare Pages.

- `src/content/actualites`, `guides`, `equipement` : un fichier Markdown = un article.
- `src/data/calendrier.ts` : dates des compétitions.
- `src/data/photos.json` : photos libres Pexels, téléchargées au build.
- `src/config.ts` : e-mail, tag Amazon, clé de formulaire.

## Publier un article

1. Ajouter le fichier `.md` dans une branche (ex. `article/sujet`). Cloudflare crée une adresse d'aperçu.
2. Relire l'aperçu.
3. Fusionner dans `main` : l'article est en ligne.

En-tête obligatoire : `title`, `short`, `description` (170 caractères max), `date`, `photo`. Facultatifs : `updated`, `produits`, `sources`, `sponsorise: true` pour un article payé.

## Cloudflare Pages

Framework Astro, commande `npm run build`, dossier `dist`. Node est fixé par `.nvmrc`.
