/** Paramètres du site : `data/params-2026.json` (sources datées, personnage d'exemple). */
import core from '../../data/params-2026.json';
type Src = { url: string; label: { fr: string; en: string }; published?: string; retrieved?: string };
export const P = core as unknown as Omit<typeof core, 'sources'> & { sources: Record<string, Src> };
export type Params = typeof P;
export type SourceKey = string;
