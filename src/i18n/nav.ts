import { route, type Locale } from './routes';
import { pageById, PAGES } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  fr: { home: 'Tous les vélos', method: 'Méthode et sources', about: 'À propos', widget: 'Intégrer le calculateur', contact: 'Contact', editorial: 'Politique éditoriale', privacy: 'Confidentialité', terms: 'Mentions légales', cookies: 'Cookies' },
  en: { home: 'All bikes', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
// Menu court (trame 2026-11-25, §17.9) : 4 rubriques nommées d'après la situation du lecteur, 7 liens au plus chacune.
const RUBRIQUES: Array<{ g: Group; fr: [string, string]; en: [string, string] }> = [
  { g: 'usage', fr: ['En ville, au travail', 'Ville, pliant, cargo, cadre bas, petit budget'], en: ['City and commuting', 'City, folding, cargo, step-through, low budget'] },
  { g: 'sport', fr: ['Chemins et loisirs', 'VTT, fatbike, draisienne, occasion'], en: ['Trails and leisure', 'Mountain, fat bike, balance bike, used'] },
  { g: 'marque', fr: ['Marques', 'Les gammes et leurs prix'], en: ['Brands', 'Ranges and their prices'] },
  { g: 'regles', fr: ['Règles, aides, coût', 'Aides locales, speed bike, assurance, batterie'], en: ['Rules, grants, cost', 'Local grants, speed pedelec, insurance, battery'] },
];
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? pageById(id)?.[lang].nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
export const navCategories = (lang: Locale): Array<NavCategory & { sub: string }> =>
  RUBRIQUES.map((c) => ({ label: c[lang][0], sub: c[lang][1], links: PAGES.filter((p) => p.group === c.g).slice(0, 7).map((p) => link(p.id, lang)) })).filter((c) => c.links.length);
export const navDirect = (_lang: Locale): NavLink[] => [];
const MODELES: Record<Locale, string> = { fr: 'Fiches des vélos', en: 'Bike sheets' };
export const footerColumns = (lang: Locale): NavCategory[] => [
  ...RUBRIQUES.map((c) => ({ label: c[lang][0], links: PAGES.filter((p) => p.group === c.g).map((p) => link(p.id, lang)) })),
  { label: MODELES[lang], links: PAGES.filter((p) => p.group === 'modele').map((p) => link(p.id, lang)) },
  { label: lang === 'fr' ? 'Le site' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) },
].filter((c) => c.links.length);
export const popularLinks = (_lang: Locale): NavLink[] => [];
/** Un seul pays : pas de choix d'État (trame : `navChoix` facultatif). */
export const navChoix = undefined;
