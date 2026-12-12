/**
 * Fiche d'un vélo : une page par modèle, texte choisi par la donnée (MASTERFACTORY §6.4, règle 2) et note écrite à la
 * main pour chaque vélo (velos.json, `note`). Fichier ignoré par le registre (préfixe « _ »).
 */
import { defineGuide, type PageDef, type Helpers } from '../lib/guide-types';
import { velo, VELOS, autonomie, prixParWh, statut, MARQUES, type Velo } from '../lib/engine';
import FICHES from '../data/fiches.json';
type Txt = { title: string; description: string; h1: string; intro: string; faqs: Array<{ q: string; a: string }> };
const F = FICHES as unknown as Record<string, { fr: Txt; en: Txt; related: string[] }>;
const nom = (v: Velo) => `${v.marque} ${v.modele}`;
const rang = <K extends keyof Velo>(v: Velo, f: (x: Velo) => number) => { const t = VELOS.slice().sort((a, b) => f(a) - f(b)); return t.findIndex((x) => x.id === v.id) + 1; };
const memesCat = (v: Velo) => VELOS.filter((x) => x.id !== v.id && x.categories.some((c) => v.categories.includes(c)));

function resumeFr(h: Helpers, v: Velo): string {
  const a = v.autonomie, un = !!a && a[0] === a[1], est = autonomie(v.wh, 2), st = statut(v.puissanceW, v.vitesseKmh, false);
  const pos = { pedalier: 'au pédalier', roue_ar: 'dans la roue arrière', roue_av: 'dans la roue avant', moyeu: 'dans le moyeu d’une roue' }[v.moteur.position];
  const ecart = a ? (est < a[0] ? `en dessous de ${un ? `l’autonomie annoncée par ${v.marque}, jusqu’à ${h.num(a[1])} km` : `la fourchette annoncée par ${v.marque}, ${h.num(a[0])} à ${h.num(a[1])} km`}, parce que notre règle compte une assistance moyenne et non le mode le plus économe` : est > a[1] ? `au-dessus de l’annonce de la marque, ${un ? `jusqu’à ${h.num(a[1])}` : `${h.num(a[0])} à ${h.num(a[1])}`} km : la marque compte prudemment` : `dans la fourchette annoncée par ${v.marque}, ${un ? `jusqu’à ${h.num(a[1])}` : `${h.num(a[0])} à ${h.num(a[1])}`} km`) : `${v.marque} ne publiant pas d’autonomie chiffrée sur la page lue`;
  const r = rang(v, (x) => prixParWh(x));
  return `Le ${nom(v)} est vendu ${h.eur(v.prix)}${v.prixMax ? ` en version d’entrée, jusqu’à ${h.eur(v.prixMax)} selon l’équipement` : ''} sur le site de ${MARQUES[v.marqueId]?.nom ?? v.marque}, prix lu le ${h.date(v.lu)}. Il porte un moteur ${v.moteur.nom} placé ${pos}${v.moteur.coupleNm ? `, annoncé à ${h.num(v.moteur.coupleNm)} Nm de couple` : ''}, et une batterie de ${h.num(v.wh)} Wh${v.whMax ? ` (jusqu’à ${h.num(v.whMax)} Wh en option)` : ''}. Avec la règle que nous appliquons à tous les vélos du site, cette batterie donne environ ${h.num(est)} km en usage mixte, ${ecart}. ${v.poidsKg ? `Il pèse ${h.num(v.poidsKg, v.poidsKg % 1 ? 1 : 0)} kg d’après la marque. ` : 'La marque ne publie pas son poids sur la page lue. '}Rapporté à sa batterie, il coûte ${h.eur(prixParWh(v), 2)} le wattheure, ${r <= VELOS.length / 3 ? 'parmi les moins chers' : r > (2 * VELOS.length) / 3 ? 'parmi les plus chers' : 'dans la moyenne'} de nos ${VELOS.length} fiches. ${st === 'vae' ? `Avec ${h.R.vae.puissance_max_w} W et une assistance coupée à ${h.R.vae.vitesse_coupure_kmh} km/h, c’est un VAE : ni carte grise ni assurance obligatoire.` : `Son assistance va jusqu’à ${v.vitesseKmh} km/h : c’est un speed bike, donc un cyclomoteur à immatriculer et à assurer.`}`;
}
function resumeEn(h: Helpers, v: Velo): string {
  const a = v.autonomie, un = !!a && a[0] === a[1], est = autonomie(v.wh, 2), st = statut(v.puissanceW, v.vitesseKmh, false);
  const pos = { pedalier: 'mid-drive', roue_ar: 'rear-hub', roue_av: 'front-hub', moyeu: 'hub' }[v.moteur.position];
  const ecart = a ? (est < a[0] ? `below the ${un ? `up to ${h.num(a[1])} km` : `${h.num(a[0])} to ${h.num(a[1])} km range`} ${v.marque} quotes, because our rule counts average assistance rather than the most economical mode` : est > a[1] ? `above the quoted ${un ? `up to ${h.num(a[1])}` : `${h.num(a[0])} to ${h.num(a[1])}`} km: the brand counts cautiously` : `within the ${un ? `up to ${h.num(a[1])} km` : `${h.num(a[0])} to ${h.num(a[1])} km range`} ${v.marque} quotes`) : `as ${v.marque} publishes no range figure on the page we read`;
  const r = rang(v, (x) => prixParWh(x));
  return `The ${nom(v)} sells for ${h.eur(v.prix)}${v.prixMax ? ` in its entry version, up to ${h.eur(v.prixMax)} depending on equipment` : ''} on ${MARQUES[v.marqueId]?.nom ?? v.marque}’s French website, price read on ${h.date(v.lu)}. It has a ${pos} ${v.moteur.nom} motor${v.moteur.coupleNm ? ` rated at ${h.num(v.moteur.coupleNm)} Nm of torque` : ''} and a ${h.num(v.wh)} Wh battery${v.whMax ? ` (up to ${h.num(v.whMax)} Wh as an option)` : ''}. Using the rule we apply to every bike on the site, that battery gives about ${h.num(est)} km in mixed use, ${ecart}. ${v.poidsKg ? `It weighs ${h.num(v.poidsKg, v.poidsKg % 1 ? 1 : 0)} kg according to the brand. ` : 'The brand does not publish its weight on the page we read. '}Measured against its battery, it costs ${h.eur(prixParWh(v), 2)} per watt-hour, ${r <= VELOS.length / 3 ? 'among the cheapest' : r > (2 * VELOS.length) / 3 ? 'among the most expensive' : 'around the middle'} of our ${VELOS.length} sheets. ${st === 'vae' ? `With ${h.R.vae.puissance_max_w} W and assistance cut at ${h.R.vae.vitesse_coupure_kmh} km/h, it is a legal e-bike in France: no registration and no compulsory insurance.` : `Its assistance goes up to ${v.vitesseKmh} km/h: it is a speed pedelec, so a moped that must be registered and insured.`}`;
}
function corps(h: Helpers, v: Velo, fr: boolean): string {
  const voisins = memesCat(v).slice(0, 5).map((x) => x.id);
  const T = (a: string, b: string) => (fr ? a : b);
  return `<h2>${T(`${nom(v)} : les chiffres de la fiche`, `${nom(v)}: the figures on the sheet`)}</h2><p>${fr ? resumeFr(h, v) : resumeEn(h, v)}</p>`
    + `<h2>${T(`${nom(v)} face aux vélos du même usage`, `${nom(v)} against bikes for the same use`)}</h2>${h.tableVelos([v.id, ...voisins])}`
    + `<p>${T(`Le tableau garde les fiches qui partagent au moins un usage avec le ${nom(v)}. Pour comparer deux vélos écart par écart, utilisez le ${h.a('comparatif-velo-electrique', 'comparatif')} ; la gamme complète et ses prix sont sur le <a href="${MARQUES[v.marqueId]?.url}" target="_blank" rel="nofollow noopener noreferrer">site de ${MARQUES[v.marqueId]?.nom ?? v.marque}</a>.`, `The table keeps the sheets that share at least one use with the ${nom(v)}. To compare two bikes point by point, use the ${h.a('comparatif-velo-electrique', 'comparison')}; the full range and its prices are on ${`<a href="${MARQUES[v.marqueId]?.url}" target="_blank" rel="nofollow noopener noreferrer">${MARQUES[v.marqueId]?.nom ?? v.marque}’s website</a>`}.`)}</p>`;
}
export function fiche(id: string, order: number): PageDef {
  const v = velo(id), f = F[id];
  if (!f || !v.chemin) throw new Error(`Fiche incomplète : ${id}`);
  return defineGuide({
    id, group: 'modele', order, mini: 'autonomie', tool: 'mini', outil: { velo: v.n }, verrou: ['velo'], velos: [id],
    miniHref: 'comparatif-velo-electrique',
    related: f.related, sources: ['sp_immat'],
    fr: { slug: v.chemin.fr.split('/')[2], nav: nom(v), card: `${h0(v, true)}`, title: f.fr.title, description: f.fr.description, h1: f.fr.h1, intro: f.fr.intro, resume: () => v.note.fr, faqs: () => f.fr.faqs, body: (h) => corps(h, v, true) },
    en: { slug: v.chemin.en.split('/')[2], nav: nom(v), card: `${h0(v, false)}`, title: f.en.title, description: f.en.description, h1: f.en.h1, intro: f.en.intro, resume: () => v.note.en, faqs: () => f.en.faqs, body: (h) => corps(h, v, false) },
  });
}
/** Ligne de carte : type, batterie, prix (texte court, sans chiffre inventé). */
function h0(v: Velo, fr: boolean) {
  const cat: Record<string, [string, string]> = { ville: ['Vélo de ville', 'City bike'], trekking: ['Polyvalent', 'All-rounder'], vtt: ['VTT', 'Mountain bike'], cargo: ['Cargo', 'Cargo bike'], pliant: ['Pliant', 'Folding bike'], fatbike: ['Fatbike', 'Fat bike'], speed: ['Speed bike', 'Speed pedelec'], route: ['Route', 'Road bike'] };
  const c = cat[v.categories[0]] ?? ['Vélo', 'Bike'];
  return fr ? `${c[0]}, batterie de ${v.wh} Wh, prix de la marque et autonomie recalculée.` : `${c[1]}, ${v.wh} Wh battery, brand list price and recalculated range.`;
}
