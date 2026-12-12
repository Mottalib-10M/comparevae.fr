import { VELOS, veloN, autonomie, whKm } from '../engine';
import { T, eur, num, km, EX, vers, type L } from './_kit';
import { coutRecharge } from '../engine';
import type { MiniSpec, MiniOut } from '../mini-types';
/** Fiche d'un vélo : autonomie estimée selon le mode, recharges nécessaires pour votre trajet quotidien. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Autonomie de ce vélo pour votre trajet', 'This bike’s range for your ride'),
  cta: '',
  lignesLibres: 'Autonomie et nombre de jours entre deux recharges : une distance et une durée, le coût d’une recharge vient après.',
  exemple: (v) => T(l, `Exemple : assistance mixte, ${num(v.km * 2, l)} km par jour (${num(v.km, l)} km aller et retour)`, `Example: mixed assistance, ${num(v.km * 2, l)} km a day (${num(v.km, l)} km each way)`),
  ensuite: { texte: T(l, 'Comparez ce vélo à un autre, écart par écart.', 'Compare this bike with another, point by point.'), lien: vers(l, 'comparatif-velo-electrique', 'Comparer deux vélos', 'Compare two bikes') },
  memeEnsuite: 'Quelle que soit l’autonomie, la suite logique est la comparaison avec un autre modèle.',
  inputs: [
    { id: 'velo', label: T(l, 'Vélo', 'Bike'), def: 0, choisir: T(l, 'Choisir un vélo', 'Choose a bike'), options: VELOS.map((v) => ({ value: String(v.n), label: `${v.marque} ${v.modele}` })) },
    { id: 'mode', label: T(l, 'Niveau d’assistance', 'Assistance level'), def: EX.mode, options: [{ value: '1', label: T(l, 'Faible (éco)', 'Low (eco)') }, { value: '2', label: T(l, 'Mixte', 'Mixed') }, { value: '3', label: T(l, 'Fort (turbo)', 'High (turbo)') }] },
    { id: 'km', label: T(l, 'Trajet aller, par jour', 'One-way ride, per day'), def: EX.km, max: 100, unit: 'km', decimals: 1, remember: 'cvae-km' },
    { id: 'sante', label: T(l, 'État de la batterie', 'Battery health'), def: EX.sante, max: 100, unit: '%', avance: true },
  ],
  run: (v): MiniOut => {
    const x = veloN(v.velo);
    if (!x) return { head: [T(l, 'Autonomie estimée', 'Estimated range'), T(l, 'vélo à choisir', 'choose a bike')], rows: [], vide: true };
    const a = autonomie(x.wh, v.mode, v.sante), jour = Math.max(0, v.km) * 2;
    const jours = jour > 0 ? Math.floor(a / jour) : 0;
    return {
      head: [T(l, `${x.marque} ${x.modele} : autonomie estimée`, `${x.marque} ${x.modele}: estimated range`), km(a, l)],
      rows: [
        [T(l, 'Jours de trajet entre deux recharges', 'Commuting days between charges'), jour <= 0 ? T(l, 'trajet à indiquer', 'enter a ride') : jours < 1 ? T(l, 'moins d’un : recharge en route', 'under one: charge on the way') : String(jours)],
        [T(l, 'Électricité d’une recharge complète', 'Electricity for a full charge'), eur(coutRecharge(x.wh), l, 2)],
      ],
      details: [[T(l, 'Autonomie annoncée par la marque', 'Range quoted by the brand'), x.autonomie ? (x.autonomie[0] === x.autonomie[1] ? `${T(l, 'jusqu’à', 'up to')} ${km(x.autonomie[1], l)}` : `${km(x.autonomie[0], l)} ${T(l, 'à', 'to')} ${km(x.autonomie[1], l)}`) : T(l, 'non publiée', 'not published')], [T(l, 'Consommation retenue', 'Consumption used'), `${num(whKm(v.mode), l, 1)} Wh/km`], [T(l, 'Batterie', 'Battery'), `${num(x.wh, l)} Wh`]],
      note: T(l, 'Estimation avec la même règle pour tous les vélos du site ; le froid, les côtes et le poids transporté la réduisent.', 'Estimated with the same rule for every bike on the site; cold, hills and load reduce it.'),
    };
  },
});
