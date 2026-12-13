/** Repères d'une catégorie, calculés sur les fiches (fichier ignoré par le registre : préfixe « _ »). */
import { VELOS, autoVelo, avecWh, type Categorie, type Velo } from '../lib/engine';
export const ids = (c: Categorie | ((v: Velo) => boolean)) => VELOS.filter(typeof c === 'string' ? (v) => v.categories.includes(c) : c).map((v) => v.id);
export function stats(c: Categorie | ((v: Velo) => boolean)) {
  const vs = VELOS.filter(typeof c === 'string' ? (v) => v.categories.includes(c) : c);
  const prix = vs.map((v) => v.prix), wh = avecWh(vs).map((v) => v.wh), kg = vs.map((v) => v.poidsKg).filter((x): x is number => !!x);
  const tri = vs.slice().sort((a, b) => a.prix - b.prix);
  return {
    n: vs.length, vs,
    prixMin: Math.min(...prix), prixMax: Math.max(...prix),
    whMin: Math.min(...wh), whMax: Math.max(...wh),
    kgMin: kg.length ? Math.min(...kg) : null, kgMax: kg.length ? Math.max(...kg) : null,
    moinsCher: tri[0], plusCher: tri[tri.length - 1],
    plusAutonome: avecWh(vs).sort((a, b) => autoVelo(b)! - autoVelo(a)!)[0],
    autoMax: wh.length ? Math.max(...avecWh(vs).map((v) => autoVelo(v)!)) : 0,
    autoMin: wh.length ? Math.min(...avecWh(vs).map((v) => autoVelo(v)!)) : 0,
    pedalier: vs.filter((v) => v.moteur.position === 'pedalier').length,
  };
}
export const nom = (v: Velo) => `${v.marque} ${v.modele}`;
