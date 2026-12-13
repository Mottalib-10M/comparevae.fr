import { financer, R } from '../engine';
import { T, eur, num, EX, vers, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const F = R.financement;
/** Payer un vélo comptant, en plusieurs fois ou le louer : coût total sur la durée où on le garde. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Acheter, payer en plusieurs fois ou louer ?', 'Buy, pay in instalments or rent?'),
  cta: '',
  exemple: () => T(l, 'Exemple : vélo de 2 500 € gardé 3 ans, ou loué 119 € par mois', 'Example: a €2,500 bike kept for 3 years, or rented at €119 a month'),
  ensuite: { texte: T(l, 'Une aide de votre ville baisse le prix d’achat : regardez avant de signer.', 'A grant from your city lowers the purchase price: check before signing.'), lien: vers(l, 'prime-velo-electrique', 'Mon aide à l’achat', 'My purchase grant') },
  memeEnsuite: 'Quelle que soit la formule la moins chère, l’aide locale se vérifie avant de signer : l’étape suivante ne change pas.',
  inputs: [
    { id: 'prix', label: T(l, 'Prix du vélo', 'Bike price'), def: EX.prix, max: 20000, unit: '€', remember: 'cvae-prix' },
    { id: 'loyer', label: T(l, 'Loyer proposé, par mois', 'Rent offered, per month'), def: EX.loyer, max: 1000, unit: '€', decimals: 2, help: T(l, `Repères : dès ${F.loyer_decathlon_des} € chez Decathlon, ${F.loyer_veligo} € pour un Véligo en Île-de-France.`, `For reference: from €${F.loyer_decathlon_des} at Decathlon, €${F.loyer_veligo} for a Véligo in Île-de-France.`) },
    { id: 'garde', label: T(l, 'Combien de temps le garderez-vous ?', 'How long will you keep it?'), def: EX.garde, options: [1, 2, 3, 4, 5].map((a) => ({ value: String(a), label: T(l, a > 1 ? `${a} ans` : '1 an', a > 1 ? `${a} years` : '1 year') })) },
    { id: 'taeg', avance: true, label: T(l, 'Taux du crédit (TAEG) ; 0 si sans frais', 'Loan rate (TAEG, the French APR); 0 if interest-free'), def: EX.taeg, max: 30, decimals: 2, unit: '%' },
    { id: 'mois', avance: true, label: T(l, 'Paiement en', 'Paid over'), def: EX.mois, liste: true, options: [3, 4, 10, 12, 24, 36].map((m) => ({ value: String(m), label: T(l, `${m} fois`, `${m} months`) })) },
    { id: 'aide', label: T(l, 'Aide à l’achat reçue', 'Purchase grant received'), def: EX.aide, max: 5000, unit: '€', avance: true },
    { id: 'fmd', label: T(l, 'Forfait mobilités durables de l’employeur, par an', 'Employer’s sustainable mobility allowance, per year'), def: EX.fmd, max: 5000, unit: '€', avance: true, help: T(l, `Versé pour un vélo à vous comme pour un vélo loué, ${num(R.fmd.plafond_annuel, l)} € par an au plus sans impôt.`, `Paid for a bike you own or rent, up to €${num(R.fmd.plafond_annuel, l)} a year tax-free.`) },
    { id: 'entretien', label: T(l, 'Entretien et assurance si vous achetez, par an', 'Upkeep and insurance if you buy, per year'), def: EX.entretien, max: 3000, unit: '€', avance: true, help: T(l, 'Souvent compris dans un loyer : c’est pourquoi ils sont comptés ici du côté de l’achat.', 'Often included in a rent: that is why they are counted here on the purchase side.') },
    { id: 'revente', label: T(l, 'Prix de revente espéré à la fin', 'Resale price expected at the end'), def: EX.revente, max: 20000, unit: '€', avance: true },
  ],
  run: (v) => {
    if (v.prix <= 0 || v.loyer <= 0) return { head: [T(l, 'Coût total', 'Total cost'), T(l, 'prix et loyer à indiquer', 'price and rent needed')], rows: [], vide: true };
    const b = financer({ prix: v.prix, aide: v.aide, garde: v.garde, loyer: v.loyer, frais: F.frais_dossier_decathlon, taeg: v.taeg, mois: v.mois, entretien: v.entretien, fmd: v.fmd, revente: v.revente });
    const loue = b.location < b.comptant, ans = T(l, v.garde > 1 ? `${v.garde} ans` : '1 an', v.garde > 1 ? `${v.garde} years` : '1 year');
    return {
      head: [loue ? T(l, `Sur ${ans}, louer coûte moins cher. Au total`, `Over ${ans}, renting is cheaper. Total`) : T(l, `Sur ${ans}, acheter coûte moins cher. Au total`, `Over ${ans}, buying is cheaper. Total`), eur(loue ? b.location : b.comptant, l)],
      ...(!b.tauxIllegal && loue ? { alert: T(l, `Attention : si vous revendez le vélo plus de ${eur(b.comptant - b.location, l)} à la fin, acheter devient moins cher.`, `Careful: if you resell the bike for more than ${eur(b.comptant - b.location, l)} at the end, buying becomes cheaper.`) } : {}),
      ...(b.tauxIllegal ? { alert: T(l, `Ce taux dépasse le maximum légal pour ce montant : ${num(b.plafondTaux, l, 2)} % au quatrième trimestre 2026. Vérifiez l’offre.`, `This rate is above the legal maximum for this amount: ${num(b.plafondTaux, l, 2)}% in the fourth quarter of 2026. Check the offer.`) } : {}),
      rows: ([
        [T(l, 'Acheter et payer d’un coup, entretien compris', 'Buy and pay at once, upkeep included'), eur(b.comptant, l)],
        [T(l, `Acheter en ${v.mois} fois : ${eur(b.mensualite, l, 2)} par mois, entretien en plus`, `Buy over ${v.mois} months: ${eur(b.mensualite, l, 2)} a month, plus upkeep`), eur(b.credit, l)],
        [T(l, `Louer : ${eur(v.loyer, l)} par mois pendant ${ans}, plus ${eur(F.frais_dossier_decathlon, l)} de frais de dossier`, `Rent: ${eur(v.loyer, l)} a month for ${ans}, plus a ${eur(F.frais_dossier_decathlon, l)} application fee`), eur(b.location, l)],
      ] as Array<[string, string]>).sort((x, y) => Number(loue) * (Number(y[1] === eur(b.location, l)) - Number(x[1] === eur(b.location, l)))),
      details: [
        [T(l, 'Intérêts du crédit', 'Loan interest'), eur(b.interets, l, 2)],
        [T(l, 'Frais de dossier comptés pour la location', 'Application fee counted for renting'), eur(F.frais_dossier_decathlon, l)],
        ...(b.fmd > 0 ? [[T(l, `Forfait mobilités durables déduit sur ${ans}`, `Mobility allowance deducted over ${ans}`), eur(b.fmd, l)] as [string, string]] : []),
      ],
      note: (b.moisBascule ? T(l, `Louer coûte plus cher qu’acheter, entretien compris, à partir du ${b.moisBascule === 1 ? '1er' : `${b.moisBascule}e`} mois. `, `Renting costs more than buying, upkeep included, from month ${b.moisBascule}. `) : '') + T(l, 'Nous supposons l’entretien et l’assurance compris dans le loyer : vérifiez votre contrat. À la fin, le vélo acheté est à vous ; le vélo loué retourne au loueur. Si vous comptez le revendre, mettez le prix dans « Affiner le calcul » : il baisse le coût de l’achat.', 'We assume upkeep and insurance are included in the rent: check your contract. At the end, the bike you bought is yours; a rented bike goes back. If you plan to resell it, enter the price under “Refine the result”: it lowers the cost of buying.'),
      sources: T(l, 'Loyers : decathlon.fr et veligo-location.fr, lus le 13 décembre 2026 ; loyer d’exemple : Btwin LD 920 E, engagement de 12 mois, relevé par Cleanrider le 31 octobre 2024 ; taux maximal : Banque de France, quatrième trimestre 2026', 'Rents: decathlon.fr and veligo-location.fr, read on 13 December 2026; example rent: Btwin LD 920 E, 12-month commitment, listed by Cleanrider on 31 October 2024; maximum rate: Banque de France, fourth quarter of 2026'),
    };
  },
});
