/** Outil « faire son propre duel » : deux ou trois vélos au choix, même tableau et même verdict que les duels écrits. L'état est dans
 *  l'adresse (?a=…&b=…&c=…) ; la page garde une seule adresse canonique, sans paramètre. */
import { useEffect, useState } from 'react';
import { VELOS, nomVelo, nomCourt, velo } from '../../lib/engine/velos';
import { proches } from '../../lib/duel';
import { Face, Points, Tableau, Verdict, PourQui } from './Duel';
type L = 'fr' | 'en';
const OPTS = [...VELOS].sort((a, b) => nomVelo(a).localeCompare(nomVelo(b), 'fr'));
const connu = (x: string | null): x is string => !!x && VELOS.some((v) => v.id === x);
export default function FaireDuel({ lang: l, depart, ecrits }: { lang: L; depart: [string, string]; ecrits: Record<string, [string, string]> }) {
  const T = (fr: string, en: string) => (l === 'en' ? en : fr);
  const [ids, setIds] = useState<string[]>(depart);
  const [touche, setTouche] = useState(false);
  useEffect(() => {
    const q = new URLSearchParams(location.search), u = [...new Set(['a', 'b', 'c'].map((k) => q.get(k)).filter(connu))];
    if (!u.length) return;
    setTouche(true);
    setIds(u.length > 1 ? u : [u[0], proches(velo(u[0]), VELOS, 1)[0].id]);
  }, []);
  const choisir = (i: number, id: string) => {
    const n = [...ids];
    if (id) n[i] = id; else n.splice(i, 1);
    setIds(n); setTouche(true);
    history.replaceState(null, '', `${location.pathname}?${n.map((x, j) => `${'abc'[j]}=${x}`).join('&')}`);
  };
  const vs = ids.map(velo), ecrit = l === 'fr' ? ecrits[[...ids].sort().join('|')] : undefined;
  const champ = (i: number) => (
    <label key={i}>{[T('Premier vélo', 'First bike'), T('Deuxième vélo', 'Second bike'), T('Troisième, si vous voulez', 'Third, if you like')][i]}
      <select className="champ-liste" value={ids[i] ?? ''} onChange={(e) => choisir(i, e.currentTarget.value)}>
        {i === 2 && <option value="">{T('Aucun', 'None')}</option>}
        {OPTS.map((v) => <option key={v.id} value={v.id} disabled={ids.includes(v.id) && ids[i] !== v.id}>{nomCourt(v)}</option>)}
      </select>
    </label>);
  return (
    <div className="p-3 sm:p-4">
      <form className="filtres deux" onSubmit={(e) => e.preventDefault()} aria-label={T('Choisir deux ou trois vélos', 'Choose two or three bikes')}>{[0, 1, 2].map(champ)}</form>
      <div data-resultat aria-live="polite" className="mt-4">
        {!touche && <p data-exemple className="mb-3 text-sm text-navy-700">{T('Exemple : changez les vélos pour faire votre duel.', 'Example: change the bikes to make your own comparison.')}</p>}
        <Face vs={vs} l={l} />
        <div className="mt-4"><Verdict vs={vs} l={l} /></div>
        {ecrit && <p className="mt-3"><a className="font-semibold text-accent-700 underline" href={ecrit[1]}>{`Lire le duel détaillé : ${ecrit[0]}`}</a></p>}
        <div className="mt-4"><Points vs={vs} l={l} /></div>
      </div>
      <h2 className="mt-8 text-xl font-bold text-navy-900">{T('Les fiches, ligne par ligne', 'The sheets, line by line')}</h2>
      <div className="mt-3"><Tableau vs={vs} l={l} /></div>
      <h2 className="mt-8 text-xl font-bold text-navy-900">{T('Pour qui', 'Who each one suits')}</h2>
      <div className="mt-2"><PourQui vs={vs} l={l} /></div>
      <p className="mt-4 text-sm text-navy-700">{T('Votre choix est dans l’adresse de la page : copiez-la pour envoyer ce duel.', 'Your choice is in the page address: copy it to share this comparison.')}</p>
    </div>
  );
}
