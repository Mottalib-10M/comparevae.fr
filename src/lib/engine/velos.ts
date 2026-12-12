/** Fiches des vélos (velos.json) et autonomie comparable. Fonctions pures, aucun chiffre en dur. */
import DATA from '../../data/velos.json';

export type Categorie = 'ville' | 'trekking' | 'vtt' | 'cargo' | 'pliant' | 'fatbike' | 'speed' | 'route';
export type Plage = [number, number];
export interface Photo { fichier: string; largeur: number; hauteur: number; alt: { fr: string; en: string }; auteur: string; licence: string; licenceUrl: string; source: string }
export interface Velo {
  id: string; n: number;
  /** Chemin de la fiche dans chaque langue (vérifié contre les routes par minis.test.ts) ; null = pas de page. */
  chemin: { fr: string; en: string } | null;
  marque: string; marqueId: string; modele: string; millesime: string | null;
  categories: Categorie[];
  /** Cadre ouvert (enjambement bas) disponible. */
  cadreBas: boolean;
  prix: number; prixMax?: number | null;
  moteur: { nom: string; position: 'pedalier' | 'roue_ar' | 'roue_av' | 'moyeu'; coupleNm: number | null };
  wh: number; whMax?: number | null;
  /** Autonomie annoncée par la marque, km : [la plus courte, la plus longue] ; null si non publiée. */
  autonomie: Plage | null;
  poidsKg: number | null;
  vitesseKmh: number; puissanceW: number;
  url: string; lu: string;
  note: { fr: string; en: string };
  /** Précision affichée sous la photo (version photographiée, format). */
  carte?: { fr: string; en: string };
  /** La photo montre un cadre bas (page cadre bas : seules ces photos y sont montrées). */
  photoCadreBas?: boolean;
  /** Nom de la version à cadre bas quand il diffère du modèle (VanMoof S6 Open). */
  cadreBasNom?: string;
  /** Dimensions plié publiées par la marque (pliants). */
  plie?: { fr: string; en: string };
  /** Ce que vaut le prix affiché pour la version à cadre bas (relevé chez la marque). */
  cadreBasPrix?: { fr: string; en: string };
  photo: Photo;
}
export const VELOS = (DATA.velos as unknown as Velo[]).slice().sort((a, b) => a.n - b.n);
export const MARQUES = DATA.marques as unknown as Record<string, { nom: string; url: string }>;
export const velo = (id: string): Velo => { const v = VELOS.find((x) => x.id === id); if (!v) throw new Error(`Vélo inconnu : ${id}`); return v; };
export const veloN = (n: number): Velo | undefined => VELOS.find((x) => x.n === n);
export const parCategorie = (c: Categorie) => VELOS.filter((v) => v.categories.includes(c));
export const parMarque = (m: string) => VELOS.filter((v) => v.marqueId === m);

const mediane = (xs: number[]) => { const s = xs.slice().sort((a, b) => a - b); const m = Math.floor(s.length / 2); return s.length ? (s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2) : NaN; };
/**
 * Consommation de référence du site, en Wh/km, tirée des annonces des marques elles-mêmes : pour chaque vélo qui publie
 * une autonomie, capacité ÷ autonomie la plus longue (assistance la plus faible) et capacité ÷ autonomie la plus courte
 * (assistance la plus forte). On garde la médiane de chaque colonne, sur tous les vélos ; « mixte » est leur moyenne.
 * Ainsi tous les vélos sont mesurés avec la même règle, quelle que soit la façon dont leur marque compte.
 */
export function consoReference() {
  const avec = VELOS.filter((v) => v.autonomie && v.autonomie[0] > 0 && v.autonomie[1] > 0);
  const eco = mediane(avec.map((v) => v.wh / v.autonomie![1]));
  const fort = mediane(avec.map((v) => v.wh / v.autonomie![0]));
  return { eco, mixte: (eco + fort) / 2, fort, n: avec.length };
}
export type Mode = 1 | 2 | 3;
export const whKm = (mode: number) => { const c = consoReference(); return mode === 1 ? c.eco : mode === 3 ? c.fort : c.mixte; };
/** Autonomie estimée (km) d'une batterie de `wh`, à `sante` % de sa capacité d'origine, selon le mode. */
export const autonomie = (wh: number, mode: number, sante = 100) => (Math.max(0, wh) * Math.min(100, Math.max(0, sante)) / 100) / whKm(mode);
/** Prix au Wh de batterie (repère de valeur, pas de qualité). */
export const prixParWh = (v: Velo) => v.prix / v.wh;
