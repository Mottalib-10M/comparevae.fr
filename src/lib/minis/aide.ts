import { AIDES, AIDES_FICHES, CATALOGUE, VILLES_CHERCHEES, AIDES_ARRETEES, MES_AIDES, aideN, aideSelonRevenu, R, P, type TypeVelo } from '../engine';
const PLAFONDS = AIDES.map((a) => a.regles.vae?.plafond).filter((x): x is number => !!x);
import { VILLE } from '../ville-aide';
import { T, eur, num, EX, vers, dateL, type L } from './_kit';
import type { MiniSpec, MiniOut } from '../mini-types';
/** Aide locale à l'achat : montant selon la collectivité, le type de vélo et son prix (aides.json). */
const TYPES: Array<[TypeVelo, string, string]> = [['vae', 'Vélo à assistance électrique', 'Electric bike'], ['cargo', 'Vélo cargo électrique', 'Electric cargo bike'], ['pliant', 'Vélo pliant', 'Folding bike'], ['occasion', 'Occasion ou reconditionné', 'Used or refurbished'], ['adapte', 'Vélo adapté (handicap)', 'Adapted bike (disability)']];
const HORS = 99;
/** Villes et régions de l'outil, aussi proposées sur l'accueil. */
export const optionsVille = (l: L) => [{ value: String(HORS), label: T(l, 'Ma ville n’est pas dans la liste', 'My town is not on the list') }, ...[...AIDES.map((a) => ({ value: String(a.n), label: VILLE[a.id] ?? a.nom[l] })), ...AIDES_FICHES.map((a) => ({ value: String(a.n), label: a.ville })), ...AIDES_ARRETEES.map((a) => ({ value: String(a.n), label: a.ville })), ...VILLES_CHERCHEES.map((a) => ({ value: String(a.n), label: a.ville }))].sort((x, y) => x.label.localeCompare(y.label, 'fr'))];
export default (l: L): MiniSpec => ({
  title: T(l, 'Votre aide à l’achat', 'Your purchase grant'),
  cta: '',
  exemple: (v) => T(l, `Exemple : vélo à assistance électrique de ${eur(v.prix, l)}`, `Example: ${eur(v.prix, l)} electric bike`),
  ensuite: { texte: T(l, 'Déposez la demande sur le site de la collectivité, facture au nom du demandeur, dans le délai qu’elle fixe.', 'Apply on the local authority’s site, with the invoice in the applicant’s name, within the deadline it sets.') },
  memeEnsuite: 'Toutes les aides se demandent auprès de la collectivité, facture à l’appui : l’étape suivante ne change pas.',
  inputs: [
    { id: 'aide', label: T(l, 'Où habitez-vous ?', 'Where do you live?'), def: 0, choisir: T(l, 'Choisir votre ville ou région', 'Choose your city or region'), options: optionsVille(l), remember: 'cvae-aide' },
    { id: 'type', label: T(l, 'Type de vélo', 'Type of bike'), def: 1, showIf: (v) => v.aide < HORS, options: TYPES.map((t, i) => ({ value: String(i + 1), label: T(l, t[1], t[2]) })) },
    { id: 'prix', label: T(l, 'Prix payé, TTC', 'Price paid, incl. VAT'), def: EX.prix, max: 20000, unit: '€', remember: 'cvae-prix', showIf: (v) => v.aide < HORS },
    { id: 'rfr', label: T(l, 'Revenu fiscal de référence par part (0 si vous ne savez pas)', 'Reference tax income per share (0 if you don’t know)'), def: 0, max: 200000, unit: '€', remember: 'cvae-rfr', showIf: (v) => { const a = aideN(v.aide); return !!a?.tranches && !a.critere; }, help: T(l, 'Sur votre avis d’impôt : revenu fiscal de référence divisé par le nombre de parts (1 part si vous vivez seul).', 'On your French tax notice: reference tax income divided by the number of shares (1 share if you live alone).') },
    { id: 'qf', label: T(l, 'Quotient familial de la CAF (0 si vous ne savez pas)', 'CAF family quotient (0 if you don’t know)'), def: 0, max: 20000, showIf: (v) => aideN(v.aide)?.critere === 'qf', help: T(l, 'Il figure sur votre compte caf.fr, sur l’attestation de quotient familial.', 'It is in your caf.fr account, on the family quotient certificate.') },
  ],
  run: (v): MiniOut => {
    const ville = VILLES_CHERCHEES.find((x) => x.n === v.aide);
    if (v.aide === HORS || ville) {
      const etape1 = T(l, `1. Cherchez ${ville ? ville.ville : 'votre commune'} sur Mes aides →`, `1. Search ${ville ? ville.ville : 'your town'} on Mes aides →`);
      return {
        head: [ville ? T(l, `Nous avons cherché le 13 décembre 2026 sur le web une page officielle de la ville, de ${ville.agglo} ou de la région avec un montant, sans en trouver. Une aide peut exister.`, `On 13 December 2026 we searched the web for an official page from the city, ${ville.agglo} or the region stating an amount, and found none. A grant may still exist.`) : T(l, 'Elle a peut-être une aide. Voici comment le savoir.', 'It may have a grant. Here is how to find out.'), T(l, 'Trois étapes.', 'Three steps.')],
        reponse: ville ? T(l, `${ville.ville} : aucun montant publié trouvé pour 2026`, `${ville.ville}: no published amount found for 2026`) : T(l, 'Votre ville n’est pas dans notre liste', 'Your town is not on our list'),
        alert: T(l, 'N’achetez pas encore : certaines aides se demandent avant l’achat.', 'Do not buy yet: some grants must be requested before the purchase.'),
        rows: [
          [etape1, T(l, 'Site public et gratuit de France Travail. Les aides au vélo y sont classées par commune, souvent « tout public » : pas besoin d’être demandeur d’emploi.', 'A free public site run by France Travail. Bike grants are listed by town and are often open to everyone: you need not be a jobseeker.')],
          [T(l, '2. Rien ne s’affiche ? Appelez la mairie', '2. Nothing shows? Call the town hall'), T(l, `Posez trois questions : y a-t-il une aide de la ville, de ${ville ? ville.agglo : 'l’agglomération'} ou de la région ? Faut-il la demander avant d’acheter ? Y a-t-il une limite de revenus ?`, `Ask three things: is there a grant from the town, ${ville ? ville.agglo : 'the wider area'} or the region? Must it be requested before buying? Is there an income limit?`)],
          [T(l, '3. Salarié ? Demandez à votre employeur', '3. Employed? Ask your employer'), T(l, `« Versez-vous le forfait mobilités durables ? » C’est une somme, jusqu’à ${eur(R.fmd.plafond_annuel, l)} par an, qu’un employeur peut payer à ceux qui viennent à vélo. Rien ne l’y oblige dans le privé.`, `“Do you pay the forfait mobilités durables?” It is a sum, up to ${eur(R.fmd.plafond_annuel, l)} a year, that an employer may pay to people who cycle to work. Private employers are not obliged to.`)],
          ...(ville?.fait ? [[T(l, 'À savoir', 'Good to know'), ville.fait[l]] as [string, string]] : []),
        ],
        liens: { [etape1]: MES_AIDES, ...(ville?.url ? { [T(l, 'À savoir', 'Good to know')]: ville.url } : {}) },
        ensuite: { texte: T(l, 'Une fois la réponse obtenue, achetez chez un professionnel et gardez la facture à votre nom : presque toutes les aides que nous avons lues l’exigent.', 'Once you have the answer, buy from a professional and keep an invoice in your own name: almost every grant we read requires it.') },
        note: T(l, `Pour situer : les ${AIDES.length} aides que nous avons calculées vont de ${eur(Math.min(...PLAFONDS), l)} à ${eur(Math.max(...PLAFONDS), l)} au maximum, souvent selon les revenus. Beaucoup de communes n’en versent aucune. L’État ne verse plus rien depuis le ${dateL(R.bonus_etat_fin, l)}.`, `For reference: the ${AIDES.length} grants we work out range from ${eur(Math.min(...PLAFONDS), l)} to ${eur(Math.max(...PLAFONDS), l)} at most, often depending on income. Many towns pay none. The national government has paid nothing since ${dateL(R.bonus_etat_fin, l)}.`),
        sources: `${P.sources.sp_bonus.label[l]} ; ${P.sources.sp_fmd.label[l]}`,
      };
    }
    const budget = [1500, 2000, 2500, 3000, 4000, 5000, 6000].find((g) => g >= v.prix); // mêmes pas que le filtre du catalogue (GrilleVelos)
    const genre = v.type === 2 ? [T(l, 'vélos cargo', 'cargo bikes'), '&type=cargo'] : v.type === 3 ? [T(l, 'vélos pliants', 'folding bikes'), '&type=pliant'] : [T(l, 'vélos', 'bikes'), ''];
    const velos: [string, string] = [budget ? T(l, `Voir les ${genre[0]} à ${eur(budget, l)} ou moins →`, `See ${genre[0]} at ${eur(budget, l)} or less →`) : T(l, 'Voir tous les vélos →', 'See all bikes →'), `${CATALOGUE[l]}${budget ? `?budget=${budget}${genre[1]}` : ''}`];
    const fin = AIDES_ARRETEES.find((x) => x.n === v.aide);
    if (fin) return {
      head: [fin.nom, T(l, 'plus d’aide à l’achat', 'no purchase grant any more')], go: velos, reponse: T(l, `${fin.ville} : aide arrêtée`, `${fin.ville}: grant ended`), ton: 'defavorable',
      rows: [[T(l, 'Ce que dit la page officielle', 'What the official page says'), fin.texte[l]], [T(l, 'Ce qui reste', 'What is left'), T(l, `Vous habitez une autre commune de l’agglomération ? Demandez à votre mairie. Salarié ? Votre employeur peut verser jusqu’à ${eur(R.fmd.plafond_annuel, l)} par an.`, `You live in another town of the area? Ask your town hall. Employed? Your employer may pay up to ${eur(R.fmd.plafond_annuel, l)} a year.`)]],
      ensuite: { texte: T(l, 'Vérifiez sur la page officielle, une aide peut revenir.', 'Check the official page, a grant may come back.'), lien: [T(l, 'La page officielle →', 'The official page →'), fin.url] },
      sources: T(l, `${fin.nom}, page lue le 13 décembre 2026`, `${fin.nom}, page read on 13 December 2026`),
    };
    const f = AIDES_FICHES.find((x) => x.n === v.aide);
    if (f) return {
      ...(f.etat === 'close' ? { reponse: T(l, `${f.ville} : demandes closes pour l’instant`, `${f.ville}: applications closed for now`), ton: 'attention' as const } : {}),
      head: [T(l, `${f.nom} : nous n’avons pas pu confirmer l’aide pour 2026`, `${f.nom}: we could not confirm the grant for 2026`), T(l, 'montant à confirmer', 'amount to confirm')],
      rows: [...(f.demande ? [[T(l, 'Demande : avant ou après l’achat ?', 'Apply before or after buying?'), f.demande[l]] as [string, string]] : []), [T(l, 'Ce que la fiche annonce, sans garantie', 'What the sheet says, not guaranteed'), f.montant[l]], [T(l, 'Condition', 'Condition'), f.condition[l]]],
      alert: f.officiel ? T(l, 'À confirmer auprès de la collectivité avant d’acheter : le budget est limité.', 'Confirm with the local authority before buying: the budget is limited.') : T(l, `Fiche mise à jour le ${dateL(f.maj, l)} : confirmez auprès de la collectivité avant d’acheter.`, `Sheet updated on ${dateL(f.maj, l)}: confirm with the local authority before buying.`),
      ensuite: { texte: T(l, 'Ouvrez la fiche : elle donne le contact et les pièces à fournir.', 'Open the sheet: it gives the contact and the documents needed.'), lien: [f.officiel ? T(l, 'La page officielle →', 'The official page →') : T(l, 'La fiche Mes aides →', 'The Mes aides sheet →'), f.url] },
      sources: f.officiel ? T(l, `${f.nom}, site officiel (lu le 13 décembre 2026)`, `${f.nom}, official site (read on 13 December 2026)`) : T(l, 'Mes aides, service public de France Travail (lu le 13 décembre 2026)', 'Mes aides, a France Travail public service (read on 13 December 2026)'),
    };
    const a = aideN(v.aide);
    if (!a) return { head: [T(l, 'Aide', 'Grant'), T(l, 'collectivité à choisir', 'choose a local authority')], rows: [], vide: true };
    const t = TYPES[Math.max(0, Math.min(TYPES.length - 1, v.type - 1))][0];
    const r = a.regles[t], revenu = a.critere === 'qf' ? v.qf : v.rfr, plage = aideSelonRevenu(a, t, v.prix, revenu);
    const src = `${P.sources[a.source].label[l]} (${T(l, 'lu le', 'read on')} ${dateL(P.retrieved_at, l)})`;
    if (r?.prixMax && v.prix > r.prixMax) return { head: [a.nom[l], T(l, `aide réservée aux vélos de ${eur(r.prixMax, l)} au plus`, `grant only for bikes of ${eur(r.prixMax, l)} or less`)], reponse: T(l, 'Pas d’aide à ce prix', 'No grant at this price'), ton: 'defavorable',
      rows: [[T(l, 'Conditions', 'Conditions'), a.conditions[l]]], ensuite: { texte: T(l, 'Lisez le règlement avant de choisir le vélo.', 'Read the rules before choosing the bike.'), lien: [T(l, 'La page officielle de l’aide →', 'The grant’s official page →'), P.sources[a.source].url] }, sources: src };
    if (!plage || !r) return { head: [a.nom[l], T(l, 'pas d’aide pour ce type de vélo', 'no grant for this type of bike')], reponse: T(l, 'Pas d’aide pour ce vélo', 'No grant for this bike'), ton: 'defavorable',
      rows: [[T(l, 'Conditions', 'Conditions'), a.conditions[l]]], ensuite: { texte: T(l, 'Il n’existe plus d’aide de l’État depuis le 14 février 2025 : seules les collectivités en versent.', 'There has been no national grant since 14 February 2025: only local authorities pay one.'), lien: vers(l, 'prime-velo-electrique', 'Toutes les aides relevées', 'All the grants we checked') }, sources: src };
    const [bas, haut] = plage, selon = !!a.tranches && !a.exempts?.includes(t), de = (x: number, y: number) => (x === y ? eur(x, l) : T(l, `${eur(x, l)} à ${eur(y, l)}`, `${eur(x, l)} to ${eur(y, l)}`));
    const sous = !selon ? a.nom[l] : !revenu ? T(l, `${a.nom[l]} : selon vos revenus, à indiquer pour avoir le montant`, `${a.nom[l]}: depends on your income, enter it to get the amount`) : T(l, `${a.nom[l]} : avec ${a.critere ? 'un quotient familial de ' + num(revenu, l) : eur(revenu, l) + ' de revenu par part'}`, `${a.nom[l]}: with ${a.critere ? 'a family quotient of ' + num(revenu, l) : 'an income of ' + eur(revenu, l) + ' per share'}`);
    const conditions = a.conditions[l];
    return {
      head: [sous, de(bas, haut)],
      ...(haut === 0 ? { reponse: T(l, 'Pas d’aide à ce revenu', 'No grant at this income'), ton: 'defavorable' as const } : {}),
      rows: [[T(l, 'Prix restant à payer', 'Price left to pay'), de(Math.max(0, v.prix - haut), Math.max(0, v.prix - bas))], [T(l, 'Demande : avant ou après l’achat ?', 'Apply before or after buying?'), a.demande ? a.demande[l] : T(l, 'La page que nous avons lue ne le précise pas : posez la question avant d’acheter.', 'The page we read does not say: ask before buying.')], [T(l, 'À savoir', 'Good to know'), conditions]],
      alert: selon && revenu && haut > 0 ? T(l, `Votre revenu ouvre cette aide. Faites confirmer le montant par la collectivité avant d’acheter : le budget est limité.`, `Your income qualifies for this grant. Have the local authority confirm the amount before buying: the budget is limited.`) : selon ? a.revenu![l] : undefined,
      go: velos,
      details: [[T(l, 'Règle', 'Rule'), r.base === 'forfait' ? T(l, `forfait, ${eur(r.plafond, l)} au plus, jamais plus que le prix du vélo`, `flat amount, up to ${eur(r.plafond, l)}, never more than the bike’s price`) : T(l, `${r.pct} % du prix ${r.base === 'HT' ? 'hors taxes' : 'payé'}, ${eur(r.plafond, l)} au plus`, `${r.pct}% of the price ${r.base === 'HT' ? 'before VAT' : 'paid'}, up to ${eur(r.plafond, l)}`)], [T(l, 'Aide de l’État', 'National grant'), T(l, `supprimée le ${dateL(R.bonus_etat_fin, l)}`, `ended on ${dateL(R.bonus_etat_fin, l)}`)]],
      ensuite: { texte: a.demande?.quand === 'avant' ? T(l, 'Déposez d’abord la demande, et attendez la réponse de la collectivité avant d’acheter.', 'Apply first, and wait for the local authority’s answer before buying.') : T(l, 'Demandez à la collectivité s’il reste du budget, puis achetez avec une facture à votre nom.', 'Ask the local authority whether funds remain, then buy with an invoice in your name.'), lien: [T(l, 'La page officielle de l’aide →', 'The grant’s official page →'), P.sources[a.source].url] },
      note: T(l, `Salarié ? Votre employeur peut aussi verser jusqu’à ${eur(R.fmd.plafond_annuel, l)} par an de forfait mobilités durables : demandez-le aux ressources humaines.`, `Employed? Your employer may also pay up to ${eur(R.fmd.plafond_annuel, l)} a year as a sustainable mobility allowance: ask HR.`),
      sources: src,
    };
  },
});
