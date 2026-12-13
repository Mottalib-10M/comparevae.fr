/** Duel écrit, en français seulement : deux vélos du même usage. Le verdict, le tableau et « pour qui » sont calculés sur la
 *  page (lib/duel.ts) ; ici, le texte propre à la paire. Fichier ignoré par le registre (préfixe « _ »). */
import { defineGuide, type Helpers, type PageDef, type PageText } from '../lib/guide-types';
import { velo, type Velo } from '../lib/engine';
type Raisons = [string | null, string | null];
type Texte = Omit<PageText, 'nav' | 'card' | 'resume' | 'body' | 'faqs' | 'intro'> & { intro: string; resume: (h: Helpers, a: Velo, b: Velo) => string; faqs: (h: Helpers, a: Velo, b: Velo) => PageText['faqs'] extends (h: Helpers) => infer R ? R : never; body: (h: Helpers, a: Velo, b: Velo) => string };
export function duel(id: string, order: number, velos: [string, string], noms: [string, string], related: string[], t: Texte & { raisons?: Raisons }): PageDef {
  const [a, b] = velos.map(velo), { raisons, ...texte } = t;
  return defineGuide({ id, group: 'duel', order, velos, noms, raisons, related, sources: ['sp_immat'], en: null,
    fr: { ...texte, nav: `${noms[0]} ou ${noms[1]}`, card: 'Deux vélos face à face : prix, autonomie, poids, moteur.', resume: (h) => t.resume(h, a, b), faqs: (h) => t.faqs(h, a, b), body: (h) => t.body(h, a, b) } });
}
