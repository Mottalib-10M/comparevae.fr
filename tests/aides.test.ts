import { expect, it } from 'vitest';
import { aideSelonRevenu, AIDES, AIDES_FICHES, AIDES_ARRETEES, VILLES_CHERCHEES, aide, apresAideIdf, montantAide, montantAideBas, velo } from '../src/lib/engine';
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
  expect(apresAideIdf(velo('tenways-cgo600-pro'))).toEqual({ prix: 1399, aide: 400, type: 'vae' });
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
it('aide selon le revenu : chaque tranche, sans plafond, exempté, inconnu', () => {
  const s = (id: string, t: Parameters<typeof montantAide>[1], p: number, r: number) => aideSelonRevenu(aide(id), t, p, r);
  expect([s('lyon', 'vae', 2000, 12231), s('lyon', 'vae', 2000, 12232), s('lyon', 'vae', 2000, 26201)]).toEqual([[400, 400], [100, 100], [0, 0]]);
  expect([s('bordeaux', 'vae', 2000, 15000), s('bordeaux', 'cargo', 5000, 15000)]).toEqual([[200, 200], [250, 250]]);
  expect([s('rouen', 'vae', 900, 50000), s('rouen', 'vae', 2000, 50000), s('rouen', 'vae', 2000, 0)]).toEqual([[270, 270], [300, 300], [300, 500]]);
  expect(s('toulon', 'cargo', 5000, 40000)).toEqual([100, 100]);
  expect([s('nantes', 'vae', 1000, 600), s('nantes', 'vae', 1000, 901), s('nantes', 'cargo', 5000, 600)]).toEqual([[250, 250], [0, 0], [300, 1500]]);
  expect([s('strasbourg', 'vae', 2000, 20000), s('strasbourg', 'cargo', 5000, 90000)]).toEqual([[300, 500], [500, 500]]);
  expect([s('paris', 'adapte', 6000, 90000), s('limoges', 'vae', 2000, 0), s('limoges', 'vae', 2000, 26740)]).toEqual([[1500, 1500], [0, 300], [300, 300]]);
});
it('avant ou après l’achat : dit pour chaque territoire calculé ; aide non confirmée : aucun montant en tête', () => {
  const s = getSpec('aide', 'fr'), d = Object.fromEntries(s.inputs.map((i) => [i.id, i.def])), ligne = (n: number) => s.run({ ...d, aide: n }).rows.find(([k]) => k.startsWith('Demande'))?.[1];
  expect(ligne(aide('perigueux').n)).toContain('AVANT'); expect(ligne(aide('lyon').n)).toContain('Après'); expect(ligne(aide('limoges').n)).toContain('posez la question');
  for (const f of AIDES_FICHES) expect(s.run({ ...d, aide: f.n }).head[1], f.ville).not.toMatch(/\d/);
  expect([m('rouen', 'vae', 4000), m('rouen', 'vae', 4001)]).toEqual([500, null]);
});
