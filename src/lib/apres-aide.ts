/** Navigateur : remplace l'exemple d'Île-de-France par la ville que le lecteur a choisie dans l'outil des aides (mémoire de
 *  l'appareil, clés « cvae-aide » et « cvae-rfr »). Chaque bloc porte data-apres="prix|type". Chargé seulement si une ville est retenue. */
import { AIDES, AIDES_FICHES, aideSelonRevenu, type TypeVelo } from './engine/aides';
import { nomVille } from './ville-aide';
import { formatMoney } from './format';
/** Phrase « après aide » d'un vélo pour un territoire ; `rfr` 0 = revenu inconnu. */
export function phraseApres(n: number, rfr: number, prix: number, type: TypeVelo, l: 'fr' | 'en'): string {
  const T = (fr: string, en: string) => (l === 'fr' ? fr : en), eur = (x: number) => formatMoney(x, 0, l), ville = nomVille(n, l);
  if (!ville) return T('Aide à vérifier dans votre ville', 'Check the grant in your city');
  const a = AIDES.find((x) => x.n === n);
  if (!a) return AIDES_FICHES.some((x) => x.n === n) ? T(`${ville} : aide à confirmer`, `${ville}: grant to confirm`) : T(`${ville} : pas d’aide trouvée`, `${ville}: no grant found`);
  const r = aideSelonRevenu(a, type, prix, a.critere ? 0 : rfr);
  if (!r || r[1] === 0) return T(`${ville} : pas d’aide pour ce vélo`, `${ville}: no grant for this bike`);
  const [bas, haut] = [prix - r[1], prix - r[0]];
  return T(`Après l’aide de ${ville} : ${eur(bas)}${haut > bas ? ` à ${eur(haut)}, selon le revenu` : ''}`, `After the ${ville} grant: ${eur(bas)}${haut > bas ? ` to ${eur(haut)}, depending on income` : ''}`);
}
export function appliquer(n: number, rfr: number, l: 'fr' | 'en') {
  for (const e of document.querySelectorAll<HTMLElement>('[data-apres]')) { const [p, t] = e.dataset.apres!.split('|'); e.textContent = `${phraseApres(n, rfr, Number(p), t as TypeVelo, l)}${e.dataset.point ?? ''}`; }
}
