import { getCollection } from 'astro:content';

// Adresses déjà utilisées par le site : une page libre qui porterait le même nom
// reçoit le suffixe « -page » au lieu d'écraser la page existante.
const RESERVEES = new Set(['agenda', 'actualites', 'bureau', 'partenaires', 'documents', 'contact', 'faq',
  'academie', 'mentions-legales', 'admin', 'uploads', 'images', 'emails', '404']);

export const adresse = (id: string) => `/${RESERVEES.has(id) ? `${id}-page` : id}/`;

export async function pagesPubliees() {
  const pages = await getCollection('pagesLibres', ({ data }) => data.publiee);
  return pages.sort((a, b) => a.data.ordre - b.data.ordre || a.data.titre.localeCompare(b.data.titre, 'fr'));
}

/** Pages à ajouter dans un emplacement du menu (« L'Académie », « Ressources » ou « Menu principal »). */
export async function pagesDuMenu(emplacement: string) {
  return (await pagesPubliees()).filter((p) => p.data.menu === emplacement).map((p) => ({ href: adresse(p.id), label: p.data.titre }));
}

/** Découpe un texte saisi dans l'admin en paragraphes (une ligne vide = nouveau paragraphe). */
export const paragraphes = (t?: string) => (t ?? '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
