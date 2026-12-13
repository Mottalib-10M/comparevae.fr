/** Page d'une marque, en français seulement : ses vélos du catalogue en cartes, puis sa gamme lue sur son site (gammes.json).
 *  Le texte est propre à chaque marque. Fichier ignoré par le registre (préfixe « _ »). */
import { defineGuide, type Helpers, type PageDef, type PageText } from '../lib/guide-types';
import { parMarque } from '../lib/engine';
import G from '../data/gammes.json';
type Ligne = [string, string, number, number | null, boolean, string | null];
export const gamme = (m: 'btwin' | 'moustache' | 'o2feel') => G[m] as unknown as Ligne[];
/** Tableau de la gamme, du moins cher au plus cher. */
export const tableGamme = (h: Helpers, m: 'btwin' | 'moustache' | 'o2feel', source: string, nom: string) => h.table(['Modèle', 'Cadre', 'Usage', 'Prix'],
  gamme(m).slice().sort((a, b) => a[2] - b[2]).map(([n, u, p, t, des, c]) => [n, c ?? 'non précisé', u, `${des ? 'dès ' : ''}${h.eur(p)}${t ? ` (offre, tarif ${h.eur(t)})` : ''}`]),
  `Prix lus sur ${h.src(source, nom)} le ${h.date(G.lu)}`, ['l', 'l', 'l', 'r']);
export function marque(id: string, order: number, m: string, related: string[], sources: string[], prix: number, t: PageText & { visible: (h: Helpers) => string; avant?: PageDef['avant'] }): PageDef {
  const { visible, avant, ...fr } = t;
  return defineGuide({ id, group: 'catalogue', order: order + 10, lienOutil: { id: 'prime-velo-electrique', q: `prix=${prix}&type=1`, fr: 'Calculer l’aide de ma ville', en: 'Work out my city’s grant' }, velos: parMarque(m).map((v) => v.id), related, sources, visible, avant, basDirect: true, fr, en: null });
}
