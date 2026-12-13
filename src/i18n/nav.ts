import { route, type Locale } from './routes';
import { pageById, PAGES } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  fr: { home: 'Accueil', method: 'Méthode et sources', about: 'À propos', widget: 'Intégrer le calculateur', contact: 'Contact', editorial: 'Politique éditoriale', privacy: 'Confidentialité', terms: 'Mentions légales', cookies: 'Cookies' },
  en: { home: 'Home', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
// Menu court (§17.9) : 4 rubriques, 7 liens au plus chacune ; les fiches et les duels sont dans le pied de page.
const RUBRIQUES: Array<{ g: Group; fr: [string, string]; en: [string, string] }> = [
  { g: 'catalogue', fr: ['Modèles', 'Tout le catalogue, les moins chers, un duel'], en: ['Models', 'Full catalogue, cheapest bikes, head to head'] },
  { g: 'usage', fr: ['En ville, au travail', 'Ville, pliant, cargo, cadre bas'], en: ['City and commuting', 'City, folding, cargo, step-through'] },
  { g: 'sport', fr: ['Balades et chemins', 'Balades et retraite, VTT, fatbike, occasion'], en: ['Leisure and trails', 'Leisure rides, mountain, fat bike, used'] },
  { g: 'regles', fr: ['Règles, aides, coût', 'Aides par ville, vélo ou voiture, assurance, batterie'], en: ['Rules, grants, cost', 'Grants by city, e-bike or car, insurance, battery'] },
];
const de = (g: Group, lang: Locale) => PAGES.filter((p) => p.group === g && p[lang]).map((p) => link(p.id, lang));
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? pageById(id)?.[lang]?.nav ?? pageById(id)?.fr.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
export const navCategories = (lang: Locale): Array<NavCategory & { sub: string }> =>
  RUBRIQUES.map((c) => ({ label: c[lang][0], sub: c[lang][1], links: de(c.g, lang).slice(0, 7) })).filter((c) => c.links.length);
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [
  ...RUBRIQUES.map((c) => ({ label: c[lang][0], links: de(c.g, lang) })),
  { label: lang === 'fr' ? 'Fiches des vélos' : 'Bike sheets', links: de('modele', lang) },
  { label: 'Duels', links: de('duel', lang) },
  { label: lang === 'fr' ? 'Le site' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) },
].filter((c) => c.links.length);
export const popularLinks = (_lang: Locale): NavLink[] => [];
/** Un seul pays : pas de choix d'État (trame : `navChoix` facultatif). */
export const navChoix = undefined;
