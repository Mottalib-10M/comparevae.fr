/**
 * Fiche d'un vélo : une page par modèle, texte choisi par la donnée (MASTERFACTORY §6.4, règle 2) et note écrite à la
 * main pour chaque vélo (velos.json, `note`). Fichier ignoré par le registre (préfixe « _ »).
 */
import { defineGuide, type PageDef, type Helpers } from '../lib/guide-types';
import { velo, VELOS, autonomie, avecWh, nomVelo, prixParWh, statut, MARQUES, type Velo, type VeloWh } from '../lib/engine';
import { proches, type as typeVelo } from '../lib/duel';
import FICHES from '../data/fiches.json';
type Txt = { title: string; description: string; h1: string; intro: string; faqs: Array<{ q: string; a: string }> };
const F = FICHES as unknown as Record<string, { fr: Txt; en?: Txt; related: string[] }>;
const nom = nomVelo;
const memesCat = (v: Velo) => VELOS.filter((x) => x.id !== v.id && x.categories.some((c) => v.categories.includes(c)));

/** Lecture de l'autonomie et du prix au wattheure : texte choisi par la donnée (§6.4). */
function lecture(h: Helpers, v: Velo, fr: boolean): string {
  const T = (a: string, b: string) => (fr ? a : b), a = v.autonomie, un = !!a && a[0] === a[1];
  if (v.wh === null) return T(`${v.marque} ne publie pas la capacité de la batterie sur la page lue${a ? `, seulement une autonomie (${h.annonce(v.id)})` : ''}. Sans wattheures, aucune comparaison honnête n’est possible : demandez la capacité au vendeur, elle est gravée sur la batterie.`, `${v.marque} does not publish battery capacity on the page we read${a ? `, only a range (${h.annonce(v.id)})` : ''}. Without watt-hours no fair comparison is possible: ask the seller, the capacity is marked on the battery.`);
  const w = v as VeloWh, est = autonomie(w.wh, 2), tri = avecWh(VELOS).sort((x, y) => prixParWh(x) - prixParWh(y)), r = tri.findIndex((x) => x.id === v.id) + 1;
  const dit = a ? (un ? T(`jusqu’à ${h.num(a[1])} km`, `up to ${h.num(a[1])} km`) : T(`${h.num(a[0])} à ${h.num(a[1])} km`, `${h.num(a[0])} to ${h.num(a[1])} km`)) : '';
  const ecart = !a ? T(`${v.marque} ne publiant pas d’autonomie chiffrée sur la page lue`, `as ${v.marque} publishes no range figure on the page we read`)
    : est < a[0] ? T(`moins que l’annonce de ${v.marque} (${dit}), parce que notre règle compte une assistance moyenne et non le mode le plus économe`, `less than ${v.marque} quotes (${dit}), because our rule counts average assistance rather than the most economical mode`)
    : est > a[1] ? T(`plus que l’annonce de la marque (${dit}), qui compte prudemment`, `more than the brand quotes (${dit}), which counts cautiously`)
    : T(`dans la fourchette annoncée par ${v.marque} (${dit})`, `within the range ${v.marque} quotes (${dit})`);
  return T(`Avec la règle appliquée à tous les vélos du site, sa batterie de ${h.num(w.wh)} Wh donne environ ${h.num(est)} km en usage mixte, ${ecart}. Rapporté à sa batterie, il coûte ${h.eur(prixParWh(w), 2)} le wattheure : ${r}${r === 1 ? 'er' : 'e'} sur ${tri.length}, du moins cher au plus cher.`, `Using the rule applied to every bike on the site, its ${h.num(w.wh)} Wh battery gives about ${h.num(est)} km in mixed use, ${ecart}. Measured against its battery, it costs ${h.eur(prixParWh(w), 2)} per watt-hour: number ${r} of ${tri.length}, cheapest first.`)
    + (statut(v.puissanceW, v.vitesseKmh, false) === 'vae' ? '' : T(` Son assistance va jusqu’à ${v.vitesseKmh} km/h : c’est un speed bike, donc un cyclomoteur à immatriculer et à assurer.`, ` Its assistance goes up to ${v.vitesseKmh} km/h: it is a speed pedelec, so a moped that must be registered and insured.`));
}
function corps(h: Helpers, v: Velo, fr: boolean): string {
  const T = (a: string, b: string) => (fr ? a : b);
  return `<h2>${T(`${nom(v)} : autonomie et prix au wattheure`, `${nom(v)}: range and price per watt-hour`)}</h2><p>${lecture(h, v, fr)}</p>`
    + `<h2>${T(`${nom(v)} face aux vélos du même usage`, `${nom(v)} against bikes for the same use`)}</h2>${h.tableVelos([v.id, ...proches(v, memesCat(v), 5).map((x) => x.id)])}`
    + `<p>${T(`La gamme complète et ses prix sont sur le <a href="${MARQUES[v.marqueId].url}" target="_blank" rel="nofollow noopener noreferrer">site de ${MARQUES[v.marqueId].nom}</a>.`, `The full range and its prices are on <a href="${MARQUES[v.marqueId].url}" target="_blank" rel="nofollow noopener noreferrer">${MARQUES[v.marqueId].nom}’s website</a>.`)}</p>`;
}
export function fiche(id: string, order: number): PageDef {
  const v = velo(id), f = F[id];
  if (!f || !v.chemin || !v.note || !!f.en !== !!v.chemin.en) throw new Error(`Fiche incomplète : ${id}`);
  return defineGuide({
    id, group: 'modele', order, velos: [id],
    related: f.related, sources: ['sp_immat'],
    fr: { slug: v.chemin.fr.split('/')[2], nav: nom(v), card: `${h0(v, true)}`, title: f.fr.title, description: f.fr.description, h1: f.fr.h1, intro: f.fr.intro, resume: () => v.note!.fr, faqs: () => f.fr.faqs, body: (h) => corps(h, v, true) },
    en: !f.en || !v.chemin.en ? null : { slug: v.chemin.en.split('/')[2], nav: nom(v), card: `${h0(v, false)}`, title: f.en.title, description: f.en.description, h1: f.en.h1, intro: f.en.intro, resume: () => v.note!.en!, faqs: () => f.en!.faqs, body: (h) => corps(h, v, false) },
  });
}
/** Ligne de carte : type, batterie, prix (texte court, sans chiffre inventé). */
const h0 = (v: Velo, fr: boolean) => { const l = fr ? 'fr' : 'en', b = v.wh === null ? '' : fr ? `, batterie de ${v.wh} Wh` : `, ${v.wh} Wh battery`; return `${typeVelo(v, l)}${b}, ${fr ? 'prix de la marque, points forts et faibles.' : 'brand list price, strengths and weaknesses.'}`; };
