import { expect, it } from 'vitest';
import { phraseApres } from '../src/lib/apres-aide';
const p = (...a: Parameters<typeof phraseApres>) => phraseApres(...a).replace(/\s/g, ' ');
it('la ville du lecteur remplace l’exemple : montant, fourchette, aide arrêtée, à confirmer', () => {
  expect(p(15, 19500, 1799, 'vae', 'fr')).toBe('Après l’aide de Limoges : 1 499 €');
  expect(p(15, 0, 1799, 'vae', 'fr')).toBe('Après l’aide de Limoges : 1 499 € à 1 799 €, selon le revenu');
  expect(p(15, 90000, 1799, 'vae', 'fr')).toBe('Limoges : pas d’aide pour ce vélo');
  expect(p(301, 0, 2500, 'vae', 'fr')).toBe('Grenoble : pas d’aide trouvée');
  expect(p(116, 0, 2500, 'vae', 'fr')).toBe('Dunkerque : aide à confirmer');
  expect(p(99, 0, 2500, 'vae', 'en')).toBe('Check the grant in your city');
});
