import { R } from '../engine';
import { T, eur, num, vers, type L } from './_kit';
import type { MiniSpec, MiniOut } from '../mini-types';
/** « Faut-il assurer son vélo électrique ? » : obligation selon la catégorie, et ce que couvre l'assurance habitation. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Assurance obligatoire pour votre vélo ?', 'Is insurance compulsory for your bike?'),
  cta: '',
  lignesLibres: 'Obligation ou non, et sanction : pas de prime chiffrée, les tarifs des assureurs ne sont pas publics.',
  exemple: () => T(l, 'Exemple : VAE limité à 25 km/h, vélo de 2 500 € garé la nuit dans la rue', 'Example: e-bike limited to 25 km/h, €2,500 bike parked in the street at night'),
  ensuite: { texte: T(l, 'Demandez par écrit à votre assureur habitation si la responsabilité civile couvre le vélo et si le vol hors du logement est couvert.', 'Ask your home insurer in writing whether your liability cover includes the bike and whether theft away from home is covered.') },
  memeEnsuite: 'Dans tous les cas, la question à poser à l’assureur habitation est la même : responsabilité civile et vol hors du logement.',
  inputs: [
    { id: 'cat', label: T(l, 'Votre vélo', 'Your bike'), def: 1, decisif: true, options: [{ value: '1', label: T(l, 'VAE, assistance coupée à 25 km/h', 'E-bike, assistance stops at 25 km/h') }, { value: '2', label: T(l, 'Speedbike, jusqu’à 45 km/h', 'Speed pedelec, up to 45 km/h') }, { value: '3', label: T(l, 'Vélo débridé', 'Unrestricted bike') }] },
    { id: 'prix', label: T(l, 'Prix du vélo', 'Bike price'), def: 2500, max: 20000, unit: '€', remember: 'cvae-prix' },
    { id: 'rue', label: T(l, 'Garé la nuit dehors ?', 'Parked outside at night?'), def: 1, options: [{ value: '1', label: T(l, 'Oui', 'Yes') }, { value: '2', label: T(l, 'Non, à l’abri', 'No, kept indoors') }] },
  ],
  run: (v): MiniOut => {
    const S = R.speedbike;
    const src = T(l, 'Service-Public F2697 (vérifié le 13 novembre 2025) ; Ville de Paris, speedbike (10 août 2026).', 'Service-Public F2697 (checked 13 November 2025); City of Paris, speed pedelecs (10 August 2026).');
    const vol: [string, string] = [T(l, 'Valeur exposée au vol', 'Value exposed to theft'), v.rue === 1 ? T(l, `${eur(v.prix, l)}, garé dehors la nuit`, `${eur(v.prix, l)}, parked outside at night`) : T(l, `${eur(v.prix, l)}, à l’abri la nuit`, `${eur(v.prix, l)}, indoors at night`)];
    if (v.cat === 1) return { head: [T(l, 'Responsabilité civile', 'Third-party liability'), T(l, 'non obligatoire', 'not compulsory')], reponse: T(l, 'Non, pas obligatoire', 'No, not compulsory'), ton: 'favorable', verdict: true,
      rows: [[T(l, 'Ce que dit Service-Public', 'What Service-Public says'), T(l, 'le VAE n’est pas soumis à l’obligation d’assurance', 'an e-bike is not subject to compulsory insurance')], vol],
      note: T(l, 'Service-Public recommande quand même une responsabilité civile, souvent comprise dans l’assurance habitation. Le vol et la casse ne sont couverts que par une garantie choisie en plus.', 'Service-Public still recommends liability cover, often included in home insurance. Theft and damage are only covered by an extra policy you choose.'), sources: src };
    return { head: [T(l, 'Responsabilité civile', 'Third-party liability'), T(l, 'obligatoire', 'compulsory')], reponse: v.cat === 2 ? T(l, 'Oui, obligatoire (cyclomoteur)', 'Yes, compulsory (moped)') : T(l, 'Oui, et il ne doit pas rouler', 'Yes, and it may not be ridden'), ton: v.cat === 2 ? 'attention' : 'defavorable', verdict: true,
      rows: [[T(l, 'Sans assurance', 'Without insurance'), T(l, `jusqu’à ${eur(S.amende_sans_assurance_max, l)} d’amende`, `fine up to ${eur(S.amende_sans_assurance_max, l)}`)], v.cat === 3 ? [T(l, 'Vélo débridé', 'Unrestricted bike'), T(l, 'interdit sur la voie publique, même assuré', 'banned on public roads, even if insured')] : [T(l, 'Immatriculation', 'Registration'), T(l, `obligatoire (${num(S.amende_sans_immatriculation, l)} € d’amende sans)`, `compulsory (€${num(S.amende_sans_immatriculation, l)} fine without)`)], vol],
      ensuite: { texte: T(l, 'Vérifiez d’abord la catégorie exacte de l’engin : elle décide de tout le reste.', 'First check the machine’s exact category: it decides everything else.'), lien: vers(l, 'speed-bike', 'VAE, speedbike ou cyclomoteur ?', 'E-bike, speed pedelec or moped?') }, sources: src };
  },
});
