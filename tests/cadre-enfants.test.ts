import { expect, it } from 'vitest';
import { VELOS, autoVelo, velo } from '../src/lib/engine';
import { cadre, enfants } from '../src/lib/duel';
it('autonomie estimée : jamais au-dessus du maximum de la marque, dans tous les modes', () => {
  for (const v of VELOS) if (v.autonomie) for (const m of [1, 2, 3]) expect(autoVelo(v, m) ?? 0, v.id).toBeLessThanOrEqual(v.autonomie[1]);
  expect(autoVelo(velo('tenways-cargo-one'))).toBe(90);
});
it('cadre et enfants en clair', () => {
  expect(cadre(velo('tenways-ago-air'), 'fr')).toBe('Cadre trapèze, 55,4 cm à enjamber');
  expect(cadre(velo('vanmoof-s6'), 'fr')).toBe('Cadre haut ; existe en cadre bas');
  expect(enfants(velo('urban-arrow-family'), 'fr')).toBe('Jusqu’à 3 enfants dans la caisse');
  expect(enfants(velo('tern-gsd'), 'fr')).toContain('non précisé'); expect(enfants(velo('trek-verve-plus'), 'fr')).toBeNull();
  for (const v of VELOS) expect(v.cadre === 'bas', v.id).toBe(!!v.photoCadreBas);
});
