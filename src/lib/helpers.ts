/** Fabrique les outils d'écriture (`Helpers`) passés au corps de chaque page. */
import { route, ROUTES, type Locale } from '../i18n/routes';
import { P } from './engine/params';
import * as M from './engine/index';
import type { Helpers } from './guide-types';
import { formatMoney, formatNumber, formatDecimal, displayDate } from './format';
import { LANG_TAGS } from '../data/site-config';

const esc = (s: string | number) => String(s).replace(/&(?!(?:[a-z]+|#\d+);)/g, '&amp;').replace(/</g, '&lt;');

export function helpers(lang: Locale): Helpers {
  const fr = lang === 'fr';
  const T = (a: string, b: string) => (fr ? a : b);
  const d = (iso: string) => displayDate(iso, LANG_TAGS[lang]);
  const num = (n: number, dec = 0) => formatNumber(n, dec, lang);
  const eur = (n: number, dec = 0) => formatMoney(n, dec, lang);
  const src = (key: string, text?: string) => { const s = P.sources[key]; if (!s) throw new Error(`Source inconnue : ${key}`); return `<a href="${s.url}" target="_blank" rel="nofollow noopener noreferrer">${text ?? s.label[lang]}</a>`; };
  const a = (id: string, text: string) => {
    if (ROUTES.some((r) => r.id === id && r.paths[lang])) return `<a href="${route(id, lang)}">${text}</a>`;
    const v = M.VELOS.find((x) => x.id === id);
    return v ? `<a href="${M.lienVelo(v, lang)}">${text}</a>` : text;
  };
  const table: Helpers['table'] = (headers, rows, caption, align = []) => {
    const al = (i: number) => (align[i] === 'r' ? 'text-right' : 'text-left');
    return `<div class="not-prose my-6 overflow-x-auto"><table class="w-full text-sm">${caption ? `<caption class="mb-2 text-left text-sm text-navy-800">${caption}</caption>` : ''}<thead><tr>${headers.map((h, i) => `<th scope="col" class="border-b-2 border-bleu bg-navy-50 px-3 py-2 font-semibold text-navy-900 ${al(i)}">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r, ri) => `<tr class="${ri % 2 ? 'bg-navy-50/60' : ''}">${r.map((c, i) => `<td class="tabular-nums border-b border-navy-100 px-3 py-2 text-navy-800 ${al(i)}">${typeof c === 'number' ? esc(num(c)) : c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  };
  const auto = (id: string, mode = 2) => { const x = M.autoVelo(M.velo(id), mode); return x === null ? T('non calculée', 'not worked out') : `${num(x)} km`; };
  const annonce = (id: string) => { const v = M.velo(id); return v.autonomie ? (v.autonomie[0] === v.autonomie[1] ? `${T('jusqu’à', 'up to')} ${num(v.autonomie[1])} km` : `${num(v.autonomie[0])} ${T('à', 'to')} ${num(v.autonomie[1])} km`) : T('non publiée', 'not published'); };
  const c = M.consoReference();
  return {
    lang, P, M, R: M.R, src, table, date: d, a, eur, num, auto, annonce, nConso: c.n,
    v: M.velo,
    conso: (mode) => `${formatDecimal(Math.round(M.whKm(mode) * 10) / 10, 1, lang)} Wh/km`,
    tableVelos: (ids, caption) => table(
      [T('Vélo', 'Bike'), T('Prix public', 'List price'), T('Batterie', 'Battery'), T('Autonomie estimée', 'Estimated range'), T('Autonomie annoncée', 'Range quoted'), T('Poids', 'Weight'), T('Moteur', 'Motor')],
      ids.map((id) => { const v = M.velo(id); return [`<a href="${M.lienVelo(v, lang)}">${v.marque} ${v.modele}</a>`, `${eur(v.prix)}${v.tarif ? T(' (offre)', ' (offer)') : ''}`, v.wh === null ? T('non publiée', 'not published') : `${num(v.wh)} Wh`, auto(id), annonce(id), v.poidsKg ? `${formatDecimal(v.poidsKg, v.poidsKg % 1 ? 1 : 0, lang)} kg` : T('non publié', 'not published'), `${v.moteur.nom}${v.moteur.coupleNm ? `, ${num(v.moteur.coupleNm)} Nm` : ''}`]; }),
      caption ?? T(`Prix et caractéristiques lus chez chaque marque ; autonomie estimée en mode mixte (${formatDecimal(Math.round(M.whKm(2) * 10) / 10, 1, lang)} Wh/km, même règle pour tous). Quand l’estimation dépasse l’annonce, c’est que la marque compte plus prudemment que la moyenne des marques.`, `Prices and specs read on each brand’s site; range estimated in mixed mode (${formatDecimal(Math.round(M.whKm(2) * 10) / 10, 1, lang)} Wh/km, same rule for all). Where the estimate beats the brand’s figure, that brand counts more cautiously than brands on average.`),
      ['l', 'r', 'r', 'r', 'r', 'r', 'l']),
  };
}
