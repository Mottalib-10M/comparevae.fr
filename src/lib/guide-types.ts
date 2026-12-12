/**
 * Une page (fiche d'un vélo, marque, catégorie, guide) = UN fichier dans `src/content/`, les deux langues dedans.
 * Le cœur du site (routes, menus, pied de page, sitemap, hreflang, schémas, maillage) le lit seul.
 */
import type { Velo } from './engine/velos';
export type Lang = 'fr' | 'en';
export type Group = 'usage' | 'sport' | 'marque' | 'modele' | 'regles';
export type Tool = 'mini';
export interface FAQ { q: string; a: string }

/** Outils d'écriture passés au corps : liens internes, nombres au format de la langue, données. Aucun chiffre à la main. */
export interface Helpers {
  lang: Lang;
  a: (id: string, text: string) => string;
  eur: (n: number, decimals?: number) => string;
  num: (n: number, decimals?: number) => string;
  date: (iso: string) => string;
  src: (key: string, text?: string) => string;
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string, align?: Array<'l' | 'r'>) => string;
  v: (id: string) => Velo;
  /** Tableau de comparaison des vélos donnés (photo exclue) : prix, batterie, autonomie estimée, poids, moteur. */
  tableVelos: (ids: string[], caption?: string) => string;
  /** Cartes avec photo des vélos donnés (lien vers leur fiche). */
  cartes: (ids: string[]) => string;
  /** Autonomie estimée d'un vélo en mode mixte, arrondie (« 54 km »). */
  auto: (id: string, mode?: number) => string;
  /** Fourchette annoncée par la marque (« 40 à 120 km ») ou « non publiée ». */
  annonce: (id: string) => string;
  /** Consommations de référence du site (Wh/km), formatées. */
  conso: (mode: 1 | 2 | 3) => string;
  /** Nombre de vélos qui publient une autonomie (base de la consommation de référence). */
  nConso: number;
  R: typeof import('./engine/regles').R;
  M: typeof import('./engine/index');
  P: typeof import('./engine/params').P;
}

export interface PageText {
  slug: string;
  nav: string;
  card: string;
  /** 50 à 60 caractères, terme-clé en tête (MASTERFACTORY §11). */
  title: string;
  /** 150 à 160 caractères. */
  description: string;
  h1: string;
  intro: string | ((h: Helpers) => string);
  /** Bloc citable : UN paragraphe d'au moins 120 mots (§21). */
  resume: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
  body: (h: Helpers) => string;
}

export interface PageDef {
  id: string;
  group: Group;
  order: number;
  /** Outil de la page (lib/minis/<mini>.ts). */
  mini?: string;
  miniHref?: string;
  tool?: Tool;
  /** Valeurs données par la page à l'outil (fiche d'un vélo : le vélo). */
  outil?: Record<string, number>;
  verrou?: string[];
  /** Vélos montrés en photo en tête de page (fiche : le vélo ; marque, catégorie : la gamme). */
  velos?: string[];
  related: string[];
  sources: string[];
  fr: PageText;
  en: PageText;
}
export const defineGuide = (g: PageDef): PageDef => g;
