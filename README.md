# Natation.net

Site d'information sur la natation (Astro, statique), hébergé sur Cloudflare Workers.

- `src/content/actualites`, `guides`, `equipement` : un fichier Markdown = un article.
- `src/data/calendrier.ts` : dates des compétitions.
- `src/data/photos.json` : photos libres Pexels, téléchargées au build.
- `src/config.ts` : e-mail, tag Amazon, clé de formulaire.

## Publier un article

1. Ajouter le fichier `.md` dans une branche (ex. `article/sujet`). Cloudflare crée une adresse d'aperçu.
2. Relire l'aperçu.
3. Fusionner dans `main` : l'article est en ligne.

En-tête obligatoire : `title`, `short`, `description` (170 caractères max), `date`, `photo`. Facultatifs : `updated`, `produits`, `sources`, `sponsorise: true` pour un article payé.

## Cloudflare Workers

Site statique servi par le Worker `natation-net` (réglages dans `wrangler.jsonc`).
Commande de build : `npm run build`. Commande de déploiement : `npx wrangler deploy`. Node est fixé par `.nvmrc`.

## Règles pour les nouveaux articles

- **Photo :** ne pas reprendre une photo déjà utilisée dans la même rubrique. Si aucune ne convient, en ajouter une de Pexels, après l'avoir regardée.
- **Produits :** si un produit précis (champ `asin`) existe déjà dans un autre article et convient au sujet, le reprendre plutôt qu'un lien de recherche. Ne jamais inventer un `asin` : ils sont fournis par Med Adel.
- **Accueil :** il affiche automatiquement les 3 guides et l'article d'équipement les plus récents, puis les essentiels (champ `ordre`).
