import { VELOS, veloN, autonomie, prixParWh } from '../engine';
import { T, eur, num, km, vers, type L } from './_kit';
import type { MiniSpec, MiniOut } from '../mini-types';
/** Comparatif : deux fiches face à face, écart par écart (prix, batterie, autonomie estimée, poids, couple). */
const opts = () => VELOS.map((v) => ({ value: String(v.n), label: `${v.marque} ${v.modele}` }));
export default (l: L): MiniSpec => ({
  title: T(l, 'Deux vélos face à face', 'Two bikes head to head'),
  cta: '',
  exemple: () => T(l, 'Exemple : choisissez deux vélos pour voir leurs écarts', 'Example: choose two bikes to see how they differ'),
  ensuite: { texte: T(l, 'Ouvrez la fiche du vélo retenu pour voir son autonomie selon votre trajet.', 'Open the chosen bike’s sheet to see its range for your commute.'), lien: vers(l, 'batterie-velo-electrique', 'Ce que valent les Wh', 'What the Wh figure is worth') },
  memeEnsuite: 'Quel que soit le gagnant, on vérifie ensuite l’autonomie sur son propre trajet.',
  lignesLibres: 'Écarts entre deux vélos (prix, batterie, poids) : la première ligne est l’écart de prix, pas une somme à payer.',
  inputs: [
    { id: 'a', label: T(l, 'Premier vélo', 'First bike'), def: 0, choisir: T(l, 'Choisir un vélo', 'Choose a bike'), options: opts() },
    { id: 'b', label: T(l, 'Second vélo', 'Second bike'), def: 0, choisir: T(l, 'Choisir un vélo', 'Choose a bike'), options: opts() },
  ],
  run: (v): MiniOut => {
    const a = veloN(v.a), b = veloN(v.b);
    if (!a || !b) return { head: [T(l, 'Écart de prix', 'Price difference'), T(l, 'deux vélos à choisir', 'choose two bikes')], rows: [], vide: true };
    const nom = (x: typeof a) => `${x.marque} ${x.modele}`;
    const d = b.prix - a.prix;
    const ligne = (lib: string, fa: string, fb: string): [string, string] => [lib, `${fa} / ${fb}`];
    return {
      head: [a.id === b.id ? T(l, 'Même vélo choisi deux fois', 'Same bike chosen twice') : d === 0 ? T(l, 'Même prix', 'Same price') : T(l, `${nom(d > 0 ? b : a)} coûte de plus`, `${nom(d > 0 ? b : a)} costs more by`), eur(Math.abs(d), l)],
      rows: [
        ligne(T(l, 'Batterie', 'Battery'), `${num(a.wh, l)} Wh`, `${num(b.wh, l)} Wh`),
        ligne(T(l, 'Autonomie estimée, mixte', 'Estimated range, mixed'), km(autonomie(a.wh, 2), l), km(autonomie(b.wh, 2), l)),
        ligne(T(l, 'Poids', 'Weight'), a.poidsKg ? `${num(a.poidsKg, l, a.poidsKg % 1 ? 1 : 0)} kg` : '–', b.poidsKg ? `${num(b.poidsKg, l, b.poidsKg % 1 ? 1 : 0)} kg` : '–'),
      ],
      details: [
        ligne(T(l, 'Prix public', 'List price'), eur(a.prix, l), eur(b.prix, l)),
        ligne(T(l, 'Moteur', 'Motor'), a.moteur.nom, b.moteur.nom),
        ligne(T(l, 'Couple', 'Torque'), a.moteur.coupleNm ? `${a.moteur.coupleNm} Nm` : '–', b.moteur.coupleNm ? `${b.moteur.coupleNm} Nm` : '–'),
        ligne(T(l, 'Prix par Wh de batterie', 'Price per Wh of battery'), eur(prixParWh(a), l, 2), eur(prixParWh(b), l, 2)),
      ],
      note: T(l, `Ordre des valeurs : ${nom(a)} / ${nom(b)}.`, `Order of values: ${nom(a)} / ${nom(b)}.`),
    };
  },
});
