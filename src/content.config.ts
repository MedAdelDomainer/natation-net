import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const schema = z.object({
  title: z.string().max(90),
  short: z.string().max(60),
  description: z.string().max(170),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  photo: z.enum(['crawl', 'lignes', 'lunettes', 'dos', 'papillon', 'brasse', 'depart', 'cours', 'neoprene', 'montre', 'eaulibre', 'pause', 'bonnet', 'duo', 'pieds', 'froid', 'ligne', 'couloir', 'plot', 'bord']),
  sponsorise: z.boolean().default(false),
  ordre: z.number().default(50),
  // asin : facultatif, fiche précise choisie et fournie par Med Adel ; sinon le lien ouvre une recherche Amazon.
  produits: z.array(z.object({ nom: z.string(), note: z.string(), recherche: z.string(), asin: z.string().regex(/^[A-Z0-9]{10}$/).optional() })).default([]),
  sources: z.array(z.object({ nom: z.string(), url: z.url() })).default([]),
});
const rubrique = (dir: string) =>
  defineCollection({ loader: glob({ pattern: '**/*.md', base: `./src/content/${dir}` }), schema });

export const collections = {
  actualites: rubrique('actualites'),
  guides: rubrique('guides'),
  equipement: rubrique('equipement'),
};
