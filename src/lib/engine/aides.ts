/** Aides locales à l'achat (aides.json, chaque ligne lue sur la page officielle de la collectivité). Fonctions pures. */
import DATA from '../../data/aides.json';

export type TypeVelo = 'vae' | 'cargo' | 'pliant' | 'occasion' | 'adapte';
/** `paliers` : plafond qui dépend du prix ([prix TTC au plus, plafond], dans l'ordre), sinon `plafond`. */
export interface Regle { pct: number; plafond: number; base: 'HT' | 'TTC' | 'forfait'; paliers?: Array<[number, number]>;
  /** Plafond de la tranche de revenus la moins aidée (encore éligible) : le montant va alors de lui à `plafond`. */
  plancherTranche?: number }
export interface Aide {
  id: string; n: number; nom: { fr: string; en: string }; zone: { fr: string; en: string };
  source: string; statut: 'en_vigueur' | 'suspendue' | 'terminee';
  regles: Partial<Record<TypeVelo, Regle>>;
  /** Condition de revenu en clair ; null si aucune. */
  revenu: { fr: string; en: string } | null;
  conditions: { fr: string; en: string };
}
export const AIDES = (DATA.aides as unknown as Aide[]).slice().sort((a, b) => a.n - b.n);
export const aideN = (n: number) => AIDES.find((a) => a.n === n);
export const aide = (id: string) => { const a = AIDES.find((x) => x.id === id); if (!a) throw new Error(`Aide inconnue : ${id}`); return a; };
/** Autres territoires : fiche du service public « Mes aides » (France Travail), montrée telle quelle avec sa date, sans calcul. */
export interface AideFiche { n: number; ville: string; nom: string; max: number; montant: { fr: string; en: string }; maj: string; condition: { fr: string; en: string }; url: string }
export const AIDES_FICHES = DATA.autres as AideFiche[];
/** Grandes villes cherchées sans trouver de montant publié pour 2026 : réponse datée plutôt qu'une absence. */
export interface VilleCherchee { n: number; ville: string; agglo: string; fait: { fr: string; en: string } | null; url: string | null }
export const VILLES_CHERCHEES = DATA.cherchees as VilleCherchee[];
/** Recherche par commune du même service public, pour une ville absente des deux listes. */
export const MES_AIDES = 'https://mes-aides.francetravail.fr/transport/acheter-ou-louer-un-vehicule';
export const TVA = DATA.tva as number;
/** Montant d'une aide pour un vélo payé `prixTTC` : pourcentage de la base (HT ou TTC) dans la limite du plafond. */
export function montantAide(a: Aide, type: TypeVelo, prixTTC: number): number | null {
  const r = a.regles[type];
  if (!r || a.statut !== 'en_vigueur') return null;
  const plafond = r.paliers?.find(([max]) => prixTTC <= max)?.[1] ?? r.plafond;
  if (r.base === 'forfait') return Math.min(plafond, Math.max(0, prixTTC));
  const base = r.base === 'HT' ? prixTTC / (1 + TVA) : prixTTC;
  return Math.min(plafond, Math.max(0, base) * r.pct / 100);
}
/** Montant pour la tranche de revenus la moins aidée encore éligible (null si l'aide n'a pas de tranches). */
export function montantAideBas(a: Aide, type: TypeVelo, prixTTC: number): number | null {
  const r = a.regles[type];
  if (!r || r.plancherTranche === undefined || a.statut !== 'en_vigueur') return null;
  if (r.base === 'forfait') return Math.min(r.plancherTranche, Math.max(0, prixTTC));
  const base = r.base === 'HT' ? prixTTC / (1 + TVA) : prixTTC;
  return Math.min(r.plancherTranche, Math.max(0, base) * r.pct / 100);
}
