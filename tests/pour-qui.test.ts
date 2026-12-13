import { expect, it } from 'vitest';
import { PAGES } from '../src/lib/guides';
import { points, pourQui, tableau, verdict } from '../src/lib/duel';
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
it('duels écrits : une phrase à la main par vélo, jamais deux fois la même, sans phrase de repli', () => {
  const t = PAGES.filter((x) => x.group === 'duel').flatMap((p) => p.raisons!);
  expect(t.length).toBe(PAGES.filter((x) => x.group === 'duel').length * 2); expect(new Set(t).size).toBe(t.length);
  for (const x of t) { expect(x.length, x).toBeGreaterThan(60); expect(x).not.toMatch(/prix d’achat passe en premier|essayez-le|aucun chiffre/); }
});
it('duels écrits : chaque vélo a une raison, et « s’il » est élidé', () => {
  for (const p of PAGES.filter((x) => x.group === 'duel')) for (const [v, t] of pourQui(p.velos!.map(velo), 'fr', p.raisons)) { expect(t, `${p.id} ${v.id}`).not.toContain('aucun de ces'); expect(t).not.toContain('si il'); }
});
it('cadre bas plus cher : le verdict et le tableau le disent', () => {
  const vs = [velo('tenways-ago-t'), velo('btwin-ld-e')], t = Object.fromEntries(tableau(vs, 'fr')), n = (x: string) => x.replace(/\s/g, ' ');
  expect(n(verdict(vs, 'fr'))).toContain('En cadre bas : Tenways AGO T 2 699 €, Btwin LD 940 E Connect 2 800 €.');
  expect(n(t['Cadre bas'][1])).toBe('oui, à 2 800 € ; non à 2 500 €');
  expect(n(t['Prix en cadre bas'][0])).toBe('2 699 €');
});
