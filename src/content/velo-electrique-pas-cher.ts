import { defineGuide } from '../lib/guide-types';
import { AIDES, VELOS, nomVelo } from '../lib/engine';
import { ids, stats } from './_cat';
/** Seuil de la page : 3 000 €, prix public neuf. */
const SEUIL = 3000;
const petit = (v: { prix: number }) => v.prix <= SEUIL;
const S = () => stats(petit);
export default defineGuide({
  id: 'velo-electrique-pas-cher', group: 'catalogue', order: 2,
  velos: ids(petit),
  related: ['velo-electrique-occasion', 'prime-velo-electrique', 'tous-les-velos'],
  sources: ['sp_immat', 'dgccrf_vae', 'sp_fmd'],
  fr: {
    slug: 'velo-electrique-pas-cher', nav: 'Les moins chers', card: 'Les vélos neufs à 3 000 € au plus, du moins cher au plus cher.',
    title: 'Vélo électrique pas cher : les modèles à petit prix 2026',
    description: 'Vélo électrique pas cher : les modèles neufs à 3 000 € au plus, en photo et rangés par prix public, avec leur batterie, leur autonomie estimée et leur poids.',
    h1: 'Vélo électrique pas cher : les modèles à 3 000 € au plus',
    intro: 'Vélo électrique pas cher et neuf : les modèles du catalogue à petit prix, du moins cher au plus cher.',
    resume: (h) => { const s = S(); return `Un vélo électrique pas cher, chez une marque qui publie une vraie fiche, commence ici à ${h.eur(s.prixMin)} : c’est le prix du ${nomVelo(s.moinsCher)}. Sur les ${VELOS.length} vélos du catalogue, ${s.n} coûtent ${h.eur(SEUIL)} ou moins au prix public. On trouve moins cher en grande surface, souvent sous mille euros ; nous n’en montrons pas, faute de photo libre et de fiche complète, et le prix seul ne dit pas ce que vous économisez. Trois économies se paient plus tard : une petite batterie, qui se recharge deux fois plus souvent ; un moteur sans capteur de couple, qui pousse par à-coups ; une batterie que personne ne vend en pièce détachée dans cinq ans. Regardez donc la capacité en wattheures, de ${h.num(s.whMin)} à ${h.num(s.whMax)} Wh sur cette page, et demandez le prix d’une batterie de rechange avant de signer. L’aide de votre ville peut faire baisser la note davantage qu’un changement de marque.`; },
    faqs: (h) => [
      { q: 'Quel budget minimum pour un vélo électrique correct ?', a: `Au catalogue, le premier prix est de ${h.eur(S().prixMin)}. En dessous, les vélos existent, mais la marque publie rarement la capacité de la batterie ou le couple du moteur, et les pièces sont plus difficiles à trouver. Si votre budget est plus bas, un vélo reconditionné avec une batterie contrôlée est souvent un meilleur achat qu’un neuf sans fiche.` },
      { q: 'Peut-on payer un vélo électrique pas cher grâce aux aides ?', a: `L’État ne verse plus rien depuis le ${h.date(h.R.bonus_etat_fin)}, mais ${AIDES.length} villes et régions dont nous avons lu le règlement aident encore. Plusieurs calculent l’aide en pourcentage du prix, avec un plafond : plus le vélo est bon marché, plus la part payée par l’aide peut être grande. Certaines réservent l’aide aux revenus modestes.` },
      { q: 'Faut-il se méfier d’un vélo électrique à très bas prix ?', a: 'Vérifiez trois lignes de l’annonce : 250 W, assistance coupée à 25 km/h, aide seulement en pédalant. Un vélo qui avance à la poignée ou qui affiche 1 000 W n’est pas un VAE et ne peut pas rouler librement sur la route. Vérifiez aussi qui répare : une marque sans atelier en France rend une panne définitive.' },
    ],
    body: (h) => { const s = S(); return `<h2>Vélo électrique pas cher : le tableau</h2>${h.tableVelos(s.vs.slice().sort((a, b) => a.prix - b.prix).map((v) => v.id))}<h2>Baisser le prix sans baisser la qualité</h2><p>Quatre pistes, dans l’ordre. ${h.a('prime-velo-electrique', 'L’aide locale')} d’abord, en vérifiant quand la demander. Le ${h.src('sp_fmd', 'forfait mobilités durables')} ensuite, si votre employeur le verse. Puis la fin de saison, d’octobre à janvier, quand les magasins soldent le millésime sortant. Enfin ${h.a('velo-electrique-occasion', 'l’occasion')}, à condition de faire mesurer la batterie.</p><h2>Ce que vous perdez sous 3 000 €</h2><p>Les cargos et les VTT tout suspendus coûtent plus cher, presque sans exception : leur cadre et leurs suspensions ne se font pas à ce prix. Pour la ville et la balade, en revanche, rien d’essentiel ne manque : freins à disque, éclairage et moteur suffisant pour un faux plat se trouvent sur cette page. La différence avec un modèle à 5 000 € tient surtout à la batterie et à la finition.</p>`; },
  },
  en: {
    slug: 'cheap-e-bike-france', nav: 'Cheapest bikes', card: 'New bikes at €3,000 or less, cheapest first.',
    title: 'Cheap E-Bike in France: Models Under 3,000 Euros 2026',
    description: 'Cheap e-bikes in France: new models at €3,000 or less, in pictures and ranked by the brand’s list price, with their battery, estimated range and real weight.',
    h1: 'Cheap e-bikes in France: models at €3,000 or less',
    intro: 'The lower-priced new bikes in the catalogue, cheapest first.',
    resume: (h) => { const s = S(); return `A cheap e-bike, from a brand that publishes a real spec sheet, starts here at ${h.eur(s.prixMin)}: that is the price of the ${nomVelo(s.moinsCher)}. Of the ${VELOS.length} bikes in the catalogue, ${s.n} cost ${h.eur(SEUIL)} or less at list price. Supermarkets sell cheaper ones, often under a thousand euros; we do not show them, for want of a free photo and a complete sheet, and the price alone does not tell you what you save. Three savings cost you later: a small battery, charged twice as often; a motor without a torque sensor, which pushes in jolts; a battery nobody sells as a spare part five years on. So look at capacity in watt-hours, from ${h.num(s.whMin)} to ${h.num(s.whMax)} Wh on this page, and ask the price of a replacement battery before you sign. Your city’s grant can lower the bill more than a change of brand.`; },
    faqs: (h) => [
      { q: 'What is the minimum budget for a decent e-bike in France?', a: `In this catalogue the lowest price is ${h.eur(S().prixMin)}. Cheaper bikes exist, but their brands rarely publish battery capacity or motor torque, and parts are harder to find. If your budget is lower, a refurbished bike with a tested battery is often a better buy than a new one without a sheet.` },
      { q: 'Can French grants pay for a cheap e-bike?', a: `The state has paid nothing since ${h.date(h.R.bonus_etat_fin)}, but ${AIDES.length} cities and regions whose rules we read still help. Several work out the grant as a percentage of the price, with a cap: the cheaper the bike, the larger the share a grant can cover. Some keep it for modest incomes.` },
      { q: 'Should I be wary of a very cheap e-bike?', a: 'Check three lines of the listing: 250 W, assistance that stops at 25 km/h, help only while pedalling. A bike that moves on a throttle or lists 1,000 W is not a legal e-bike and cannot be ridden freely on the road. Check who repairs it too: a brand with no workshop in France turns a breakdown into the end of the bike.' },
    ],
    body: (h) => { const s = S(); return `<h2>Cheap e-bikes: the table</h2>${h.tableVelos(s.vs.slice().sort((a, b) => a.prix - b.prix).map((v) => v.id))}<h2>Lowering the price without lowering the quality</h2><p>Four options, in order. The ${h.a('prime-velo-electrique', 'local grant')} first, checking when to request it. Then the ${h.src('sp_fmd', 'sustainable mobility allowance')}, if your employer pays it. Then the end of the season, October to January, when shops clear the outgoing model year. Finally ${h.a('velo-electrique-occasion', 'a used bike')}, provided the battery is measured.</p><h2>What you give up under €3,000</h2><p>Cargo bikes and full-suspension mountain bikes almost always cost more: their frames and suspension cannot be made at this price. For town and leisure riding nothing essential is missing: disc brakes, lights and a motor strong enough for a gentle slope are all on this page. The difference from a €5,000 model lies mostly in the battery and the finish.</p>`; },
  },
});
