/** Aides locales à l'achat (aides.json, chaque ligne lue sur la page officielle de la collectivité). Fonctions pures. */
import DATA from '../../data/aides.json';

export type TypeVelo = 'vae' | 'cargo' | 'pliant' | 'occasion' | 'adapte';
/** `paliers` : plafond qui dépend du prix ([prix TTC au plus, plafond], dans l'ordre), sinon `plafond`. */
export interface Regle { pct: number; plafond: number; base: 'HT' | 'TTC' | 'forfait'; paliers?: Array<[number, number]>;
  /** Plafond de la tranche de revenus la moins aidée (encore éligible) : le montant va alors de lui à `plafond`. */
  plancherTranche?: number;
  /** Prix du vélo au-delà duquel l'aide n'est plus versée. */
  prixMax?: number }
export interface Demande { quand: 'avant' | 'apres'; fr: string; en: string }
export interface Aide {
  id: string; n: number; nom: { fr: string; en: string }; zone: { fr: string; en: string };
  source: string; statut: 'en_vigueur' | 'suspendue' | 'terminee';
  regles: Partial<Record<TypeVelo, Regle>>;
  /** Condition de revenu en clair ; null si aucune. */
  revenu: { fr: string; en: string } | null;
  conditions: { fr: string; en: string };
  /** Tranches de revenu, de la plus aidée à la moins aidée : la première suit `regles`, les suivantes leur propre règle ;
   *  type absent d'une tranche = montant non précisé par la page ; `max` null = sans plafond de revenu. */
  tranches?: Array<{ max: number | null; regles?: Partial<Record<TypeVelo, Regle>> }>;
  /** Le revenu se compte en quotient familial de la CAF, pas en revenu fiscal de référence par part. */
  critere?: 'qf';
  /** Quand déposer la demande, d'après la page ou le règlement ; absent = non précisé. */
  demande?: Demande;
  /** Types de vélo aidés sans condition de revenu. */
  exempts?: TypeVelo[];
}
export const AIDES = (DATA.aides as unknown as Aide[]).slice().sort((a, b) => a.n - b.n);
export const aideN = (n: number) => AIDES.find((a) => a.n === n);
export const aide = (id: string) => { const a = AIDES.find((x) => x.id === id); if (!a) throw new Error(`Aide inconnue : ${id}`); return a; };
/** Autres territoires : fiche du service public « Mes aides » (France Travail), montrée telle quelle avec sa date, sans calcul. */
export interface AideFiche { n: number; ville: string; nom: string; max: number; montant: { fr: string; en: string }; maj: string; condition: { fr: string; en: string }; url: string;
  /** Lu sur le site de la collectivité (sinon : fiche Mes aides) ; `close` : pas de dossier possible aujourd'hui. */ officiel?: boolean; etat?: 'close'; demande?: Demande }
export const AIDES_FICHES = DATA.autres as AideFiche[];
/** Grandes villes cherchées sans trouver de montant publié pour 2026 : réponse datée plutôt qu'une absence. */
export interface VilleCherchee { n: number; ville: string; agglo: string; fait: { fr: string; en: string } | null; url: string | null }
/** Aides arrêtées, d'après la page officielle. */
export interface AideArretee { n: number; ville: string; nom: string; texte: { fr: string; en: string }; url: string }
export const AIDES_ARRETEES = DATA.arretees as AideArretee[];
export const VILLES_CHERCHEES = DATA.cherchees as VilleCherchee[];
/** Recherche par commune du même service public, pour une ville absente des deux listes. */
export const MES_AIDES = 'https://mes-aides.francetravail.fr/transport/acheter-ou-louer-un-vehicule';
export const TVA = DATA.tva as number;
const applique = (r: Regle, prixTTC: number) => {
  const plafond = r.paliers?.find(([max]) => prixTTC <= max)?.[1] ?? r.plafond, p = Math.max(0, prixTTC);
  return r.base === 'forfait' ? Math.min(plafond, p) : Math.min(plafond, (r.base === 'HT' ? p / (1 + TVA) : p) * r.pct / 100);
};
/** Montant d'une aide pour un vélo payé `prixTTC` : pourcentage de la base (HT ou TTC) dans la limite du plafond. */
export function montantAide(a: Aide, type: TypeVelo, prixTTC: number): number | null {
  const r = a.regles[type];
  if (!r || a.statut !== 'en_vigueur' || (r.prixMax && prixTTC > r.prixMax)) return null;
  return applique(r, prixTTC);
}
/** Montant pour la tranche de revenus la moins aidée encore éligible (null si l'aide n'a pas de tranches). */
export function montantAideBas(a: Aide, type: TypeVelo, prixTTC: number): number | null {
  const r = a.regles[type];
  if (!r || r.plancherTranche === undefined || a.statut !== 'en_vigueur') return null;
  if (r.base === 'forfait') return Math.min(r.plancherTranche, Math.max(0, prixTTC));
  const base = r.base === 'HT' ? prixTTC / (1 + TVA) : prixTTC;
  return Math.min(r.plancherTranche, Math.max(0, base) * r.pct / 100);
}
/** Aide selon le revenu du lecteur (0 = inconnu) : [au moins, au plus] ; null si le vélo n'est pas aidé. */
export function aideSelonRevenu(a: Aide, type: TypeVelo, prixTTC: number, revenu: number): [number, number] | null {
  const m = montantAide(a, type, prixTTC);
  if (m === null) return null;
  if (!a.tranches || a.exempts?.includes(type)) return [m, m];
  const montant = (i: number): [number, number] => { const t = a.tranches![i], r = i ? t.regles?.[type] : a.regles[type]; return r ? [applique(r, prixTTC), applique(r, prixTTC)] : [montantAideBas(a, type, prixTTC) ?? 0, m]; };
  if (!revenu) { const n = a.tranches.length - 1; return [a.tranches[n].max === null ? montant(n)[0] : 0, m]; }
  const i = a.tranches.findIndex((t) => t.max === null || revenu <= t.max);
  return i < 0 ? [0, 0] : montant(i);
}
/** Prix après l'aide d'Île-de-France Mobilités, la seule grande aide sans condition de revenu ; null si le vélo n'entre pas
 *  dans ses types (VTT, fatbike, 45 km/h : non vérifié). Montré avec son hypothèse sur les cartes, les fiches et les duels. */
export function apresAideIdf(v: { categories: string[]; prix: number; vitesseKmh: number }): { prix: number; aide: number; type: TypeVelo } | null {
  const c = v.categories[0];
  if (v.vitesseKmh > 25 || !['ville', 'trekking', 'pliant', 'cargo'].includes(c)) return null;
  const type: TypeVelo = c === 'cargo' || c === 'pliant' ? c : 'vae', m = montantAide(aide('idfm'), type, v.prix)!;
  return { prix: v.prix - m, aide: m, type };
}
