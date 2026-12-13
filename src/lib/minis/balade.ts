import { VELOS, autoVelo, avecWh, coutRecharge, lienVelo, whKm } from '../engine';
import { T, eur, num, EX, vers, type L } from './_kit';
import type { MiniSpec, MiniOut } from '../mini-types';
/** Balades et loisirs (voiture gardée, retraite) : les fiches qui font la sortie sans recharger, les plus légères d'abord. */
const MARGE = 1.25;
const PLIANT_MAX = 20; // petites roues, position compacte : pliant proposé pour les sorties courtes seulement // batterie jamais vidée jusqu'au bout : un quart de réserve pour le vent, les côtes, le froid.
export default (l: L): MiniSpec => ({
  title: T(l, 'Pour vos balades : quel vélo, et combien de sorties par charge ?', 'For your rides: which bike, and how many rides per charge?'),
  cta: '',
  lignesLibres: 'Liste de vélos qui font la sortie : le prix est une ligne parmi d’autres, pas un montant à payer.',
  exemple: (v) => T(l, `Exemple : sorties de ${num(v.sortie, l)} km, ${v.sorties} par semaine, budget de ${eur(v.budget, l)}`, `Example: ${num(v.sortie, l)} km rides, ${v.sorties} a week, ${eur(v.budget, l)} budget`),
  ensuite: { texte: T(l, 'Essayez-en deux en magasin. Montez et descendez plusieurs fois : votre pied doit passer sans lever haut le genou. Puis soulevez le vélo.', 'Try two of them in a shop. Get on and off several times: your foot should pass without lifting your knee high. Then lift the bike.'), lien: vers(l, 'prime-velo-electrique', 'Les aides à l’achat', 'Purchase grants') },
  memeEnsuite: 'Quel que soit le vélo retenu, l’étape suivante est l’essai, puis l’aide locale.',
  inputs: [
    { id: 'sortie', label: T(l, 'Longueur d’une sortie (aller et retour)', 'Length of a ride (there and back)'), def: EX.sortie, max: 200, unit: 'km', decimals: 0 },
    { id: 'sorties', label: T(l, 'Sorties par semaine', 'Rides per week'), def: EX.sorties, max: 7, liste: true, options: [1, 2, 3, 4, 5, 6, 7].map((j) => ({ value: String(j), label: String(j) })) },
    { id: 'budget', label: T(l, 'Budget maximum', 'Maximum budget'), def: EX.budget, max: 20000, unit: '€', remember: 'cvae-budget' },
    { id: 'cadre', label: T(l, 'Cadre bas, facile à enjamber', 'Low step-through frame'), def: 1, options: [{ value: '1', label: T(l, 'Peu importe', 'Doesn’t matter') }, { value: '2', label: T(l, 'Oui', 'Yes') }] },
  ],
  run: (v): MiniOut => {
    const besoin = v.sortie * MARGE;
    const nS = (x: (typeof VELOS)[number]) => Math.max(1, Math.floor((autoVelo(x) ?? 0) / besoin)); // même réserve que le filtre
    const prix = (x: (typeof VELOS)[number]) => (v.cadre === 2 ? x.prixBas ?? x.prix : x.prix);
    const ok = avecWh(VELOS).filter((x) => !x.categories.includes('speed') && !x.categories.includes('cargo') && (v.sortie <= PLIANT_MAX || !x.categories.includes('pliant')) && prix(x) <= v.budget && (v.cadre !== 2 || x.cadreBas) && (autoVelo(x) ?? 0) >= besoin)
      .sort((a, b) => Math.min(2, nS(b)) - Math.min(2, nS(a)) || (a.poidsKg ?? 99) - (b.poidsKg ?? 99) || prix(a) - prix(b));
    const kmAn = v.sortie * v.sorties * 52, elec = (kmAn * whKm(2) / 1000) * (coutRecharge(1000));
    const nom = (x: (typeof VELOS)[number]) => v.cadre === 2 && x.cadreBasNom ? `${x.marque} ${x.cadreBasNom}` : v.cadre === 2 && !x.photoCadreBas ? `${x.marque} ${x.modele} (version cadre bas)` : `${x.marque} ${x.modele}`;
    const rows = ok.slice(0, 15).map((x) => [nom(x), `${x.poidsKg ? `${num(x.poidsKg, l, x.poidsKg % 1 ? 1 : 0)} kg · ` : ''}${eur(prix(x), l)}${x.tarif ? T(l, ' (offre)', ' (offer)') : ''} · ≈ ${num((autoVelo(x) ?? 0), l)} km ${T(l, 'par charge', 'per charge')}, ${T(l, `${nS(x)} sortie${nS(x) > 1 ? 's' : ''} sans recharger`, `${nS(x)} ride${nS(x) > 1 ? 's' : ''} without charging`)}`] as [string, string]);
    const pied = T(l, `Électricité pour ${num(kmAn, l)} km par an : environ ${eur(elec, l)}. Le vrai coût d’un vélo de loisir est son prix et son entretien, pas sa recharge.`, `Electricity for ${num(kmAn, l)} km a year: about ${eur(elec, l)}. The real cost of a leisure bike is its price and upkeep, not charging.`);
    if (!ok.length) return { head: [T(l, 'Vélos qui font la sortie sans recharger', 'Bikes that do the ride without recharging'), T(l, 'aucun', 'none')], reponse: T(l, 'Aucune fiche pour ce choix', 'No sheet for this choice'), ton: 'attention', rows: [[T(l, 'Essayez un budget plus haut ou une sortie plus courte', 'Try a higher budget or a shorter ride'), '—']], pied };
    return {
      head: [T(l, `Pour ${num(v.sortie, l)} km, il faut ${num(Math.ceil(besoin), l)} km d’autonomie (un quart de réserve). Ces vélos les font ; en haut, ceux qui font deux sorties ou plus`, `For ${num(v.sortie, l)} km you need ${num(Math.ceil(besoin), l)} km of range (a quarter in reserve). These bikes have it; at the top, those doing two rides or more`), ok.length === 1 ? T(l, '1 vélo', '1 bike') : ok.length > 15 ? T(l, `${ok.length} vélos, les 15 premiers ici`, `${ok.length} bikes, first 15 here`) : T(l, `${ok.length} vélos`, `${ok.length} bikes`)],
      rows, liens: Object.fromEntries(ok.slice(0, 15).map((x) => [nom(x), lienVelo(x, l)])), pied,
      note: T(l, `Autonomie estimée en assistance moyenne, avec un quart de réserve : une sortie de ${num(v.sortie, l)} km demande ${num(Math.ceil(besoin), l)} km d’autonomie. Les côtes, le vent et le froid la réduisent.${v.sortie > PLIANT_MAX ? ` Les pliants, à petites roues, ne sont proposés que pour les sorties de ${PLIANT_MAX} km au plus.` : ''}`, `Range estimated in medium assistance, with a quarter in reserve: a ${num(v.sortie, l)} km ride needs ${num(Math.ceil(besoin), l)} km of range. Hills, wind and cold reduce it.${v.sortie > PLIANT_MAX ? ` Folding bikes, with small wheels, are only listed for rides of ${PLIANT_MAX} km or less.` : ''}`),
    };
  },
});
