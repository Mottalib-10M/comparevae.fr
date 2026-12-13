/** Duels écrits : une page française par paire (`src/content/duel-*.ts`), pour les cartes, les fiches et l'outil. */
import { PAGES } from './guides';
export interface DuelEcrit { id: string; velos: [string, string]; noms: [string, string]; slug: string }
export const DUELS: DuelEcrit[] = PAGES.filter((p) => p.group === 'duel').map((p) => ({ id: p.id, velos: p.velos as [string, string], noms: p.noms!, slug: `/fr/${p.fr.slug}/` }));
export const cleDuel = (a: string, b: string) => [a, b].sort().join('|');
export const duelsDe = (id: string) => DUELS.filter((d) => d.velos.includes(id));
/** Paire → [titre, adresse], donné à l'outil « faire son propre duel ». */
export const ecrits = (): Record<string, [string, string]> => Object.fromEntries(DUELS.map((d) => [cleDuel(...d.velos), [d.noms.join(' ou '), d.slug]]));
