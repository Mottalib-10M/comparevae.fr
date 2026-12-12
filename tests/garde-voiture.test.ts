import { describe, it, expect } from 'vitest';
import { bilanTrajet } from '../src/lib/engine/regles';

const base = { km: 8, jours: 4, semaines: 45, prix: 2500, aide: 0, fmd: 0, cv: 5, electrique: false, ans: 5, entretien: 150, wh: 500, whKm: 10 };
describe('voiture gardée', () => {
  it('ne compte que le carburant des trajets', () => {
    const b = bilanTrajet({ ...base, garde: { conso100: 6, prixUnite: 2 } });
    expect(b.kmAn).toBe(2880);
    expect(b.voiture).toBeCloseTo(345.6, 1);
    expect(b.voiture).toBeLessThan(bilanTrajet(base).voiture);
  });
});

import { passe } from '../src/lib/minis/choisir';
describe('pliant dans le train', () => {
  it('compare les cotes triées à 90 × 130 × 50 cm', () => {
    expect(passe('86 × 69,5 × 46 cm')).toBe(true);
    expect(passe('140 × 60 × 40 cm')).toBe(false);
    expect(passe('80 × 70 × 55 cm')).toBe(false);
  });
});
