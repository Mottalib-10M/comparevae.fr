import type { Locale } from './routes';
const fr = {
  updatedOn: 'Mis à jour le', editorialPolicy: 'Politique éditoriale', contactLabel: 'Contact', reviewedBy: 'Relu par',
  skipToContent: 'Aller au contenu', mainNav: 'Navigation principale', breadcrumbLabel: 'Fil d’Ariane', breadcrumbHome: 'Accueil', menuOpen: 'Ouvrir le menu',
  faqTitle: 'Questions fréquentes', relatedCalculators: 'Vélos et outils à voir aussi', sourcesTitle: 'Sources', writtenBy: 'Rédigé par',
  asOf: 'Fiches et règles', lastUpdated: 'relues le', footerValidated: 'Prix lus chez chaque marque, règles lues sur Service-Public, la DGCCRF et les collectivités, chaque source datée', footerBrowser: 'Aucun compte · aucune donnée envoyée · calcul dans votre navigateur · gratuit',
  footerDisclaimer: 'Comparateur indépendant édité par Radif Partners. Ni marchand, ni marque, ni assureur, ni administration : le site ne vend aucun vélo et ne touche aucune commission. Les prix sont les prix publics affichés par les marques à la date indiquée ; ils changent souvent et votre vendeur peut pratiquer un autre prix. Autonomies et coûts sont des estimations indicatives : elles ne remplacent ni la fiche de la marque, ni le conseil du vendeur, ni le règlement d’une aide.', footerPopular: '', notFound: 'Cette page n’existe pas.',
  readMore: 'Lire la suite',
};
const en: typeof fr = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Bikes and tools to see next', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Specs and rules', lastUpdated: 'checked on', footerValidated: 'Prices read on each brand’s site, rules read on Service-Public, the DGCCRF and local authorities, every source dated', footerBrowser: 'No account · no data sent · worked out in your browser · free',
  footerDisclaimer: 'Independent comparison published by Radif Partners. Not a shop, a bike brand, an insurer or a government body: the site sells no bike and takes no commission. Prices are the list prices shown by each brand on the date given; they change often and your dealer may charge a different price. Ranges and costs are estimates only and do not replace the brand’s sheet, your dealer’s advice or the rules of a grant.', footerPopular: '', notFound: 'This page does not exist.',
  readMore: 'Read more',
};
export function t(lang: Locale) { return lang === 'en' ? en : fr; }
