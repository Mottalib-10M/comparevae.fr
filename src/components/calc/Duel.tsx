/** Duel de deux vélos, rendu partagé : photos face à face, points marqués, tableau, pour qui. Statique dans les duels
 *  écrits, vivant dans l'outil « faire son propre duel ». */
import type { Velo } from '../../lib/engine/velos';
import { MARQUES, nomVelo, lienVelo, autoVelo } from '../../lib/engine/velos';
import { tableau, points, verdict, pourQui, kg, type Point } from '../../lib/duel';
import { formatMoney, formatNumber, displayDate } from '../../lib/format';
type L = 'fr' | 'en';
const T = (l: L, fr: string, en: string) => (l === 'en' ? en : fr);
export function Face({ a, b, l }: { a: Velo; b: Velo; l: L }) {
  const un = (v: Velo) => { const est = autoVelo(v); return (
    <figure key={v.id}>
      <img src={v.photo.fichier} width={v.photo.largeur} height={v.photo.hauteur} alt={v.photo.alt[l]} decoding="async" />
      <figcaption>
        <a href={lienVelo(v, l)} className="face-nom">{nomVelo(v)}</a>
        <span className="velo-prix">{formatMoney(v.prix, 0, l)}{v.tarif ? <small> {T(l, 'offre', 'offer')}</small> : null}</span>
        <span className="velo-chiffres"><span>{est === null ? T(l, 'autonomie non publiée', 'range not published') : `≈ ${formatNumber(est, 0, l)} km`}</span><span>{kg(v, l) ?? T(l, 'poids non publié', 'weight not published')}</span></span>
        <span className="credit">{T(l, 'Photo : ', 'Photo: ')}<a href={v.photo.source} target="_blank" rel="nofollow noopener">{v.photo.auteur}</a>, <a href={v.photo.licenceUrl} target="_blank" rel="nofollow noopener">{v.photo.licence}</a></span>
      </figcaption>
    </figure>); };
  return <div className="face">{un(a)}<span className="face-ou" aria-hidden="true">{T(l, 'ou', 'or')}</span>{un(b)}</div>;
}
export function Points({ a, b, l }: { a: Velo; b: Velo; l: L }) {
  return <dl className="points">{points(a, b, l).map((p: Point) => <div key={p.id} className={p.gagnant ? '' : 'neutre'}><dt>{p.titre}</dt><dd>{p.gagnant ? nomVelo(p.gagnant) : T(l, 'Pas de gagnant', 'No winner')}</dd><dd className="detail">{p.detail}</dd></div>)}</dl>;
}
/** Symétrique : un vélo de chaque côté, l'intitulé au centre ; au téléphone, l'intitulé au-dessus des deux valeurs. */
export function Tableau({ a, b, l }: { a: Velo; b: Velo; l: L }) {
  return (
    <div className="overflow-x-auto">
      <table className="duel-table" data-pas-de-fiches>
        <thead><tr><th scope="col">{nomVelo(a)}</th><td></td><th scope="col">{nomVelo(b)}</th></tr></thead>
        <tbody>{tableau(a, b, l).map(([k, x, y]) => <tr key={k}><td>{x}</td><th scope="row">{k}</th><td>{y}</td></tr>)}</tbody>
      </table>
      <p className="mt-2 text-sm text-navy-700">{T(l, 'Sources : ', 'Sources: ')}{[a, b].map((v, i) => <span key={v.id}>{i ? ' ; ' : ''}<a className="underline" href={v.url} target="_blank" rel="nofollow noopener">{v.vendeur ?? MARQUES[v.marqueId].nom}, {v.modele}</a> ({T(l, 'lu le', 'read on')} {displayDate(v.lu, l === 'en' ? 'en-GB' : 'fr-FR')})</span>)}. {T(l, 'Autonomie estimée : même règle pour les deux.', 'Estimated range: one rule for both.')}</p>
    </div>
  );
}
export function Verdict({ a, b, l }: { a: Velo; b: Velo; l: L }) { return <p className="verdict">{verdict(a, b, l)}</p>; }
export function PourQui({ a, b, l }: { a: Velo; b: Velo; l: L }) {
  return <ul className="space-y-2">{pourQui(a, b, l).map(([v, t]) => <li key={v.id}><a href={lienVelo(v, l)} className="font-semibold underline">{nomVelo(v)}</a>{l === 'fr' ? ' : ' : ': '}{t}.</li>)}</ul>;
}
