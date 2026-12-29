import { existsSync } from 'node:fs';
import photos from './data/photos.json';

export const SITE = {
  name: 'Natation.net',
  url: 'https://natation.net',
  description:
    "Actualité de la natation, guides pour apprendre et progresser, eau libre et conseils d'équipement. Un site indépendant pour tous les nageurs.",
  email: 'contact@natation.net',
  editor: 'Med Adel',
  amazonTag: 'natation02-21',
  // Clé publique de formulaire Web3Forms (visible par nature dans la page).
  web3formsKey: '58e07eae-1c19-4d46-9382-610d773f4c1f',
  lastUpdate: 'décembre 2026',
};

export const RUBRIQUES = {
  actualites: {
    name: 'Actualités',
    title: 'Actualités de la natation',
    description: "Résultats, championnats, équipe de France et vie des bassins : l'actualité de la natation expliquée.",
    intro: "Les grands rendez-vous, l'équipe de France et ce qui change pour les nageurs, avec les sources à chaque article.",
  },
  guides: {
    name: 'Guides',
    title: 'Guides pour apprendre à nager et progresser',
    description: "Apprendre à nager, respirer en crawl, construire ses séances, nager en eau libre : des guides pratiques et clairs.",
    intro: "De la première séance à l'eau libre : des méthodes simples, à lire avant d'aller nager.",
  },
  equipement: {
    name: 'Équipement',
    title: "Équipement de natation : guides d'achat",
    description: "Lunettes, combinaison, planche, palmes, sac : comment choisir son équipement de natation selon sa pratique.",
    intro: "Ce qui est utile, ce qui peut attendre et les critères à vérifier avant d'acheter.",
  },
} as const;
export type Rubrique = keyof typeof RUBRIQUES;

/** Lien de recherche Amazon.fr avec le tag partenaire (ni prix ni image copiés). */
export function amazonSearch(query: string): string {
  return `https://www.amazon.fr/s?k=${encodeURIComponent(query).replace(/%20/g, '+')}&tag=${SITE.amazonTag}`;
}

/** Lien direct vers une fiche Amazon.fr (code ASIN de 10 caractères) avec le tag partenaire. */
export function amazonProduct(asin: string): string {
  return `https://www.amazon.fr/dp/${asin}?tag=${SITE.amazonTag}`;
}

export const DISCLOSURE =
  'En tant que Partenaire Amazon, je réalise un bénéfice sur les achats remplissant les conditions requises.';

export type PhotoName = keyof typeof photos;
export function photo(name: PhotoName) {
  const p = photos[name];
  const local = existsSync(`public/photos/${name}-og.jpg`);
  const cdn = (w: number) =>
    `https://images.pexels.com/photos/${p.id}/pexels-photo-${p.id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
  const src = (w: number) => (local ? `/photos/${name}-${w}.webp` : cdn(w));
  return {
    alt: p.alt,
    pos: p.pos,
    credit: `https://www.pexels.com/photo/${p.id}/`,
    src: src(960),
    srcset: [480, 960, 1600].map((w) => `${src(w)} ${w}w`).join(', '),
    og: local ? `${SITE.url}/photos/${name}-og.jpg` : `${cdn(1200)}&h=630&fit=crop`,
  };
}

export const dateFr = (d: Date) =>
  d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
