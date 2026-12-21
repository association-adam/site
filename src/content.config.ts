import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Chaque collection correspond à un dossier de src/content/ et à une rubrique
// de l'interface d'administration (/admin). Les champs doivent rester alignés
// avec public/admin/config.yml.

const vide = (v: unknown) => (v === '' || v === null ? undefined : v);
const texteOpt = z.preprocess(vide, z.string().optional());

// Date/heure saisie en heure de Paris, sans fuseau : on la lit « telle quelle » (UTC)
// pour que l'heure affichée soit exactement celle tapée dans l'admin.
const naive = (v: unknown) =>
  typeof v === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(v.trim()) ? v.trim() + 'Z' : v;
const dateHeure = z.preprocess(naive, z.coerce.date());

const actualites = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/actualites' }),
  schema: z.object({
    titre: z.string(),
    date: z.coerce.date(),
    resume: z.string(),
    image: texteOpt,
    brouillon: z.boolean().default(false),
  }),
});

const evenements = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/evenements' }),
  schema: z.object({
    titre: z.string(),
    debut: dateHeure,
    fin: z.preprocess((v) => naive(vide(v)), z.coerce.date().optional()),
    lieu: z.string(),
    categorie: z.string().default('Autre'),
    resume: z.string(),
    image: texteOpt,
    lien_inscription: texteOpt,
    brouillon: z.boolean().default(false),
  }),
});

const poles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/poles' }),
  schema: z.object({
    nom: z.string(),
    description: z.string(),
    ordre: z.number().default(10),
  }),
});

const membres = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/membres' }),
  schema: z.object({
    nom: z.string(),
    role: z.string(),
    pole: z.string(),
    photo: texteOpt,
    promo: texteOpt,
    ordre: z.number().default(10),
  }),
});

const partenaires = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/partenaires' }),
  schema: z.object({
    nom: z.string(),
    logo: texteOpt,
    site: texteOpt,
    avantage: texteOpt,
    niveau: z.string().default('Partenaire'),
    ordre: z.number().default(10),
  }),
});

const documents = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/documents' }),
  schema: z.object({
    titre: z.string(),
    categorie: z.string().default('Autre'),
    fichier: texteOpt,
    lien: texteOpt,
    description: texteOpt,
    restreint: z.boolean().default(false),
    date: z.coerce.date(),
  }),
});

const faq = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/faq' }),
  schema: z.object({
    question: z.string(),
    categorie: z.string().default('Général'),
    ordre: z.number().default(10),
  }),
});

// Pages de texte libre (ex. « L'Académie »), modifiables dans l'admin.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    titre: z.string(),
    intro: texteOpt,
    image: texteOpt,
  }),
});

// Pages libres : créées par le bureau dans l'admin à partir d'un modèle.
const listeOpt = <T extends z.ZodTypeAny>(t: T) => z.preprocess((v) => (v == null || v === '' ? [] : v), z.array(t));
const pagesLibres = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages-libres' }),
  schema: z.object({
    modele: z.enum(['article', 'presentation', 'cartes', 'galerie', 'evenement']),
    titre: z.string(),
    intro: texteOpt,
    image: texteOpt,
    publiee: z.boolean().default(false),
    menu: z.string().default('Aucun'),
    ordre: z.number().default(10),
    sections: listeOpt(z.object({ titre: texteOpt, texte: texteOpt, image: texteOpt, legende: texteOpt })),
    cartes: listeOpt(z.object({ titre: z.string(), texte: texteOpt, image: texteOpt, lien: texteOpt })),
    photos: listeOpt(z.object({ image: z.string(), legende: texteOpt })),
    date: z.preprocess((v) => naive(vide(v)), z.coerce.date().optional()),
    lieu: texteOpt,
    bouton_texte: texteOpt,
    bouton_lien: texteOpt,
  }),
});

export const collections = { actualites, evenements, poles, membres, partenaires, documents, faq, pages, pagesLibres };
