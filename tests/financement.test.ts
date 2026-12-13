import { expect, it } from 'vitest';
import { financer } from '../src/lib/engine';
const base = { prix: 2500, aide: 0, garde: 3, loyer: 119, frais: 15, taeg: 0, mois: 24, entretien: 150, fmd: 0, revente: 0 };
it('comptant, location et bascule : à la main', () => {
  const b = financer(base);
  expect([b.comptant, b.location, b.mensualite.toFixed(2), b.interets]).toEqual([2950, 4299, '104.17', 0]);
  // 15 + 119 m > 2500 + 12,5 m dès le 24e mois.
  expect(b.moisBascule).toBe(24);
});
it('crédit : un an à 8 % de TAEG payé en une fois coûterait 8 % ; étalé, la moitié environ', () => {
  const b = financer({ ...base, taeg: 8, mois: 12 });
  expect(b.interets).toBeGreaterThan(100); expect(b.interets).toBeLessThan(110);
  expect(b.credit - b.comptant).toBeCloseTo(b.interets);
});
it('forfait plafonné à 600 € par an, taux au-dessus de l’usure signalé, jamais de coût négatif', () => {
  expect(financer({ ...base, fmd: 5000 }).fmd).toBe(1800);
  expect(financer({ ...base, taeg: 24 }).tauxIllegal).toBe(true);
  expect(financer({ ...base, prix: 3500, taeg: 16 }).tauxIllegal).toBe(true);
  expect(financer({ ...base, prix: 500, aide: 900, fmd: 600 }).comptant).toBe(0);
});
