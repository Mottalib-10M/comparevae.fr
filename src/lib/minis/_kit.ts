/** Petits outils communs aux mini-simulateurs (fichier ignoré par le registre : préfixe « _ »). */
import { formatMoney, formatNumber, displayDate } from '../format';
import { P } from '../engine/params';
export type L = 'fr' | 'en';
export const T = <A>(l: L, fr: A, en: A) => (l === 'en' ? en : fr);
export const eur = (x: number, l: L, d = 0) => formatMoney(x, d, l);
export const num = (x: number, l: L, d = 0) => formatNumber(x, d, l);
export const km = (x: number, l: L) => `${formatNumber(Math.round(x), 0, l)} km`;
/** Valeurs de l'exemple du site (params.exemple) : un seul exemple pour tous les outils. */
export const EX = P.exemple.valeurs;
/** Chemins des pages (pas de routeur côté client), vérifiés contre les routes dans minis.test.ts. */
export const WEG: Record<string, [string, string]> = {
  home: ['/fr/', '/en/'],
  'velo-electrique-ou-voiture': ['/fr/velo-electrique-ou-voiture/', '/en/e-bike-vs-car-cost/'],
  'prime-velo-electrique': ['/fr/prime-velo-electrique/', '/en/e-bike-grant-france/'],
  'leasing-velo-electrique': ['/fr/leasing-velo-electrique/', '/en/e-bike-leasing-france/'],
  'speed-bike': ['/fr/speed-bike/', '/en/speed-pedelec-france/'],
  'assurance-velo-electrique': ['/fr/assurance-velo-electrique/', '/en/e-bike-insurance-france/'],
  'batterie-velo-electrique': ['/fr/batterie-velo-electrique/', '/en/e-bike-battery-range/'],
  'comparatif-velo-electrique': ['/fr/comparatif-velo-electrique/', '/en/e-bike-comparison/'],
};
export const vers = (l: L, id: string, fr: string, en: string): [string, string] => [`${T(l, fr, en)} →`, WEG[id][l === 'en' ? 1 : 0]];
/** Date en toutes lettres dans la langue de la page (« 12 décembre 2026 », « 12 December 2026 »). */
export const dateL = (iso: string, l: L) => displayDate(iso, l === 'en' ? 'en-GB' : 'fr-FR');
