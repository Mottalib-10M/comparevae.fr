import { VELOS, MARQUES, autonomie, R, type Categorie } from '../engine';
import { T, eur, num, EX, vers, type L } from './_kit';
import type { MiniSpec, MiniOut } from '../mini-types';
/** « Quel vélo pour moi ? » : les fiches qui répondent au type, au budget, au cadre et à la marque, du moins cher au plus cher. */
export const TYPES: Array<[Categorie, string, string]> = [['ville', 'Ville et trajets', 'City and commuting'], ['trekking', 'Polyvalent, chemins faciles', 'All-rounder, easy trails'], ['vtt', 'VTT électrique', 'Electric mountain bike'], ['cargo', 'Cargo, enfants, charges', 'Cargo, children, loads'], ['pliant', 'Pliant', 'Folding'], ['fatbike', 'Fatbike', 'Fat bike'], ['speed', 'Speed bike (45 km/h)', 'Speed pedelec (45 km/h)']];
const IDS_MARQUES = Object.keys(MARQUES).sort();
/** Cotes pliées « 86 × 69,5 × 46 cm » comparées, triées, à la limite SNCF du vélo plié porté en bagage. */
export const passe = (txt: string) => { const c = (txt.match(/[\d,]+/g) ?? []).map((n) => parseFloat(n.replace(',', '.'))).sort((a, b) => a - b); const lim = [...R.train_plie.dims_cm].sort((a, b) => a - b); return c.length === 3 && c.every((n, i) => n <= lim[i]); };
export default (l: L): MiniSpec => ({
  title: T(l, 'Quel vélo électrique pour vous ?', 'Which e-bike for you?'),
  cta: '',
  lignesLibres: 'Liste de vélos qui répondent aux critères : le prix est une ligne parmi d’autres, pas un montant à payer.',
  exemple: (v) => { const t = v.type > 0 ? TYPES[v.type - 1] : null; return T(l, `Exemple : ${t ? t[1].toLowerCase() : 'tous les types'}, budget de ${eur(v.budget, l)}`, `Example: ${t ? t[2].toLowerCase() : 'all types'}, ${eur(v.budget, l)} budget`); },
  ensuite: { texte: T(l, 'Ouvrez la fiche d’un vélo, essayez-le chez un vélociste ou en location (en Île-de-France : Véligo Location), puis regardez l’aide de votre ville avant d’acheter.', 'Open a bike’s sheet, try it at a bike shop or by renting (in Île-de-France: Véligo Location), then check your city’s grant before buying.'), lien: vers(l, 'prime-velo-electrique', 'Les aides à l’achat', 'Purchase grants') },
  memeEnsuite: 'Quel que soit le vélo retenu, l’étape suivante est sa fiche, puis l’aide locale.',
  inputs: [
    { id: 'type', label: T(l, 'Type de vélo', 'Type of bike'), def: 0, options: [{ value: '0', label: T(l, 'Tous les types', 'All types') }, ...TYPES.map((t, i) => ({ value: String(i + 1), label: T(l, t[1], t[2]) }))] },
    { id: 'budget', label: T(l, 'Budget maximum', 'Maximum budget'), def: EX.budget, max: 20000, unit: '€', remember: 'cvae-budget' },
    { id: 'cadre', label: T(l, 'Cadre bas, facile à enjamber', 'Low step-through frame'), def: 1, avance: true, options: [{ value: '1', label: T(l, 'Peu importe', 'Doesn’t matter') }, { value: '2', label: T(l, 'Oui, indispensable', 'Yes, essential') }] },
    { id: 'marque', label: T(l, 'Marque', 'Brand'), def: 0, avance: true, options: [{ value: '0', label: T(l, 'Toutes les marques', 'All brands') }, ...IDS_MARQUES.map((m, i) => ({ value: String(i + 1), label: MARQUES[m].nom }))] },
  ],
  run: (v): MiniOut => {
    const cat = v.type > 0 ? TYPES[v.type - 1]?.[0] : null, marque = v.marque > 0 ? IDS_MARQUES[v.marque - 1] : null;
    const dansType = VELOS.filter((x) => (!cat || x.categories.includes(cat)) && (!marque || x.marqueId === marque) && (v.cadre !== 2 || x.cadreBas));
    const ok = dansType.filter((x) => x.prix <= v.budget).sort((a, b) => a.prix - b.prix);
    const lien = (x: (typeof VELOS)[number]) => (x.chemin ? x.chemin[l] : undefined);
    if (!ok.length) {
      const moinsCher = dansType.slice().sort((a, b) => a.prix - b.prix)[0];
      return { head: [T(l, 'Vélos dans votre budget', 'Bikes within your budget'), T(l, 'aucun', 'none')], reponse: T(l, 'Aucune fiche à ce prix', 'No sheet at this price'), ton: 'attention',
        rows: moinsCher ? [[T(l, `Le moins cher de ce choix : ${moinsCher.marque} ${moinsCher.modele}`, `Cheapest in this selection: ${moinsCher.marque} ${moinsCher.modele}`), eur(moinsCher.prix, l)]] : [[T(l, 'Ce choix', 'This selection'), T(l, 'aucun vélo dans nos fiches', 'no bike on our sheets')]],
        liens: moinsCher && lien(moinsCher) ? { [T(l, `Le moins cher de ce choix : ${moinsCher.marque} ${moinsCher.modele}`, `Cheapest in this selection: ${moinsCher.marque} ${moinsCher.modele}`)]: lien(moinsCher)! } : undefined,
        ensuite: { texte: T(l, 'Une aide locale peut réduire le prix : regardez ce que verse votre ville ou votre région.', 'A local grant can lower the price: check what your city or region pays.'), lien: vers(l, 'prime-velo-electrique', 'Les aides à l’achat', 'Purchase grants') } };
    }
    const rows = ok.slice(0, 8).map((x) => [`${x.marque} ${x.modele}`, `${eur(x.prix, l)} · ≈ ${num(autonomie(x.wh, 2), l)} km ${T(l, 'par charge', 'per charge')}${x.poidsKg ? ` · ${num(x.poidsKg, l, x.poidsKg % 1 ? 1 : 0)} kg` : ''}${cat === 'pliant' ? ` · ${T(l, 'plié', 'folded')} ${x.plie ? `${x.plie[l]}, ${passe(x.plie.fr) ? T(l, 'passe en bagage SNCF', 'fits SNCF luggage rule') : T(l, 'trop grand pour le bagage SNCF', 'too big for SNCF luggage rule')}` : T(l, 'dimensions non publiées par la marque', 'size not published by the brand')}` : ''}`] as [string, string]);
    const liens = Object.fromEntries(ok.slice(0, 8).filter(lien).map((x) => [`${x.marque} ${x.modele}`, lien(x)!]));
    return {
      head: [T(l, 'Vélos dans votre budget', 'Bikes within your budget'), ok.length === 1 ? T(l, '1 vélo', '1 bike') : T(l, `${ok.length} vélos`, `${ok.length} bikes`)],
      rows, liens,
      ...(cat || marque ? { alert: dansType.length === ok.length ? T(l, `Nous avons ${dansType.length} fiche${dansType.length > 1 ? 's' : ''} de ce choix : toutes tiennent dans votre budget.`, `We have ${dansType.length} sheet${dansType.length > 1 ? 's' : ''} for this choice: all fit your budget.`) : T(l, `Nous avons ${dansType.length} fiches de ce choix : ${ok.length} tiennent dans votre budget.`, `We have ${dansType.length} sheets for this choice: ${ok.length} fit your budget.`) } : {}),
      note: cat === 'pliant' ? T(l, `Dans le train, d’après SNCF Connect : plié dans ${R.train_plie.dims_cm.join(' × ')} cm au plus, un vélo voyage comme un bagage, gratuit et sans réservation en TGV INOUI et Intercités ; ${R.train_plie.ouigo_eur} € le trajet en OUIGO ; en TER, accepté plié, règles propres à chaque région.`, `On trains, according to SNCF Connect: folded within ${R.train_plie.dims_cm.join(' × ')} cm, a bike travels as luggage, free and without booking on TGV INOUI and Intercités; €${R.train_plie.ouigo_eur} per trip on OUIGO; on TER, folded bikes are accepted, with rules set by each region.`) : ok.length > 8 ? T(l, `Les 8 moins chers sur ${ok.length} ; tous sont dans le tableau de l’accueil.`, `The 8 cheapest of ${ok.length}; all are in the table on the home page.`) : T(l, 'Prix public lu chez chaque marque ; autonomie estimée en mode mixte, même règle pour tous.', 'List price read on each brand’s site; range estimated in mixed mode, same rule for all.'),
    };
  },
});
