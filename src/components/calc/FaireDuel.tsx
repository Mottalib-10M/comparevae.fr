/** Outil « faire son propre duel » : deux vélos au choix, même tableau et même verdict que les duels écrits. L'état est dans
 *  l'adresse (?a=…&b=…) ; la page garde une seule adresse canonique, sans paramètre. */
import { useEffect, useState } from 'react';
import { VELOS, nomVelo, velo } from '../../lib/engine/velos';
import { proches } from '../../lib/duel';
import { Face, Points, Tableau, Verdict, PourQui } from './Duel';
type L = 'fr' | 'en';
const OPTS = [...VELOS].sort((a, b) => nomVelo(a).localeCompare(nomVelo(b), 'fr'));
const connu = (x: string | null): x is string => !!x && VELOS.some((v) => v.id === x);
export default function FaireDuel({ lang: l, depart, ecrits }: { lang: L; depart: [string, string]; ecrits: Record<string, [string, string]> }) {
  const T = (fr: string, en: string) => (l === 'en' ? en : fr);
  const [ids, setIds] = useState(depart);
  const [touche, setTouche] = useState(false);
  useEffect(() => {
    const q = new URLSearchParams(location.search), a = q.get('a'), b = q.get('b');
    if (!connu(a)) return;
    setTouche(true);
    setIds([a, connu(b) && b !== a ? b : proches(velo(a), VELOS, 1)[0].id]);
  }, []);
  const choisir = (i: 0 | 1, id: string) => {
    const n: [string, string] = i === 0 ? [id, ids[1]] : [ids[0], id];
    setIds(n); setTouche(true);
    history.replaceState(null, '', `${location.pathname}?a=${n[0]}&b=${n[1]}`);
  };
  const a = velo(ids[0]), b = velo(ids[1]), ecrit = l === 'fr' ? ecrits[[...ids].sort().join('|')] : undefined;
  const champ = (i: 0 | 1) => (
    <label key={i}>{i ? T('Second vélo', 'Second bike') : T('Premier vélo', 'First bike')}
      <select className="champ-liste" value={ids[i]} onChange={(e) => choisir(i, e.currentTarget.value)}>
        {OPTS.map((v) => <option key={v.id} value={v.id} disabled={v.id === ids[1 - i]}>{nomVelo(v)}</option>)}
      </select>
    </label>);
  return (
    <div className="p-3 sm:p-4">
      <form className="filtres deux" onSubmit={(e) => e.preventDefault()} aria-label={T('Choisir deux vélos', 'Choose two bikes')}>{champ(0)}{champ(1)}</form>
      <div data-resultat aria-live="polite" className="mt-4">
        {!touche && <p data-exemple className="mb-3 text-sm text-navy-700">{T('Exemple : changez les deux vélos pour faire votre duel.', 'Example: change the two bikes to make your own comparison.')}</p>}
        <Face a={a} b={b} l={l} />
        <div className="mt-4"><Verdict a={a} b={b} l={l} /></div>
        {ecrit && <p className="mt-3"><a className="font-semibold text-accent-700 underline" href={ecrit[1]}>{`Lire le duel détaillé : ${ecrit[0]}`}</a></p>}
        <div className="mt-4"><Points a={a} b={b} l={l} /></div>
      </div>
      <h2 className="mt-8 text-xl font-bold text-navy-900">{T('Les deux fiches, ligne par ligne', 'Both sheets, line by line')}</h2>
      <div className="mt-3"><Tableau a={a} b={b} l={l} /></div>
      <h2 className="mt-8 text-xl font-bold text-navy-900">{T('Pour qui', 'Who each one suits')}</h2>
      <div className="mt-2"><PourQui a={a} b={b} l={l} /></div>
      <p className="mt-4 text-sm text-navy-700">{T('Votre choix est dans l’adresse de la page : copiez-la pour envoyer ce duel.', 'Your choice is in the page address: copy it to share this comparison.')}</p>
    </div>
  );
}
