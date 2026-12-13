/**
 * Fiche d'un vélo : une page par modèle, texte choisi par la donnée (MASTERFACTORY §6.4, règle 2) et note écrite à la
 * main pour chaque vélo (velos.json, `note`). Fichier ignoré par le registre (préfixe « _ »).
 */
import { defineGuide, type PageDef } from '../lib/guide-types';
import { velo, nomVelo, type Velo } from '../lib/engine';
import { type as typeVelo } from '../lib/duel';
import FICHES from '../data/fiches.json';
type Txt = { title: string; description: string; h1: string; intro: string; faqs: Array<{ q: string; a: string }> };
const F = FICHES as unknown as Record<string, { fr: Txt; en?: Txt; related: string[] }>;
const nom = nomVelo;

export function fiche(id: string, order: number): PageDef {
  const v = velo(id), f = F[id];
  if (!f || !v.chemin || !v.note || !!f.en !== !!v.chemin.en) throw new Error(`Fiche incomplète : ${id}`);
  return defineGuide({
    id, group: 'modele', order, velos: [id],
    related: f.related, sources: ['sp_immat'],
    fr: { slug: v.chemin.fr.split('/')[2], nav: nom(v), card: `${h0(v, true)}`, title: f.fr.title, description: f.fr.description, h1: f.fr.h1, intro: f.fr.intro, resume: () => v.note!.fr, faqs: () => f.fr.faqs, body: () => '' },
    en: !f.en || !v.chemin.en ? null : { slug: v.chemin.en.split('/')[2], nav: nom(v), card: `${h0(v, false)}`, title: f.en.title, description: f.en.description, h1: f.en.h1, intro: f.en.intro, resume: () => v.note!.en!, faqs: () => f.en!.faqs, body: () => '' },
  });
}
/** Ligne de carte : type, batterie, prix (texte court, sans chiffre inventé). */
const h0 = (v: Velo, fr: boolean) => { const l = fr ? 'fr' : 'en', b = v.wh === null ? '' : fr ? `, batterie de ${v.wh} Wh` : `, ${v.wh} Wh battery`; return `${typeVelo(v, l)}${b}, ${fr ? 'prix de la marque, points forts et faibles.' : 'brand list price, strengths and weaknesses.'}`; };
