/** Duel de deux vélos : tableau, écarts et verdict tirés des chiffres. La même fonction sert aux duels écrits (build) et à
 *  l'outil « faire son propre duel » (navigateur). Valeur absente = « non publié » et critère non tranché. */
import { autoVelo, nomVelo, tarif, type Velo } from './engine/velos';
import { passeTrain } from './engine/regles';
import { formatMoney, formatNumber } from './format';
type L = 'fr' | 'en';
const T = (l: L, fr: string, en: string) => (l === 'en' ? en : fr);
const eur = (n: number, l: L) => formatMoney(n, 0, l), num = (n: number, l: L, d = 0) => formatNumber(n, d, l);
export const kg = (v: Velo, l: L) => (v.poidsKg ? `${num(v.poidsKg, l, v.poidsKg % 1 ? 1 : 0)} kg` : null);
export const annonce = (v: Velo, l: L) => (v.autonomie ? (v.autonomie[0] === v.autonomie[1] ? `${T(l, 'jusqu’à', 'up to')} ${num(v.autonomie[1], l)} km` : `${num(v.autonomie[0], l)} ${T(l, 'à', 'to')} ${num(v.autonomie[1], l)} km`) : null);
export const position = (v: Velo, l: L) => ({ pedalier: T(l, 'au pédalier', 'mid-drive'), roue_ar: T(l, 'roue arrière', 'rear hub'), roue_av: T(l, 'roue avant', 'front hub'), moyeu: T(l, 'moyeu de roue', 'wheel hub') })[v.moteur.position];
/** Le vélo plié entre-t-il dans la limite SNCF du bagage gratuit ? */
export const trainPlie = (v: Velo, l: L) => (!v.plie ? T(l, 'à mesurer : cotes non publiées', 'measure it: size not published') : passeTrain(v.plie.fr) ? T(l, 'oui', 'yes') : T(l, 'non, trop grand', 'no, too big'));
export const NP = (l: L) => T(l, 'non publié', 'not published');
const NPF = (l: L) => T(l, 'non publiée', 'not published');

export const TYPES: Record<string, [string, string]> = { ville: ['Ville', 'City'], trekking: ['Polyvalent', 'All-rounder'], vtt: ['VTT', 'Mountain'], cargo: ['Cargo', 'Cargo'], pliant: ['Pliant', 'Folding'], fatbike: ['Fatbike', 'Fat bike'], speed: ['45 km/h', '45 km/h'], route: ['Route, gravel', 'Road, gravel'] };
export const type = (v: Velo, l: L) => TYPES[v.categories[0]][l === 'en' ? 1 : 0];

/** Cadre en clair : forme sur la photo, hauteur à enjamber si elle est connue, version à cadre bas s'il y en a une. */
export const cadre = (v: Velo, l: L) => ({ bas: T(l, 'Cadre bas', 'Step-through frame'), trapeze: T(l, 'Cadre trapèze', 'Trapeze frame'), haut: T(l, 'Cadre haut', 'High frame'), pliant: T(l, 'Cadre pliant', 'Folding frame') })[v.cadre]
  + (v.enjambement ? T(l, `, ${num(v.enjambement, l, v.enjambement % 1 ? 1 : 0)} cm à enjamber`, `, ${num(v.enjambement, l, v.enjambement % 1 ? 1 : 0)} cm step-over`) : '') + (v.cadreBas && v.cadre !== 'bas' ? T(l, ' ; existe en cadre bas', '; also step-through') : '');
/** Enfants transportés par un cargo, ou l'aveu que la marque ne donne pas de nombre ; null pour les autres vélos. */
export const enfants = (v: Velo, l: L) => (!v.categories.includes('cargo') ? null : v.enfants ? T(l, `Jusqu’à ${v.enfants.n} enfants ${v.enfants.fr}`, `Up to ${v.enfants.n} children ${v.enfants.en}`) : T(l, 'Nombre d’enfants non précisé par la marque', 'Number of children not stated by the brand'));
/** Fiche complète d'un vélo, ligne par ligne : fiche, panneau du catalogue et tableau des duels lisent la même liste. */
export function lignes(v: Velo, l: L): Array<[string, string]> {
  const est = autoVelo(v), eco = autoVelo(v, 1), fort = autoVelo(v, 3);
  return [
    [v.vendeur ? T(l, 'Prix chez un revendeur', 'Dealer price') : T(l, 'Prix public', 'List price'), v.tarif ? `${eur(v.tarif, l)} ; ${T(l, 'en offre à', 'on offer at')} ${eur(v.prix, l)}` : v.prixMax && v.prixMax > v.prix ? `${eur(v.prix, l)} ${T(l, 'à', 'to')} ${eur(v.prixMax, l)}` : eur(v.prix, l)],
    ...(v.prixBas ? [[T(l, 'Prix en cadre bas', 'Step-through price'), eur(v.prixBas, l)] as [string, string]] : []),
    [T(l, 'Batterie', 'Battery'), v.wh === null ? NPF(l) : v.whMax && v.whMax > v.wh ? `${num(v.wh, l)} ${T(l, 'à', 'to')} ${num(v.whMax, l)} Wh` : `${num(v.wh, l)} Wh`],
    [T(l, 'Autonomie estimée, mode mixte', 'Estimated range, mixed mode'), est === null ? T(l, 'non calculée', 'not worked out') : `${num(est, l)} km`],
    [T(l, 'Du mode fort au mode éco', 'From high to eco mode'), eco === null || fort === null ? T(l, 'non calculée', 'not worked out') : `${num(fort, l)} ${T(l, 'à', 'to')} ${num(eco, l)} km`],
    [T(l, 'Autonomie annoncée', 'Range quoted'), annonce(v, l) ?? NPF(l)],
    [T(l, 'Poids', 'Weight'), kg(v, l) ?? NP(l)],
    [T(l, 'Moteur', 'Motor'), `${v.moteur.nom}, ${position(v, l)}`],
    [T(l, 'Couple du moteur', 'Motor torque'), v.moteur.coupleNm ? `${num(v.moteur.coupleNm, l)} Nm` : NP(l)],
    ...(enfants(v, l) ? [[T(l, 'Enfants', 'Children'), v.enfants ? T(l, `jusqu’à ${v.enfants.n}, ${v.enfants.fr}`, `up to ${v.enfants.n}, ${v.enfants.en}`) : T(l, 'nombre non précisé par la marque', 'number not stated by the brand')] as [string, string]] : []),
    [T(l, 'Cadre bas', 'Step-through frame'), v.prixBas ? T(l, `oui, à ${eur(v.prixBas, l)} ; non à ${eur(v.prix, l)}`, `yes, at ${eur(v.prixBas, l)}; not at ${eur(v.prix, l)}`) : v.cadreBas ? T(l, 'oui', 'yes') : v.cadre === 'trapeze' ? T(l, 'non, trapèze', 'no, trapeze') : T(l, 'non', 'no')],
    ...(v.cadreBas || v.enjambement ? [[T(l, 'Hauteur à enjamber', 'Step-over height'), v.enjambement ? `${num(v.enjambement, l, v.enjambement % 1 ? 1 : 0)} cm` : T(l, 'non relevée, à essayer en magasin', 'not recorded, try it in a shop')] as [string, string]] : []),
    ...(v.categories.includes('pliant') ? [[T(l, 'Bagage gratuit en TGV INOUI', 'Free luggage on TGV INOUI'), trainPlie(v, l)] as [string, string]] : []),
    ...(v.categories.includes('pliant') ? [[T(l, 'Dimensions plié', 'Folded size'), v.plie ? v.plie[l] : NPF(l)] as [string, string]] : []),
    [T(l, 'Catégorie légale', 'Legal category'), v.vitesseKmh > 25 ? T(l, 'cyclomoteur, 45 km/h', 'moped, 45 km/h') : T(l, 'vélo (VAE), 25 km/h', 'bicycle, 25 km/h')],
  ];
}
/** Lignes du tableau d'un duel : libellé, puis la valeur de chaque vélo (deux ou trois). */
export function tableau(vs: Velo[], l: L): Array<[string, string[]]> {
  const ls = vs.map((v) => new Map(lignes(v, l)));
  return [...new Set(ls.flatMap((m) => [...m.keys()]))].map((k) => [k, ls.map((m, i) => m.get(k) ?? (k === T(l, 'Prix en cadre bas', 'Step-through price') ? (vs[i].cadreBas ? eur(vs[i].prix, l) : T(l, 'pas de cadre bas', 'no step-through')) : '–'))]);
}

type Crit = { id: 'prix' | 'autonomie' | 'poids' | 'couple'; v: (x: Velo) => number | null; petit: boolean; /** Écart relatif sous lequel on ne tranche pas. */ min: number };
const CRIT: Crit[] = [
  { id: 'prix', v: tarif, petit: true, min: 0.03 },
  { id: 'autonomie', v: (x) => autoVelo(x), petit: false, min: 0.15 },
  { id: 'poids', v: (x) => x.poidsKg, petit: true, min: 0.05 },
  { id: 'couple', v: (x) => x.moteur.coupleNm, petit: false, min: 0.15 },
];
export interface Point { id: Crit['id']; titre: string; gagnant: Velo | null; detail: string }
/** Les quatre critères du duel : qui est devant le suivant et de combien ; `gagnant` null = écart trop faible ou valeur non publiée. */
export function points(vs: Velo[], l: L): Point[] {
  const titres = { prix: vs.some((v) => v.tarif) ? T(l, 'Moins cher hors promotion', 'Cheaper without the offer') : T(l, 'Moins cher', 'Cheaper'), autonomie: T(l, 'Va plus loin', 'Goes further'), poids: T(l, 'Plus léger', 'Lighter'), couple: T(l, 'Plus fort en côte', 'Stronger uphill') };
  const f = { prix: (n: number) => eur(n, l), autonomie: (n: number) => `${num(n, l)} km`, poids: (n: number) => `${num(n, l, 1)} kg`, couple: (n: number) => `${num(n, l)} Nm` };
  return CRIT.map((c) => {
    const titre = titres[c.id], muet = vs.find((v) => c.v(v) === null);
    if (muet && c.id === 'autonomie') return { id: c.id, titre, gagnant: null, detail: T(l, `batterie non publiée pour ${nomVelo(muet)} : estimation impossible`, `battery not published for ${nomVelo(muet)}: no estimate possible`) };
    if (muet) return { id: c.id, titre, gagnant: null, detail: T(l, `non publié pour ${nomVelo(muet)}`, `not published for ${nomVelo(muet)}`) };
    const [g, ...reste] = [...vs].sort((x, y) => (c.petit ? 1 : -1) * (c.v(x)! - c.v(y)!)), w = c.v(g)!, p = c.v(reste[0])!;
    const autres = (mot: string) => reste.map((v) => f[c.id](c.v(v)!)).join(` ${mot} `);
    if (Math.abs(w - p) / Math.max(w, p) < c.min) return { id: c.id, titre, gagnant: null, detail: f[c.id](w) === f[c.id](p) ? T(l, `à égalité, ${f[c.id](w)}`, `level, ${f[c.id](w)}`) : T(l, `presque pareil, ${f[c.id](w)} et ${f[c.id](p)}`, `nearly the same, ${f[c.id](w)} and ${f[c.id](p)}`) };
    return { id: c.id, titre, gagnant: g, detail: T(l, `${f[c.id](w)} contre ${autres('et')}`, `${f[c.id](w)} against ${autres('and')}`) + (c.id === 'prix' && vs.some((v) => v.tarif) ? T(l, ', au tarif normal', ', at normal list price') : '') };
  });
}
/** Verdict en une phrase : les critères gagnés par chaque vélo, jamais une note. */
/** Prix des versions à cadre bas, quand l'une d'elles coûte plus cher que le prix affiché : le verdict peut s'inverser. */
const enCadreBas = (vs: Velo[], l: L) => (!vs.some((v) => v.prixBas) ? '' : T(l, ` En cadre bas : ${vs.map((v) => `${v.nomBas ?? nomVelo(v)} ${v.cadreBas ? eur(v.prixBas ?? v.prix, l) : 'n’existe pas'}`).join(', ')}.`, ` Step-through: ${vs.map((v) => `${v.nomBas ?? nomVelo(v)} ${v.cadreBas ? eur(v.prixBas ?? v.prix, l) : 'not available'}`).join(', ')}.`));
export const verdict = (vs: Velo[], l: L): string => verdictChiffres(vs, l) + enCadreBas(vs, l);
function verdictChiffres(vs: Velo[], l: L): string {
  const ps = points(vs, l), de = (v: Velo) => ps.filter((p) => p.gagnant === v), dp = l === 'fr' ? ' :' : ':';
  const liste = (v: Velo) => de(v).map((p) => p.titre.toLowerCase()).join(', ');
  const g = vs.filter((v) => de(v).length).sort((x, y) => de(y).length - de(x).length);
  if (!g.length) return T(l, 'Presque pareils sur les quatre critères : choisissez à l’essai.', 'None of the four points separates them: decide on a test ride.');
  if (g.length === 1) return T(l, `${nomVelo(g[0])} passe devant partout où les chiffres tranchent : ${liste(g[0])}.`, `${nomVelo(g[0])} leads wherever the figures decide: ${liste(g[0])}.`);
  return g.map((v) => `${nomVelo(v)}${dp} ${liste(v)}.`).join(' ');
}
/** Un conseil demande un écart net (CRIT.min) et un niveau qui le rend vrai : 23 kg ne se montent pas à l'étage, 60 km ne
 *  dispensent pas de recharger souvent, 45 Nm ne suffisent pas en côte chargé. */
const NIVEAU: Record<Crit['id'], (x: number) => boolean> = { prix: () => true, autonomie: (x) => x >= 80, poids: (x) => x <= 20, couple: (x) => x >= 65 };
const POUR: Record<Crit['id'], [string, string]> = { prix: ['le prix d’achat passe en premier', 'the purchase price comes first'], autonomie: ['vous voulez recharger moins souvent', 'you want to charge less often'], poids: ['vous devez le porter ou le monter chez vous', 'you have to lift or carry it'], couple: ['il y a des côtes ou une charge sur votre trajet', 'there are hills or a load on your route'] };
/** « Pour qui » : chaque vélo avec les besoins que servent ses points forts (outil « faire son propre duel ») ; dans un duel
 *  écrit, `raisons` : une phrase par vélo, écrite à la main pour la paire. */
export function pourQui(vs: Velo[], l: L, raisons: Array<string | null> = []): Array<[Velo, string]> {
  const ps = points(vs, l), i = l === 'en' ? 1 : 0;
  return vs.map((v, n) => {
    if (raisons[n]) return [v, raisons[n]!];
    const r = ps.filter((p) => p.gagnant === v && NIVEAU[p.id](CRIT.find((c) => c.id === p.id)!.v(v)!)).map((p) => POUR[p.id][i]);
    return [v, r.length ? `${T(l, 'si', 'if')} ${r.length > 1 ? `${r.slice(0, -1).join(', ')} ${T(l, 'et', 'and')} ${r[r.length - 1]}` : r[0]}`.replace(/\bsi il /, 's’il ') : T(l, 'aucun de ces quatre chiffres ne suffit à le conseiller ; l’essai, le service et l’équipement décident', 'none of these four figures is enough to recommend it; a test ride, service and equipment decide')];
  });
}
/** Points forts et faibles d'un vélo : sa place parmi les vélos qui partagent son premier usage (premier et dernier tiers). */
export function fortsFaibles(v: Velo, tous: Velo[], l: L): { forts: string[]; faibles: string[]; n: number } {
  const pairs = tous.filter((x) => x.categories.includes(v.categories[0])), forts: string[] = [], faibles: string[] = [];
  const noms: Record<Crit['id'], [string, string, (n: number) => string]> = { prix: [T(l, 'Prix', 'Price'), '', (n) => eur(n, l)], autonomie: [T(l, 'Autonomie estimée', 'Estimated range'), '', (n) => `${num(n, l)} km`], poids: [T(l, 'Poids', 'Weight'), '', (n) => `${num(n, l, n % 1 ? 1 : 0)} kg`], couple: [T(l, 'Couple du moteur', 'Motor torque'), '', (n) => `${num(n, l)} Nm`] };
  for (const c of CRIT) {
    const w = c.v(v); if (w === null) continue;
    const xs = pairs.map(c.v).filter((x): x is number => x !== null), n = xs.length; if (n < 5) continue; // un rang sur trois vélos ne dit rien
    const rang = 1 + xs.filter((x) => (c.petit ? x < w : x > w)).length, t = `${noms[c.id][0]}${l === 'fr' ? ' :' : ':'} ${noms[c.id][2](w)}, ${T(l, `${rang}${rang === 1 ? 'er' : 'e'} sur ${n}`, `no. ${rang} of ${n}`)}`;
    if (rang <= Math.ceil(n / 3)) forts.push(t); else if (rang > n - Math.ceil(n / 3)) faibles.push(t);
  }
  return { forts, faibles, n: pairs.length };
}
/** Les vélos les plus proches : même premier usage, puis prix voisin. */
export const proches = (v: Velo, tous: Velo[], n = 4) => tous.filter((x) => x.id !== v.id).sort((a, b) => Number(b.categories.includes(v.categories[0])) - Number(a.categories.includes(v.categories[0])) || Math.abs(a.prix - v.prix) - Math.abs(b.prix - v.prix)).slice(0, n);
