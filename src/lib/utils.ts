import { getCollection } from 'astro:content';

// Les dates saisies dans l'admin sont des heures « locales » (heure de Paris)
// enregistrées sans fuseau. On les affiche donc telles quelles (timeZone UTC).
const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('fr-FR', { timeZone: 'UTC', ...o });

export const dateLongue = (d: Date) => fmt({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d);
export const dateCourte = (d: Date) => fmt({ day: 'numeric', month: 'long', year: 'numeric' }).format(d);
export const heure = (d: Date) => fmt({ hour: '2-digit', minute: '2-digit' }).format(d).replace(':', 'h');
export const jour = (d: Date) => fmt({ day: '2-digit' }).format(d);
export const mois = (d: Date) => fmt({ month: 'short' }).format(d).replace('.', '');

/** Fin d'un événement : la date de fin, sinon le début + 4 h. */
export const finEvenement = (e: { debut: Date; fin?: Date }) =>
  e.fin ?? new Date(e.debut.getTime() + 4 * 3600 * 1000);

export async function evenements() {
  const tous = await getCollection('evenements', ({ data }) => !data.brouillon);
  return tous.sort((a, b) => a.data.debut.getTime() - b.data.debut.getTime());
}

export async function actualites() {
  const toutes = await getCollection('actualites', ({ data }) => !data.brouillon);
  return toutes.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** « Maintenant » exprimé en heure de Paris, au même format que les dates saisies. */
export function maintenantParis() {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).formatToParts(new Date()).map((x) => [x.type, x.value]),
  );
  return new Date(`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:00Z`);
}

export const initiales = (nom: string) =>
  nom.split(/\s+/).filter(Boolean).slice(0, 2).map((m) => m[0]!.toUpperCase()).join('');
