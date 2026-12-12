import { autonomie, whKm, coutRecharge, consoReference } from '../engine';
import { T, eur, num, km, EX, vers, type L } from './_kit';
import type { MiniSpec, MiniOut } from '../mini-types';
/** Batterie : autonomie estimée d'une capacité donnée, avec la même règle que les fiches, et coût d'une recharge. */
const MODES = (l: L) => [{ value: '1', label: T(l, 'Assistance faible (éco)', 'Low assistance (eco)') }, { value: '2', label: T(l, 'Mixte', 'Mixed') }, { value: '3', label: T(l, 'Assistance forte (turbo)', 'High assistance (turbo)') }];
export default (l: L): MiniSpec => ({
  title: T(l, 'Autonomie de votre batterie', 'Your battery’s range'),
  cta: '',
  exemple: (v) => T(l, `Exemple : batterie de ${num(v.wh, l)} Wh, assistance mixte, batterie ${v.sante < 100 ? `à ${v.sante} % de sa capacité` : 'neuve'}`, `Example: ${num(v.wh, l)} Wh battery, mixed assistance, ${v.sante < 100 ? `battery at ${v.sante}% of its capacity` : 'new battery'}`),
  ensuite: { texte: T(l, 'Comparez avec l’autonomie que la marque annonce pour son vélo, sur sa fiche.', 'Compare with the range the brand quotes for its bike, on its sheet.'), lien: vers(l, 'comparatif-velo-electrique', 'Comparer deux vélos', 'Compare two bikes') },
  memeEnsuite: 'L’estimation sert à comparer des vélos entre eux : l’étape suivante est toujours la comparaison.',
  inputs: [
    { id: 'wh', label: T(l, 'Capacité de la batterie', 'Battery capacity'), def: EX.wh, max: 3000, unit: 'Wh', help: T(l, 'Si la fiche donne des volts et des ampères-heures : volts × Ah = Wh (36 V × 14 Ah = 504 Wh).', 'If the sheet gives volts and amp-hours: volts × Ah = Wh (36 V × 14 Ah = 504 Wh).'), remember: 'cvae-wh' },
    { id: 'mode', label: T(l, 'Niveau d’assistance utilisé', 'Assistance level used'), def: EX.mode, options: MODES(l) },
    { id: 'sante', label: T(l, 'État de la batterie (capacité restante)', 'Battery health (capacity left)'), def: EX.sante, max: 100, unit: '%', avance: true, help: T(l, 'Un diagnostic chez un vélociste donne ce pourcentage ; 100 % pour une batterie neuve.', 'A bike shop diagnostic gives this percentage; 100% for a new battery.') },
  ],
  run: (v): MiniOut => {
    if (v.wh <= 0) return { head: [T(l, 'Autonomie estimée', 'Estimated range'), T(l, 'capacité à indiquer', 'capacity needed')], rows: [], vide: true };
    const c = consoReference();
    return {
      head: [T(l, 'Autonomie estimée', 'Estimated range'), km(autonomie(v.wh, v.mode, v.sante), l)],
      rows: [
        [T(l, 'Du mode éco au mode turbo', 'From eco to turbo mode'), `${km(autonomie(v.wh, 3, v.sante), l)} ${T(l, 'à', 'to')} ${km(autonomie(v.wh, 1, v.sante), l)}`],
        [T(l, 'Électricité d’une recharge complète', 'Electricity for a full charge'), eur(coutRecharge(v.wh), l, 2)],
      ],
      details: [[T(l, 'Consommation retenue', 'Consumption used'), `${num(whKm(v.mode), l, 1)} Wh/km`], [T(l, 'Base de la règle', 'Basis of the rule'), T(l, `médiane des autonomies annoncées par les marques pour les ${c.n} vélos de nos fiches`, `median of the ranges quoted by the brands of our ${c.n} sheets`)]],
      note: T(l, 'Le relief, le vent, le froid, votre poids et la pression des pneus font varier l’autonomie réelle : l’estimation sert à comparer des batteries entre elles.', 'Hills, wind, cold, your weight and tyre pressure change the real range: the estimate is for comparing batteries with one another.'),
    };
  },
});
