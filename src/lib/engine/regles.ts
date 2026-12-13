/** Règles et coûts (fonctions pures) : statut légal, coût d'un trajet contre la voiture, recharge. Chiffres : regles-2026.json. */
import R from '../../data/regles-2026.json';
export { R };

export type Statut = 'vae' | 'sans_pedalage' | 'l1ea' | 'l1eb' | 'non_route';
/**
 * Catégorie d'un vélo électrique d'après Service-Public (F32294) : assistance seulement en pédalant, coupée à 25 km/h,
 * moteur de 250 W au plus = cycle (VAE) ; 251 à 1 000 W assisté jusqu'à 25 km/h = cyclomoteur L1e-A ; assistance
 * jusqu'à 45 km/h = cyclomoteur L1e-B (speedbike). Un moteur qui pousse sans pédaler n'est pas une assistance au
 * pédalage : l'engin sort des cycles ; à 25 km/h au plus, ce peut être un engin de déplacement personnel motorisé
 * (cyclomobile léger, Service-Public F308) ou un cyclomoteur, selon son homologation. Au-delà de 45 km/h : hors de ces cas.
 */
export function statut(puissanceW: number, coupureKmh: number, sansPedaler: boolean): Statut {
  const V = R.vae;
  if (coupureKmh > V.speedbike_vitesse_kmh) return 'non_route';
  if (coupureKmh > V.vitesse_coupure_kmh) return 'l1eb';
  if (sansPedaler) return 'sans_pedalage';
  if (puissanceW <= V.puissance_max_w) return 'vae';
  if (puissanceW <= V.l1ea_puissance_max_w) return 'l1ea';
  return 'non_route';
}

/** Coût d'usage d'une voiture selon le barème kilométrique fiscal (frais réels), pour une distance annuelle. */
export function coutVoiture(kmAn: number, cv: number, electrique: boolean): number {
  const t = (electrique ? R.bareme_km.electrique : R.bareme_km.thermique) as Record<string, number[]>;
  const k = String(Math.min(7, Math.max(3, Math.round(cv))));
  const [a, b, c, d] = t[k];
  if (kmAn <= 5000) return kmAn * a;
  if (kmAn <= 20000) return kmAn * b + c;
  return kmAn * d;
}

/** Électricité d'une recharge complète et coût au kilomètre, au prix du kWh de référence. */
export const coutRecharge = (wh: number) => (wh / 1000) * R.electricite.prix_kwh;

export interface Trajet { km: number; jours: number; semaines: number; prix: number; aide: number; fmd: number; cv: number; electrique: boolean; ans: number; entretien: number; wh: number; whKm: number;
  /** Voiture gardée : seule l'énergie de ces trajets est économisée (litres ou kWh pour 100 km × prix de l'unité). */
  garde?: { conso100: number; prixUnite: number } }
export interface BilanTrajet { kmAn: number; voiture: number; veloAn: number; achatAn: number; energie: number; fmd: number; economie: number; gainAn: number; net: number; moisRetour: number | null }
/**
 * Bilan annuel d'un trajet domicile-travail fait en VAE à la place de la voiture. Voiture : barème kilométrique sur
 * les km du trajet. Vélo : prix moins l'aide, réparti sur `ans`, plus l'entretien que vous indiquez et l'électricité.
 * Le forfait mobilités durables (si l'employeur le verse) est plafonné au montant légal de l'année.
 */
export function bilanTrajet(t: Trajet): BilanTrajet {
  const kmAn = Math.max(0, t.km) * 2 * Math.max(0, t.jours) * Math.max(0, t.semaines);
  const voiture = t.garde ? kmAn / 100 * Math.max(0, t.garde.conso100) * Math.max(0, t.garde.prixUnite) : coutVoiture(kmAn, t.cv, t.electrique);
  const net = Math.max(0, t.prix - Math.max(0, t.aide));
  const ans = Math.max(1, t.ans);
  const achatAn = net / ans;
  const energie = (kmAn * t.whKm / 1000) * R.electricite.prix_kwh;
  const fmd = Math.min(Math.max(0, t.fmd), R.fmd.plafond_annuel);
  const veloAn = achatAn + Math.max(0, t.entretien) + energie;
  const economie = voiture + fmd - veloAn;
  // Mois pour que l'économie d'usage (voiture + forfait − entretien − électricité) rembourse le prix net du vélo.
  const gainAn = voiture + fmd - Math.max(0, t.entretien) - energie;
  const moisRetour = gainAn > 0 ? Math.ceil(net / (gainAn / 12)) : null;
  return { kmAn, voiture, veloAn, achatAn, energie, fmd, economie, gainAn, net, moisRetour };
}

/** Cotes pliées (« 86 × 69,5 × 46 cm ») comparées, triées, à la limite SNCF du vélo plié porté en bagage. */
export const passeTrain = (txt: string) => { const c = (txt.match(/[\d,]+/g) ?? []).map((n) => parseFloat(n.replace(',', '.'))).sort((a, b) => a - b); const lim = [...R.train_plie.dims_cm].sort((a, b) => a - b); return c.length === 3 && c.every((n, i) => n <= lim[i]); };

export interface Financement { prix: number; aide: number; garde: number; loyer: number; frais: number; taeg: number; mois: number; entretien: number; fmd: number; revente: number }
export interface BilanFinancement { comptant: number; credit: number; location: number; mensualite: number; interets: number; fmd: number; moisBascule: number | null; plafondTaux: number; tauxIllegal: boolean }
/**
 * Coût total d'un vélo gardé `garde` années : payé comptant, payé à crédit (mensualités constantes, taux mensuel
 * équivalent au TAEG), ou loué (loyer tout compris, aucune revente). Aide et revente ne comptent qu'à l'achat ; le forfait
 * mobilités durables est déduit des trois, dans la limite légale. `moisBascule` : premier mois où le loyer cumulé dépasse
 * l'achat comptant et son entretien.
 */
export function financer(f: Financement): BilanFinancement {
  const p = (x: number) => Math.max(0, x), prix = p(f.prix), n = Math.max(1, Math.round(f.mois)), duree = Math.max(1, f.garde);
  const i = Math.pow(1 + p(f.taeg) / 100, 1 / 12) - 1;
  const mensualite = i > 0 ? prix * i / (1 - Math.pow(1 + i, -n)) : prix / n;
  const interets = mensualite * n - prix;
  const fmd = Math.min(p(f.fmd), R.fmd.plafond_annuel) * duree;
  const achat = p(prix - p(f.aide) - p(f.revente)), entretien = p(f.entretien);
  const comptant = p(achat + entretien * duree - fmd), location = p(p(f.loyer) * 12 * duree + p(f.frais) - fmd);
  const parMois = p(f.loyer) - entretien / 12;
  const moisBascule = parMois > 0 ? Math.max(1, Math.floor((achat - p(f.frais)) / parMois) + 1) : null;
  const plafondTaux = R.financement.usure.find(([max]) => prix <= max)?.[1] ?? R.financement.usure[2][1];
  return { comptant, credit: p(achat + interets + entretien * duree - fmd), location, mensualite, interets, fmd, moisBascule, plafondTaux, tauxIllegal: f.taeg > plafondTaux };
}
