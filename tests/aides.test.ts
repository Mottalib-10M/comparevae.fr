import { expect, it } from 'vitest';
import { AIDES, AIDES_FICHES, AIDES_ARRETEES, VILLES_CHERCHEES, aide, apresAideIdf, montantAide, montantAideBas, velo } from '../src/lib/engine';
import { getSpec } from '../src/lib/mini-specs';
const m = (id: string, t: Parameters<typeof montantAide>[1], p: number) => montantAide(aide(id), t, p);
it('montants calculés à la main', () => {
  expect(m('limoges', 'vae', 1000)).toBe(250); // 25 % de 1 000 €
  expect(m('limoges', 'vae', 2000)).toBe(300); // exemple de Limoges Métropole
  expect(m('limoges', 'cargo', 5000)).toBe(450);
  expect(m('perigueux', 'occasion', 400)).toBe(150);
  expect(m('pornic', 'cargo', 1000)).toBe(400);
  expect(m('nancy', 'vae', 2000)).toBeNull();
  expect([m('nancy', 'cargo', 5000), montantAideBas(aide('nancy'), 'cargo', 5000)]).toEqual([700, 300]);
  expect([m('laroche', 'vae', 1800), m('laroche', 'vae', 1801)]).toEqual([100, null]);
  expect([m('lyon', 'vae', 3200), m('lyon', 'vae', 3201)]).toEqual([400, null]);
});
it('prix après l’aide d’Île-de-France : 50 %, 400 € au plus, 600 € pour un cargo, rien pour un VTT', () => {
  expect(apresAideIdf(velo('tenways-cgo600-pro'))).toEqual({ prix: 1399, aide: 400 });
  expect(apresAideIdf(velo('tern-gsd'))!.aide).toBe(600);
  expect(apresAideIdf(velo('moustache-game'))).toBeNull();
});
it('chaque territoire de la liste répond, sans numéro en double ; une aide close ou arrêtée le dit en tête', () => {
  const ns = [...AIDES, ...AIDES_FICHES, ...AIDES_ARRETEES, ...VILLES_CHERCHEES].map((a) => a.n);
  expect(new Set(ns).size).toBe(ns.length);
  for (const l of ['fr', 'en'] as const) {
    const s = getSpec('aide', l), d = Object.fromEntries(s.inputs.map((i) => [i.id, i.def]));
    for (const n of ns) { const o = s.run({ ...d, aide: n }); expect(o.vide, String(n)).toBeFalsy(); expect(o.rows.length).toBeGreaterThan(0); }
    for (const a of AIDES_ARRETEES) expect(s.run({ ...d, aide: a.n }).ton).toBe('defavorable');
    for (const a of AIDES_FICHES.filter((x) => x.etat === 'close')) expect(s.run({ ...d, aide: a.n }).ton).toBe('attention');
  }
});
