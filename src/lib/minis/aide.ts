import { AIDES, aideN, montantAide, montantAideBas, R, P, type TypeVelo } from '../engine';
const PLAFONDS = AIDES.map((a) => a.regles.vae?.plafond).filter((x): x is number => !!x);
import { T, eur, EX, vers, dateL, type L } from './_kit';
import type { MiniSpec, MiniOut } from '../mini-types';
/** Aide locale à l'achat : montant selon la collectivité, le type de vélo et son prix (aides.json). */
const TYPES: Array<[TypeVelo, string, string]> = [['vae', 'Vélo à assistance électrique', 'Electric bike'], ['cargo', 'Vélo cargo électrique', 'Electric cargo bike'], ['pliant', 'Vélo pliant', 'Folding bike'], ['occasion', 'Occasion ou reconditionné', 'Used or refurbished'], ['adapte', 'Vélo adapté (handicap)', 'Adapted bike (disability)']];
/** Ville ou territoire en tête du libellé : le lecteur cherche « Angers », pas « Angers Loire Métropole ». */
const VILLE: Record<string, string> = { idfm: 'Île-de-France', paris: 'Paris', lyon: 'Lyon', bordeaux: 'Bordeaux', toulouse: 'Toulouse', marseille: 'Marseille', nantes: 'Nantes', strasbourg: 'Strasbourg', montpellier: 'Montpellier', rouen: 'Rouen', toulon: 'Toulon', saintetienne: 'Saint-Étienne', angers: 'Angers', occitanie: 'Occitanie' };
const HORS = 99;
export default (l: L): MiniSpec => ({
  title: T(l, 'Votre aide à l’achat', 'Your purchase grant'),
  cta: '',
  exemple: (v) => T(l, `Exemple : vélo à assistance électrique de ${eur(v.prix, l)}`, `Example: ${eur(v.prix, l)} electric bike`),
  ensuite: { texte: T(l, 'Déposez la demande sur le site de la collectivité, facture au nom du demandeur, dans le délai qu’elle fixe.', 'Apply on the local authority’s site, with the invoice in the applicant’s name, within the deadline it sets.') },
  memeEnsuite: 'Toutes les aides se demandent auprès de la collectivité, facture à l’appui : l’étape suivante ne change pas.',
  inputs: [
    { id: 'aide', label: T(l, 'Où habitez-vous ?', 'Where do you live?'), def: 0, choisir: T(l, 'Choisir votre ville ou région', 'Choose your city or region'), options: [...AIDES.map((a) => ({ value: String(a.n), label: `${VILLE[a.id] ?? a.nom[l]} (${a.nom[l]})` })).sort((x, y) => x.label.localeCompare(y.label, 'fr')), { value: String(HORS), label: T(l, 'Ma ville n’est pas dans la liste', 'My town is not on the list') }], remember: 'cvae-aide' },
    { id: 'type', label: T(l, 'Type de vélo', 'Type of bike'), def: 1, showIf: (v) => v.aide !== HORS, options: TYPES.map((t, i) => ({ value: String(i + 1), label: T(l, t[1], t[2]) })) },
    { id: 'prix', label: T(l, 'Prix payé, TTC', 'Price paid, incl. VAT'), def: EX.prix, max: 20000, unit: '€', remember: 'cvae-prix', showIf: (v) => v.aide !== HORS },
    { id: 'tranche', label: T(l, 'Votre revenu fiscal par part (sur votre avis d’impôt)', 'Your reference tax income per share (on your tax notice)'), def: 1, options: [{ value: '1', label: T(l, 'Je ne sais pas', 'I don’t know') }, { value: '2', label: T(l, 'Tranche la plus aidée', 'Most-helped band') }, { value: '3', label: T(l, 'Tranche la moins aidée', 'Least-helped band') }, { value: '4', label: T(l, 'Au-dessus du plafond', 'Above the ceiling') }], showIf: (v) => !!aideN(v.aide)?.revenu, help: T(l, 'Revenu fiscal de référence ÷ nombre de parts (1 part si vous vivez seul) ; les seuils de votre collectivité s’affichent sous le montant.', 'Reference tax income ÷ number of shares (1 share if you live alone); your authority’s thresholds appear under the amount.') },
  ],
  run: (v): MiniOut => {
    if (v.aide === HORS) return {
      head: [T(l, `Ailleurs en France, une aide locale va souvent de ${eur(Math.min(...PLAFONDS), l)} à ${eur(Math.max(...PLAFONDS), l)} au plus (les ${AIDES.length} aides que nous avons lues) ; pour savoir si votre ville en verse une, voici où demander`, `Elsewhere in France, a local grant is often worth ${eur(Math.min(...PLAFONDS), l)} to ${eur(Math.max(...PLAFONDS), l)} at most (the ${AIDES.length} schemes we read); to find out whether your town pays one, here is where to ask`), T(l, `${eur(Math.min(...PLAFONDS), l)} à ${eur(Math.max(...PLAFONDS), l)}`, `${eur(Math.min(...PLAFONDS), l)} to ${eur(Math.max(...PLAFONDS), l)}`)],
      rows: [
        [T(l, '1. Votre mairie', '1. Your town hall'), T(l, 'certaines communes aident même quand la métropole ne le fait pas : demandez à l’accueil ou cherchez « vélo » sur le site de la mairie', 'some towns help even when the wider area does not: ask at reception or search “vélo” on the town hall’s site')],
        [T(l, '2. Le regroupement de communes, puis la région', '2. Your group of towns, then your region'), T(l, 'la mairie vous dit de quel regroupement vous dépendez ; cherchez ensuite « vélo » sur son site et sur celui de la région, pages officielles seulement', 'the town hall tells you which group you belong to; then search “vélo” on its site and the region’s, official pages only')],
        [T(l, '3. Votre employeur', '3. Your employer'), T(l, `forfait mobilités durables, jusqu’à ${eur(R.fmd.plafond_annuel, l)} par an, facultatif dans le privé : demandez aux ressources humaines`, `sustainable mobility allowance, up to ${eur(R.fmd.plafond_annuel, l)} a year, optional in the private sector: ask HR`)],
      ],
      alert: T(l, `L’État ne verse plus rien depuis le ${dateL(R.bonus_etat_fin, l)}.`, `The national government has paid nothing since ${dateL(R.bonus_etat_fin, l)}.`),
      ensuite: { texte: T(l, 'Appelez ou écrivez à votre mairie avant d’acheter : demandez s’il existe une aide au vélo électrique, de la commune ou de l’agglomération, et ses conditions.', 'Call or write to your town hall before buying: ask whether the town or wider area offers an e-bike grant, and on what terms.') },
      note: T(l, 'Achetez seulement après avoir lu le règlement : la plupart des aides exigent une demande après l’achat, dans un délai fixé, avec une facture à votre nom chez un professionnel.', 'Buy only after reading the rules: most grants require an application after purchase, within a set deadline, with an invoice in your name from a professional seller.'),
      sources: `${P.sources.sp_bonus.label[l]} ; ${P.sources.sp_fmd.label[l]}`,
    };
    const a = aideN(v.aide);
    if (!a) return { head: [T(l, 'Aide', 'Grant'), T(l, 'collectivité à choisir', 'choose a local authority')], rows: [], vide: true };
    const t = TYPES[Math.max(0, Math.min(TYPES.length - 1, v.type - 1))][0];
    const m = montantAide(a, t, v.prix), r = a.regles[t], bas = montantAideBas(a, t, v.prix);
    const src = `${P.sources[a.source].label[l]} (${T(l, 'lu le', 'read on')} ${dateL(P.retrieved_at, l)})`;
    if (m === null || !r) return { head: [a.nom[l], T(l, 'pas d’aide pour ce type de vélo', 'no grant for this type of bike')], reponse: T(l, 'Pas d’aide pour ce vélo', 'No grant for this bike'), ton: 'defavorable',
      rows: [[T(l, 'Conditions', 'Conditions'), a.conditions[l]]], ensuite: { texte: T(l, 'Il n’existe plus d’aide de l’État depuis le 14 février 2025 : seules les collectivités en versent.', 'There has been no national grant since 14 February 2025: only local authorities pay one.'), lien: vers(l, 'prime-velo-electrique', 'Toutes les aides relevées', 'All the grants we checked') }, sources: src };
    const fourchette = bas !== null && bas < m, tr = a.revenu ? v.tranche : 2;
    const montant = tr === 4 ? 0 : tr === 3 && bas !== null ? bas : m;
    const conditions = a.conditions[l];
    return {
      head: [a.revenu ? T(l, `${a.nom[l]} : ${tr === 1 ? 'selon vos revenus' : tr === 2 ? 'tranche la plus aidée' : tr === 3 ? 'tranche la moins aidée' : 'au-dessus du plafond'}`, `${a.nom[l]}: ${tr === 1 ? 'depending on income' : tr === 2 ? 'most-helped band' : tr === 3 ? 'least-helped band' : 'above the ceiling'}`) : a.nom[l], tr === 1 && a.revenu ? T(l, `${eur(0, l)} à ${eur(m, l)}`, `${eur(0, l)} to ${eur(m, l)}`) : eur(montant, l)],
      rows: [[T(l, 'Prix restant à payer', 'Price left to pay'), tr === 1 && a.revenu ? T(l, `${eur(Math.max(0, v.prix - m), l)} à ${eur(v.prix, l)}`, `${eur(Math.max(0, v.prix - m), l)} to ${eur(v.prix, l)}`) : eur(Math.max(0, v.prix - montant), l)], [T(l, 'À savoir', 'Good to know'), conditions]],
      alert: a.revenu ? a.revenu[l] : undefined,
      details: [[T(l, 'Règle', 'Rule'), r.base === 'forfait' ? T(l, `forfait, ${eur(r.plafond, l)} au plus, jamais plus que le prix du vélo`, `flat amount, up to ${eur(r.plafond, l)}, never more than the bike’s price`) : T(l, `${r.pct} % du prix ${r.base === 'HT' ? 'hors taxes' : 'payé'}, ${eur(r.plafond, l)} au plus`, `${r.pct}% of the price ${r.base === 'HT' ? 'before VAT' : 'paid'}, up to ${eur(r.plafond, l)}`)], [T(l, 'Aide de l’État', 'National grant'), T(l, `supprimée le ${dateL(R.bonus_etat_fin, l)}`, `ended on ${dateL(R.bonus_etat_fin, l)}`)]],
      ensuite: { texte: T(l, `Faites la demande auprès de ${a.nom.fr}, facture à votre nom, en suivant son règlement (délai, pièces).`, `Apply to ${a.nom.en} with the invoice in your name, following its rules (deadline, documents).`), lien: [T(l, 'La page officielle de l’aide →', 'The grant’s official page →'), P.sources[a.source].url] },
      note: T(l, `Salarié ? Votre employeur peut aussi verser jusqu’à ${eur(R.fmd.plafond_annuel, l)} par an de forfait mobilités durables : demandez-le aux ressources humaines.`, `Employed? Your employer may also pay up to ${eur(R.fmd.plafond_annuel, l)} a year as a sustainable mobility allowance: ask HR.`),
      sources: src,
    };
  },
});
