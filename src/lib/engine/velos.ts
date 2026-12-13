/** Fiches des vélos (velos.json) et autonomie comparable. Fonctions pures, aucun chiffre en dur. */
import DATA from '../../data/velos.json';

export type Categorie = 'ville' | 'trekking' | 'vtt' | 'cargo' | 'pliant' | 'fatbike' | 'speed' | 'route';
export type Plage = [number, number];
export interface Photo { fichier: string; largeur: number; hauteur: number; alt: { fr: string; en: string }; auteur: string; licence: string; licenceUrl: string; source: string }
export interface Velo {
  id: string; n: number;
  /** Chemin de la fiche dans chaque langue (vérifié au build contre les routes) ; null = pas de page : le vélo vit dans le
   *  catalogue (/fr/tous-les-velos/#id, fenêtre ouverte par la carte). `en: null` : fiche en français seulement. */
  chemin: { fr: string; en: string | null } | null;
  marque: string; marqueId: string; modele: string; millesime: string | null;
  categories: Categorie[];
  /** Cadre ouvert (enjambement bas) disponible. */
  cadreBas: boolean;
  /** Forme du cadre sur la photo. */
  cadre: 'bas' | 'trapeze' | 'haut' | 'pliant';
  /** Enfants transportés, quand la marque donne un nombre (cargos). */
  enfants?: { n: number; fr: string; en: string };
  prix: number; prixMax?: number | null;
  /** Tarif normal (barré) quand `prix` est une offre : c'est lui qui sert aux écarts de prix. */
  tarif?: number;
  moteur: { nom: string; position: 'pedalier' | 'roue_ar' | 'roue_av' | 'moyeu'; coupleNm: number | null };
  /** Capacité de la batterie de la version au prix affiché ; null = non publiée par la marque (autonomie non estimée). */
  wh: number | null; whMax?: number | null;
  /** Autonomie annoncée par la marque, km : [la plus courte, la plus longue] ; null si non publiée. */
  autonomie: Plage | null;
  poidsKg: number | null;
  vitesseKmh: number; puissanceW: number;
  url: string; lu: string;
  /** Prix lu ailleurs que sur `url` (boutique de la marque). */
  prixUrl?: string;
  /** Revendeur français où prix et fiche ont été lus, quand la marque n'affiche pas de prix lisible ; sinon la marque. */
  vendeur?: string;
  note?: { fr: string; /** Absent : fiche en français seulement. */ en?: string };
  /** Précision affichée sous la photo (version photographiée, format). */
  carte?: { fr: string; en: string };
  /** Hauteur d'enjambement publiée par la marque, cm (plus petite taille). */
  enjambement?: number;
  /** La photo montre un cadre bas (page cadre bas : seules ces photos y sont montrées). */
  photoCadreBas?: boolean;
  /** Nom de la version à cadre bas quand il diffère du modèle (VanMoof S6 Open). */
  cadreBasNom?: string;
  /** Prix de la version à cadre bas quand il diffère de `prix`. */
  prixBas?: number;
  /** Nom de la version à cadre bas, si elle en a un autre. */
  nomBas?: string;
  /** Dimensions plié publiées par la marque (pliants). */
  plie?: { fr: string; en: string };
  /** Ce que vaut le prix affiché pour la version à cadre bas (relevé chez la marque). */
  cadreBasPrix?: { fr: string; en: string };
  /** « À savoir avant d'acheter », une phrase (fiche). */
  avant?: { fr: string; en?: string };
  photo: Photo;
}
export const VELOS = (DATA.velos as unknown as Velo[]).slice().sort((a, b) => a.n - b.n);
export const MARQUES = DATA.marques as unknown as Record<string, { nom: string; url: string; /** Recherches Google par mois, tranche basse (Keyword Planner, France, 12/12/2026) ; absent = non mesuré. */ recherches?: number }>;
/** Où le prix et la fiche ont été lus : « le site de Tern » ou « le site du revendeur My-Vélo ». */
export const luSur = (v: Velo, l: 'fr' | 'en') => (v.vendeur ? (l === 'fr' ? `le site du revendeur ${v.vendeur}` : `the website of the dealer ${v.vendeur}`) : l === 'fr' ? `le site de ${MARQUES[v.marqueId].nom}` : `the website of ${MARQUES[v.marqueId].nom}`);
export const nomVelo = (v: Velo) => `${v.marque} ${v.modele}`;
/** Nom raccourci pour les listes déroulantes, assez étroit pour tenir sur un téléphone et dans le menu à 1 024 px. */
export const nomCourt = (v: Velo) => nomVelo(v).replace(/ (et|C:62|Family Hybrid|\(|SUV|biporteur|GT$).*$/, '');
/** Adresse d'un vélo : sa fiche dans la langue, sinon sa carte dans le catalogue. */
export const CATALOGUE = { fr: '/fr/tous-les-velos/', en: '/en/all-e-bikes-france/' } as const;
export const lienVelo = (v: Velo, l: 'fr' | 'en') => v.chemin?.[l] ?? `${CATALOGUE[l]}#${v.id}`;
/** Les plus recherchés : volume de recherche de la marque, puis ordre d'ajout (aucune vente par modèle n'est publiée). */
export const parRecherche = (vs: Velo[]) => vs.slice().sort((a, b) => (MARQUES[b.marqueId].recherches ?? 0) - (MARQUES[a.marqueId].recherches ?? 0) || a.n - b.n);
export const velo = (id: string): Velo => { const v = VELOS.find((x) => x.id === id); if (!v) throw new Error(`Vélo inconnu : ${id}`); return v; };
export const veloN = (n: number): Velo | undefined => VELOS.find((x) => x.n === n);
export const parCategorie = (c: Categorie) => VELOS.filter((v) => v.categories.includes(c));
export const parMarque = (m: string) => VELOS.filter((v) => v.marqueId === m);

const mediane = (xs: number[]) => { const s = xs.slice().sort((a, b) => a - b); const m = Math.floor(s.length / 2); return s.length ? (s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2) : NaN; };
/**
 * Consommation de référence du site, en Wh/km, tirée des annonces des marques elles-mêmes : pour chaque vélo qui publie
 * une autonomie en fourchette, capacité ÷ autonomie la plus longue (assistance la plus faible) et capacité ÷ autonomie la plus courte
 * (assistance la plus forte). On garde la médiane de chaque colonne, sur tous les vélos ; « mixte » est leur moyenne.
 * Ainsi tous les vélos sont mesurés avec la même règle, quelle que soit la façon dont leur marque compte.
 */
export function consoReference() {
  const avec = VELOS.filter((v): v is Velo & { wh: number } => !!v.wh && !!v.autonomie && v.autonomie[0] > 0 && v.autonomie[1] > v.autonomie[0]);
  const eco = mediane(avec.map((v) => v.wh / v.autonomie![1]));
  const fort = mediane(avec.map((v) => v.wh / v.autonomie![0]));
  return { eco, mixte: (eco + fort) / 2, fort, n: avec.length };
}
export type Mode = 1 | 2 | 3;
export const whKm = (mode: number) => { const c = consoReference(); return mode === 1 ? c.eco : mode === 3 ? c.fort : c.mixte; };
/** Autonomie estimée (km) d'une batterie de `wh`, à `sante` % de sa capacité d'origine, selon le mode. */
export const autonomie = (wh: number, mode: number, sante = 100) => (Math.max(0, wh) * Math.min(100, Math.max(0, sante)) / 100) / whKm(mode);
export const tarif = (v: Velo) => v.tarif ?? v.prix;
/** Prix au Wh de batterie (repère de valeur, pas de qualité). */
export const prixParWh = (v: Velo & { wh: number }) => tarif(v) / v.wh;
export type VeloWh = Velo & { wh: number };
/** Vélos dont la marque publie la batterie : seuls eux ont une autonomie estimée et un prix au Wh. */
export const avecWh = (vs: Velo[]) => vs.filter((v): v is VeloWh => v.wh !== null);
/** Autonomie estimée d'un vélo (km), jamais au-dessus du maximum annoncé par sa marque (un cargo chargé consomme plus que la
 *  règle commune) ; null quand sa batterie n'est pas publiée. */
export const autoVelo = (v: Velo, mode = 2, sante = 100) => (v.wh === null ? null : Math.min(autonomie(v.wh, mode, sante), v.autonomie?.[1] ?? Infinity));
