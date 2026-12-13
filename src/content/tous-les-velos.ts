import { defineGuide } from '../lib/guide-types';
import { VELOS, MARQUES, avecWh, nomVelo, parMarque } from '../lib/engine';
import { TYPES } from '../lib/duel';
const med = (xs: number[]) => { const s = xs.slice().sort((a, b) => a - b), m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const prix = () => VELOS.map((v) => v.prix);
const leger = () => VELOS.filter((v) => v.poidsKg && !v.categories.includes('cargo')).sort((a, b) => a.poidsKg! - b.poidsKg!)[0];
const gros = () => avecWh(VELOS).sort((a, b) => b.wh - a.wh)[0];
const marques = () => Object.keys(MARQUES).filter((m) => parMarque(m).length).sort((a, b) => parMarque(b).length - parMarque(a).length || MARQUES[a].nom.localeCompare(MARQUES[b].nom, 'fr'));
const types = () => Object.keys(TYPES).map((t) => [t, VELOS.filter((v) => v.categories[0] === t)] as const).filter(([, vs]) => vs.length);
export default defineGuide({
  id: 'tous-les-velos', group: 'catalogue', order: 1,
  velos: VELOS.map((v) => v.id),
  related: ['velo-electrique-pas-cher', 'comparatif-velo-electrique', 'prime-velo-electrique'],
  sources: ['sp_immat', 'dgccrf_vae'],
  fr: {
    slug: 'tous-les-velos', nav: 'Tous les vélos', card: 'Le catalogue complet en photo : marque, budget, type, autonomie.',
    title: 'Tous les vélos électriques : prix, autonomie et poids 2026',
    description: 'Tous les vélos électriques du site en photo : cherchez un modèle, filtrez par marque, budget, type et autonomie, puis triez par prix, distance ou poids réel.',
    h1: 'Tous les vélos électriques du catalogue',
    intro: 'Cherchez un modèle ou réduisez la liste par budget, type, marque et autonomie.',
    resume: (h) => `Le catalogue réunit ${VELOS.length} vélos électriques de ${marques().length} marques vendus neufs en France, de ${h.eur(Math.min(...prix()))} à ${h.eur(Math.max(...prix()))}, avec un prix médian de ${h.eur(med(prix()))}. Un modèle y entre à trois conditions : la marque affiche un prix en euros et une fiche lisible, la génération est celle vendue aujourd’hui, et une photo sous licence libre montre bien ce vélo, pas son prédécesseur. C’est cette troisième condition qui écarte le plus de modèles : des marques très vendues manquent encore, faute de photo que nous ayons le droit de publier. Le plus léger hors cargo est le ${nomVelo(leger())}, ${h.num(leger().poidsKg!, 1)} kg ; la plus grosse batterie est celle du ${nomVelo(gros())}, ${h.num(gros().wh)} Wh. L’ordre par défaut suit les recherches faites sur Google pour chaque marque, parce qu’aucune marque ne publie ses ventes par modèle. Les vélos sans page à eux ouvrent leur fiche complète dans la carte.`,
    faqs: (h) => [
      { q: 'Pourquoi certaines marques de vélo électrique manquent-elles ?', a: 'Parce que nous n’avons pas trouvé de photo sous licence libre de leur modèle actuel, ou parce que la marque n’affiche pas de prix public en France. Gazelle, Giant, Trek, Lapierre ou Cowboy sont dans ce cas aujourd’hui. Nous préférons une absence à une photo d’une ancienne génération ou à une image prise sans droit.' },
      { q: 'Comment est calculée l’autonomie affichée sur les cartes ?', a: `Avec une seule règle : la capacité de la batterie divisée par ${h.conso(2)}, la consommation en mode mixte tirée des annonces des marques. Elle sert à comparer deux vélos, pas à prédire votre sortie. Quand la marque ne publie pas la capacité en wattheures, la carte écrit « autonomie n.c. ».` },
      { q: 'Les prix du catalogue sont-ils ceux des magasins ?', a: 'Ce sont les prix publics de la version d’entrée, lus sur le site français de chaque marque à la date écrite sur la fiche. Un magasin peut vendre moins cher, surtout en fin de saison. Les vélos reconditionnés et d’occasion ne sont pas repris.' },
    ],
    body: (h) => `<h2>Le catalogue par type de vélo</h2>${h.table(['Type', 'Modèles', 'Prix le plus bas', 'Le moins cher'], types().map(([t, vs]) => { const m = vs.slice().sort((a, b) => a.prix - b.prix)[0]; return [TYPES[t][0], vs.length, h.eur(m.prix), h.a(m.id, nomVelo(m))]; }), 'Chaque vélo est compté une fois, à son premier usage', ['l', 'r', 'r', 'l'])}<h2>Le catalogue par marque</h2>${h.table(['Marque', 'Modèles', 'Prix public'], marques().map((m) => { const p = parMarque(m).map((v) => v.prix); return [`<a href="${MARQUES[m].url}" target="_blank" rel="nofollow noopener noreferrer">${MARQUES[m].nom}</a>`, p.length, p.length > 1 ? `${h.eur(Math.min(...p))} à ${h.eur(Math.max(...p))}` : h.eur(p[0])]; }), undefined, ['l', 'r', 'r'])}<h2>Par où commencer</h2><p>Commencez par l’usage, pas par la marque. Réglez le type, puis le budget ; il reste souvent trois ou quatre vélos. Triez-les ensuite par poids si vous devez en porter un, par autonomie si vous roulez loin. Quand deux modèles vous retiennent, mettez-les ${h.a('comparatif-velo-electrique', 'face à face')}. Et avant de payer, regardez ${h.a('prime-velo-electrique', 'l’aide de votre ville ou de votre région')} et la date à laquelle il faut la demander.</p>`,
  },
  en: {
    slug: 'all-e-bikes-france', nav: 'All bikes', card: 'The full catalogue in pictures: brand, budget, type, range.',
    title: 'All E-Bikes Sold in France: Price, Range and Weight 2026',
    description: 'All the e-bikes on the site in pictures: search a model, filter by brand, budget, type and range, then sort by list price, estimated distance or real weight.',
    h1: 'All the e-bikes in the catalogue',
    intro: 'Search a model, or narrow the list by budget, type, brand and range.',
    resume: (h) => `The catalogue brings together ${VELOS.length} e-bikes from ${marques().length} brands sold new in France, from ${h.eur(Math.min(...prix()))} to ${h.eur(Math.max(...prix()))}, with a median price of ${h.eur(med(prix()))}. A model enters on three conditions: the brand shows a price in euros and a readable sheet, the generation is the one on sale today, and a free-licence photo clearly shows this bike rather than its predecessor. The third condition rules out the most models: some best-selling brands are still missing, for want of a photo we are allowed to publish. The lightest outside cargo bikes is the ${nomVelo(leger())}, ${h.num(leger().poidsKg!, 1)} kg; the largest battery belongs to the ${nomVelo(gros())}, ${h.num(gros().wh)} Wh. The default order follows Google searches for each brand in France, because no brand publishes sales by model. Bikes without a page of their own open their full sheet inside the card.`,
    faqs: (h) => [
      { q: 'Why are some e-bike brands missing?', a: 'Because we found no free-licence photo of their current model, or because the brand shows no list price in France. Gazelle, Giant, Trek, Lapierre and Cowboy are in that position today. We prefer a gap to a photo of an older generation or an image used without permission.' },
      { q: 'How is the range on the cards worked out?', a: `With a single rule: battery capacity divided by ${h.conso(2)}, the mixed-mode consumption taken from the brands’ own claims. It is for comparing two bikes, not for predicting your ride. When the brand does not publish watt-hours, the card says “range n/a”.` },
      { q: 'Are catalogue prices the same as shop prices?', a: 'They are the list prices of the entry version, read on each brand’s French site on the date written on the sheet. A shop may sell for less, especially at the end of the season. Refurbished and used bikes are not included.' },
    ],
    body: (h) => `<h2>The catalogue by type of bike</h2>${h.table(['Type', 'Models', 'Lowest price', 'Cheapest'], types().map(([t, vs]) => { const m = vs.slice().sort((a, b) => a.prix - b.prix)[0]; return [TYPES[t][1], vs.length, h.eur(m.prix), h.a(m.id, nomVelo(m))]; }), 'Each bike is counted once, under its first use', ['l', 'r', 'r', 'l'])}<h2>The catalogue by brand</h2>${h.table(['Brand', 'Models', 'List price'], marques().map((m) => { const p = parMarque(m).map((v) => v.prix); return [`<a href="${MARQUES[m].url}" target="_blank" rel="nofollow noopener noreferrer">${MARQUES[m].nom}</a>`, p.length, p.length > 1 ? `${h.eur(Math.min(...p))} to ${h.eur(Math.max(...p))}` : h.eur(p[0])]; }), undefined, ['l', 'r', 'r'])}<h2>Where to start</h2><p>Start with the use, not the brand. Set the type, then the budget; three or four bikes are usually left. Then sort them by weight if you have to carry one, by range if you ride far. When two models stand out, set them ${h.a('comparatif-velo-electrique', 'head to head')}. Before you pay, check ${h.a('prime-velo-electrique', 'your city’s or region’s grant')} and when it has to be requested.</p>`,
  },
});
