import { route, type Locale } from './routes';
import { pageById, PAGES } from '../lib/guides';
import { VELOS, lienVelo, nomVelo } from '../lib/engine/velos';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  fr: { home: 'Accueil', method: 'Méthode et sources', about: 'À propos', widget: 'Intégrer le calculateur', contact: 'Contact', editorial: 'Politique éditoriale', privacy: 'Confidentialité', terms: 'Mentions légales', cookies: 'Cookies' },
  en: { home: 'Home', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
// Menu court (§17.9) : 4 rubriques, 7 liens au plus chacune ; les fiches et les duels sont dans le pied de page.
const RUBRIQUES: Array<{ g: Group; fr: [string, string]; en: [string, string] }> = [
  { g: 'catalogue', fr: ['Modèles', 'Tout le catalogue, les moins chers, par marque'], en: ['Models', 'Full catalogue, cheapest bikes, head to head'] },
  { g: 'duel', fr: ['Duels', 'Deux vélos face à face, ou le vôtre'], en: ['Comparisons', 'Two or three bikes side by side'] },
  { g: 'usage', fr: ['Par usage', 'Ville, pliant, cargo, balades, VTT'], en: ['By use', 'City, folding, cargo, leisure, mountain'] },
  { g: 'regles', fr: ['Règles et aides', 'Aides par ville, leasing, vélo ou voiture, assurance'], en: ['Rules and grants', 'Grants by city, leasing, e-bike or car, insurance'] },
];
const de = (g: Group, lang: Locale) => [...(g === 'duel' ? [link('comparatif-velo-electrique', lang)] : []), ...PAGES.filter((p) => p.group === g && p[lang] && p.id !== 'comparatif-velo-electrique').map((p) => link(p.id, lang))];
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? pageById(id)?.[lang]?.nav ?? pageById(id)?.fr.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
export const navCategories = (lang: Locale): Array<NavCategory & { sub: string }> =>
  RUBRIQUES.map((c) => ({ label: c[lang][0], sub: c[lang][1], links: de(c.g, lang).slice(0, 7) })).filter((c) => c.links.length);
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [
  ...RUBRIQUES.map((c) => ({ label: c[lang][0], links: de(c.g, lang) })),
  { label: lang === 'fr' ? 'Fiches des vélos' : 'Bike sheets', links: de('modele', lang) },
  { label: lang === 'fr' ? 'Le site' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) },
].filter((c) => c.links.length);
export const popularLinks = (_lang: Locale): NavLink[] => [];
/** Nom raccourci pour la liste du menu, assez étroite pour tenir à 1 024 px. */
const court = (v: (typeof VELOS)[number]) => nomVelo(v).replace(/ (et|C:62|Family Hybrid|\(|SUV|biporteur).*$/, '');
/** Choix « Votre vélo » du menu : chaque vélo du catalogue, sa page ou sa fenêtre. */
export const navChoix = (lang: Locale) => ({ label: lang === 'fr' ? 'Votre vélo' : 'Your bike', choisir: lang === 'fr' ? 'Choisir un vélo' : 'Choose a bike',
  options: VELOS.map((v) => ({ href: lienVelo(v, lang), label: court(v) })).sort((a, b) => a.label.localeCompare(b.label, 'fr')) });
