import { bilanTrajet, whKm, R } from '../engine';
import { T, eur, num, EX, vers, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Coût d'un trajet domicile-travail en VAE contre la voiture (barème kilométrique, forfait mobilités durables). */
export default (l: L): MiniSpec => ({
  title: T(l, 'Votre trajet : vélo électrique ou voiture ?', 'Your commute: e-bike or car?'),
  cta: '',
  exemple: () => T(l, 'Exemple : 8 km pour aller au travail, 4 jours par semaine, vélo de 2 500 € à la place d’une voiture essence de 5 CV', 'Example: an 8 km ride to work, 4 days a week, a €2,500 bike instead of a 5 CV petrol car'),
  ensuite: { texte: T(l, 'Regardez si votre ville ou votre région verse une aide : elle réduit le prix du vélo dans ce calcul.', 'Check whether your city or region pays a grant: it lowers the bike price in this calculation.'), lien: vers(l, 'prime-velo-electrique', 'Aides à l’achat par collectivité', 'Purchase grants by local authority') },
  memeEnsuite: 'Que le vélo soit rentable ou non, l’aide locale change le prix net : c’est l’étape suivante dans tous les cas.',
  inputs: [
    { id: 'km', label: T(l, 'Distance jusqu’au travail (aller)', 'Distance to work (one way)'), def: EX.km, max: 60, unit: 'km', decimals: 1, remember: 'cvae-km' },
    { id: 'jours', label: T(l, 'Jours à vélo par semaine', 'Days by bike per week'), def: EX.jours, max: 7, liste: true, options: [1, 2, 3, 4, 5, 6, 7].map((j) => ({ value: String(j), label: String(j) })) },
    { id: 'prix', label: T(l, 'Prix du vélo', 'Bike price'), def: EX.prix, max: 20000, unit: '€', remember: 'cvae-prix' },
    { id: 'cv', label: T(l, 'Voiture remplacée : puissance fiscale', 'Car replaced: tax horsepower'), def: EX.cv, options: [3, 4, 5, 6, 7].map((c) => ({ value: String(c), label: c === 7 ? T(l, '7 CV et plus', '7 CV or more') : `${c} CV` })), help: T(l, 'Chevaux fiscaux, case P.6 de la carte grise ; une citadine fait souvent 4 ou 5 CV.', 'Tax horsepower, box P.6 of the registration certificate; a small car is often 4 or 5 CV.') },
    { id: 'carbu', label: T(l, 'Motorisation de la voiture', 'Car powertrain'), def: EX.carbu, options: [{ value: '1', label: T(l, 'Essence, diesel ou hybride', 'Petrol, diesel or hybrid') }, { value: '2', label: T(l, '100 % électrique', 'Fully electric') }] },
    { id: 'aide', label: T(l, 'Aide à l’achat reçue', 'Purchase grant received'), def: EX.aide, max: 5000, unit: '€', avance: true },
    { id: 'fmd', label: T(l, 'Forfait mobilités durables versé par l’employeur, par an', 'Sustainable mobility allowance paid by your employer, per year'), def: EX.fmd, max: 5000, unit: '€', avance: true, help: T(l, `Facultatif pour l’employeur privé ; plafond de ${num(R.fmd.plafond_annuel, l)} € en 2026.`, `Optional for private employers; capped at €${num(R.fmd.plafond_annuel, l)} in 2026.`) },
    { id: 'semaines', label: T(l, 'Semaines travaillées par an', 'Working weeks per year'), def: EX.semaines, max: 52, avance: true },
    { id: 'ans', label: T(l, 'Durée de vie retenue pour le vélo', 'Bike lifespan assumed'), def: EX.ans, max: 20, unit: T(l, 'ans', 'years'), avance: true },
    { id: 'entretien', label: T(l, 'Entretien du vélo par an (révision, pneus, plaquettes)', 'Bike upkeep per year (service, tyres, brake pads)'), def: EX.entretien, max: 3000, unit: '€', avance: true },
  ],
  run: (v) => {
    const b = bilanTrajet({ km: v.km, jours: v.jours, semaines: v.semaines, prix: v.prix, aide: v.aide, fmd: v.fmd, cv: v.cv, electrique: v.carbu === 2, ans: v.ans, entretien: v.entretien, wh: EX.wh, whKm: whKm(2) });
    if (b.kmAn <= 0) return { head: [T(l, 'Économie par an', 'Saving per year'), T(l, 'distance à indiquer', 'distance needed')], rows: [], vide: true };
    const gagne = b.economie >= 0;
    return {
      head: [gagne ? (b.moisRetour !== null ? T(l, `Économie par an avec le vélo, remboursé en ${b.moisRetour} mois`, `Yearly saving with the bike, paid back in ${b.moisRetour} month${b.moisRetour > 1 ? 's' : ''}`) : T(l, 'Économie par an avec le vélo', 'Yearly saving with the bike')) : T(l, 'Surcoût par an avec le vélo', 'Extra cost per year with the bike'), eur(Math.abs(b.economie), l)],
      rows: [
        [T(l, `Voiture sur ${num(b.kmAn, l)} km par an (barème kilométrique)`, `Car over ${num(b.kmAn, l)} km a year (mileage scale)`), eur(b.voiture, l)],
        [T(l, `Vélo par an : achat réparti sur ${v.ans} ans, entretien, électricité`, `Bike per year: purchase spread over ${v.ans} years, upkeep, electricity`), eur(b.veloAn, l)],
        ...(b.fmd > 0 ? [[T(l, 'Forfait mobilités durables reçu', 'Sustainable mobility allowance received'), eur(b.fmd, l)] as [string, string]] : []),
      ],
      details: [
        [T(l, 'Électricité du vélo par an', 'Bike electricity per year'), eur(b.energie, l, 2)],
        [T(l, 'Prix du vélo moins l’aide, par an', 'Bike price minus grant, per year'), eur(b.achatAn, l)],
        [T(l, 'Vélo remboursé en (prix moins l’aide ÷ ce que la voiture coûte de plus chaque mois)', 'Bike paid back in (price minus grant ÷ what the car costs more each month)'), b.moisRetour === null ? T(l, 'jamais à ce rythme', 'never at this rate') : T(l, `${b.moisRetour} mois`, `${b.moisRetour} month${b.moisRetour > 1 ? 's' : ''}`)],
      ],
      note: T(l, 'Coût de la voiture : la moyenne officielle utilisée par les impôts (barème kilométrique), qui compte carburant, entretien, assurance et usure. Si vous gardez la voiture, une partie de ces frais reste. Parking et péage ne sont pas comptés.', 'The French tax mileage scale covers the car’s depreciation, servicing, insurance and fuel: it is an average cost, not your bill. Parking and tolls are not included.'),
      sources: T(l, `Barème kilométrique 2026 (economie.gouv.fr) ; électricité à ${num(R.electricite.prix_kwh, l, 4)} € le kWh (Tarif Bleu EDF, option Base, 1er août 2026) ; forfait mobilités durables plafonné à ${num(R.fmd.plafond_annuel, l)} € (Service-Public).`, `2026 mileage scale (economie.gouv.fr); electricity at €${num(R.electricite.prix_kwh, l, 4)} per kWh (EDF Tarif Bleu, Base option, 1 August 2026); sustainable mobility allowance capped at €${num(R.fmd.plafond_annuel, l)} (Service-Public).`),
    };
  },
});
