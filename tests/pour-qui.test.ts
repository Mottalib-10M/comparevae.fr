import { expect, it } from 'vitest';
import { PAGES } from '../src/lib/guides';
import { points, pourQui } from '../src/lib/duel';
import { velo } from '../src/lib/engine';
const conseil = (a: string, b: string) => pourQui([velo(a), velo(b)], 'fr').map(([, t]) => t);
it('pas de conseil sur un petit écart ou un niveau insuffisant', () => {
  const [s6, cross] = conseil('vanmoof-s6', 'cowboy-cross'); // 70 et 77 km ; 23,5 kg
  expect(cross).not.toContain('recharger'); expect(s6).not.toContain('porter');
});
it('le conseil reste quand écart et niveau sont nets', () => {
  expect(conseil('moustache-game', 'specialized-turbo-levo')[1]).toContain('recharger');
  expect(conseil('tenways-cgo600-pro', 'tenways-ago-t')[0]).toContain('porter');
});
it('une offre se compare à son tarif normal', () => {
  const p = points([velo('tenways-cgo600-pro'), velo('engwe-mapfour-n1-pro')], 'fr').find((x) => x.id === 'prix')!;
  expect(p.gagnant?.id).toBe('tenways-cgo600-pro'); expect(p.detail).toContain('tarif normal');
});
it('à trois vélos, le premier doit devancer nettement le deuxième', () => {
  const p = points([velo('tenways-cgo600-pro'), velo('tenways-ago-t'), velo('tenways-cargo-one')], 'fr');
  expect(p.find((x) => x.id === 'autonomie')!.gagnant?.id).toBe('tenways-cargo-one');
  expect(p.find((x) => x.id === 'poids')!.detail).toContain(' et ');
});
it('duels écrits : chaque vélo a une raison, et « s’il » est élidé', () => {
  for (const p of PAGES.filter((x) => x.group === 'duel')) for (const [v, t] of pourQui(p.velos!.map(velo), 'fr', p.raisons)) { expect(t, `${p.id} ${v.id}`).not.toContain('aucun de ces'); expect(t).not.toContain('si il'); }
});
