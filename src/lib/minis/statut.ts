import { statut, R } from '../engine';
import { T, eur, num, vers, type L } from './_kit';
import type { MiniSpec, MiniOut } from '../mini-types';
/** « VAE ou cyclomoteur ? » : la catégorie légale d'après la fiche technique, et ce qu'elle impose (Service-Public F32294). */
export default (l: L): MiniSpec => ({
  title: T(l, 'Votre vélo est-il un VAE au sens de la loi ?', 'Is your bike a legal e-bike in France?'),
  cta: '',
  lignesLibres: 'Verdict et obligations (immatriculation, assurance, casque) : aucun montant à payer à comparer.',
  exemple: () => T(l, 'Exemple : moteur de 250 W, assistance coupée à 25 km/h, rien ne pousse sans pédaler', 'Example: 250 W motor, assistance cut at 25 km/h, nothing pushes without pedalling'),
  ensuite: { texte: T(l, 'Gardez la fiche technique et la déclaration de conformité du vélo : ce sont elles que l’on vous demandera.', 'Keep the bike’s spec sheet and declaration of conformity: those are what you will be asked for.') },
  memeEnsuite: 'Quelle que soit la catégorie, la preuve est la fiche technique et le certificat de conformité.',
  inputs: [
    { id: 'w', label: T(l, 'Puissance nominale du moteur', 'Motor rated power'), def: 250, max: 10000, unit: 'W', decisif: true, help: T(l, 'La puissance continue de la fiche technique, pas la puissance « crête » ni celle de la batterie.', 'The continuous rating on the spec sheet, not the “peak” power or the battery figure.') },
    { id: 'kmh', label: T(l, 'Vitesse où l’assistance se coupe', 'Speed at which assistance stops'), def: 25, max: 100, unit: 'km/h', decisif: true },
    { id: 'gaz', label: T(l, 'Le moteur avance-t-il sans pédaler (accélérateur, poignée) ?', 'Does the motor move the bike without pedalling (throttle, twist grip)?'), def: 2, decisif: true, options: [{ value: '1', label: T(l, 'Oui', 'Yes') }, { value: '2', label: T(l, 'Non', 'No') }] },
  ],
  run: (v): MiniOut => {
    const s = statut(v.w, v.kmh, v.gaz === 1), S = R.speedbike;
    const src = T(l, 'Service-Public, « Faut-il immatriculer un vélo électrique ? » (vérifié le 25 juin 2024) ; Ville de Paris, « Speedbike, vélos, trottinettes : quels sont vos devoirs ? » (10 août 2026).', 'Service-Public, “Does an electric bike need registering?” (checked 25 June 2024); City of Paris, “Speed pedelecs, bikes, scooters: your obligations” (10 August 2026).');
    if (s === 'vae') return {
      head: [T(l, 'Catégorie', 'Category'), T(l, 'cycle', 'bicycle')], reponse: T(l, 'Oui : un VAE, un vélo au sens de la loi', 'Yes: a legal e-bike, a bicycle in law'), ton: 'favorable', verdict: true,
      rows: [[T(l, 'Immatriculation', 'Registration'), T(l, 'non', 'no')], [T(l, 'Assurance', 'Insurance'), T(l, 'pas obligatoire, conseillée', 'not compulsory, advised')], [T(l, 'Casque', 'Helmet'), T(l, `obligatoire avant ${R.casque_enfant_age} ans`, `compulsory under ${R.casque_enfant_age}`)], [T(l, 'Pistes cyclables', 'Cycle lanes'), T(l, 'oui', 'yes')]],
      ensuite: { texte: T(l, 'Pas d’assurance obligatoire, mais le vol et la casse ne sont couverts que si vous le choisissez.', 'No compulsory insurance, but theft and damage are only covered if you choose so.'), lien: vers(l, 'assurance-velo-electrique', 'Faut-il assurer son VAE ?', 'Should you insure your e-bike?') },
      sources: src,
    };
    if (s === 'sans_pedalage') return {
      head: [T(l, 'Catégorie', 'Category'), T(l, 'selon l’homologation', 'depends on type approval')], reponse: T(l, 'Non : ce n’est pas un VAE', 'No: it is not a legal e-bike'), ton: 'attention', verdict: true,
      rows: [[T(l, 'Pourquoi', 'Why'), T(l, 'un VAE n’aide que lorsqu’on pédale', 'an e-bike only helps while you pedal')], [T(l, 'Homologué cyclomobile léger (sans pédales)', 'Approved as a light electric balance bike (no pedals)'), T(l, `engin de déplacement personnel motorisé : ${R.edpm.age_min} ans, ${R.edpm.vitesse_max_kmh} km/h, assurance obligatoire`, `personal light electric vehicle: age ${R.edpm.age_min}+, ${R.edpm.vitesse_max_kmh} km/h, insurance compulsory`)], [T(l, 'Homologué cyclomoteur', 'Approved as a moped'), T(l, 'carte grise, assurance, casque', 'registration, insurance, helmet')]],
      ensuite: { texte: T(l, 'Demandez au vendeur le certificat de conformité : il dit la catégorie exacte. Sans lui, l’engin reste sur un terrain privé.', 'Ask the seller for the certificate of conformity: it states the exact category. Without it, keep the machine on private land.'), lien: vers(l, 'speed-bike', 'Les catégories, une par une', 'The categories, one by one') },
      sources: T(l, 'Service-Public F32294 (immatriculation, 25 juin 2024) et F308 (engins de déplacement personnel motorisés, 11 août 2026).', 'Service-Public F32294 (registration, 25 June 2024) and F308 (personal light electric vehicles, 11 August 2026).'),
    };
    if (s === 'l1ea' || s === 'l1eb') return {
      head: [T(l, 'Catégorie', 'Category'), s === 'l1eb' ? T(l, 'cyclomoteur L1e-B', 'moped L1e-B') : T(l, 'cyclomoteur L1e-A', 'moped L1e-A')],
      reponse: s === 'l1eb' ? T(l, 'Non : un speedbike, donc un cyclomoteur', 'No: a speed pedelec, so a moped') : T(l, 'Non : un cyclomoteur (vélo à moteur)', 'No: a moped (motor bicycle)'), ton: 'attention', verdict: true,
      rows: [[T(l, 'Immatriculation', 'Registration'), T(l, `oui (sinon ${num(S.amende_sans_immatriculation, l)} € d’amende)`, `yes (otherwise a €${num(S.amende_sans_immatriculation, l)} fine)`)], [T(l, 'Assurance responsabilité civile', 'Third-party insurance'), T(l, `obligatoire (jusqu’à ${eur(S.amende_sans_assurance_max, l)} d’amende sans elle)`, `compulsory (fine up to ${eur(S.amende_sans_assurance_max, l)} without it)`)], [T(l, 'Âge et permis', 'Age and licence'), T(l, `${S.age_min} ans, permis AM si né après le 1er janvier 1988`, `${S.age_min}+, AM licence if born after 1 January 1988`)], [T(l, 'Pistes cyclables', 'Cycle lanes'), T(l, 'interdites (speedbike, d’après la Ville de Paris)', 'banned (speed pedelec, according to the City of Paris)')], ...(s === 'l1eb' ? [[T(l, 'Si c’est un VAE modifié', 'If it is a modified e-bike'), T(l, 'vélo débridé, sans homologation : interdit sur la voie publique', 'unrestricted bike with no type approval: banned on public roads')] as [string, string]] : [])],
      details: s === 'l1eb' ? [[T(l, 'Casque', 'Helmet'), T(l, `homologué ECE 22-05 ou 22-06 (${num(S.amende_sans_casque, l)} € d’amende sans)`, `ECE 22-05 or 22-06 approved (€${num(S.amende_sans_casque, l)} fine without)`)], [T(l, 'Contrôle technique', 'Roadworthiness test'), T(l, `tous les ${S.controle_technique_ans} ans`, `every ${S.controle_technique_ans} years`)]] : undefined,
      ensuite: { texte: T(l, 'Une carte grise et une assurance de cyclomoteur avant de rouler sur la voie publique.', 'Get a registration certificate and moped insurance before riding on public roads.'), lien: vers(l, 'speed-bike', 'Les règles du speedbike', 'Speed pedelec rules') },
      sources: src,
    };
    return {
      head: [T(l, 'Catégorie', 'Category'), T(l, 'hors des catégories du vélo', 'outside the bicycle categories')], reponse: T(l, 'Non : ni VAE, ni speedbike', 'No: neither an e-bike nor a speed pedelec'), ton: 'defavorable', verdict: true,
      rows: [[T(l, 'Ce que dit Service-Public', 'What Service-Public says'), T(l, 'au-delà de 25 km/h d’assistance, un vélo débridé ne peut pas circuler sur la voie publique', 'a bike with assistance above 25 km/h is unrestricted and may not be ridden on public roads')], [T(l, 'Ce qu’il faut faire', 'What to do'), T(l, 'vérifier l’homologation du constructeur (catégorie L1e, carte grise) avant toute sortie', 'check the maker’s type approval (L1e category, registration) before any ride')]],
      ensuite: { texte: T(l, 'Sans homologation, cet engin reste sur un terrain privé.', 'Without type approval, keep this machine on private land.'), lien: vers(l, 'speed-bike', 'Les catégories, une par une', 'The categories, one by one') },
      sources: src,
    };
  },
});
