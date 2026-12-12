# Test naïf de comparevae.fr, testeur 2 (Yanis, 24 ans, développeur à Bordeaux, vélo vers 2 400 €, cherche s'il reste une prime)

J'ai ouvert les 40 captures du lot dans l'ordre, sans aucune image de la référence facultative.

## 1. Concept

**Après 5 s.** Il arrive du résultat Google « comparatif des modèles et coût réel ». L'accueil (01-accueil-1) tient la promesse : « Vélo électrique : comparer les modèles, l'autonomie et le coût réel ». Il comprend : « un comparateur de vélos électriques, avec un formulaire ». C'est clair, mais rien ne parle de prime dans le premier écran.

**Après 2 min.** Il voit que le site fait trois choses :
- il compare quelques vélos : « Le site compare 6 modèles de 5 marques… de 2 999 € à 6 850 € » ;
- il calcule les aides locales ;
- il calcule le coût du vélo face à la voiture.

**Bénéfice concret pour lui.** Il apprend en une phrase que l'État ne verse plus rien, et le simulateur lui donne un montant pour Bordeaux Métropole. En revanche, le comparateur ne contient aucun vélo à son budget.

**Pour qui.** Le site s'adresse à quelqu'un qui hésite à acheter un VAE en France. Dans les faits, il sert surtout celui dont le budget dépasse 3 000 €.

## 2. « Tout le monde peut-il comprendre ? »

Oui pour la structure. Ça décroche à trois endroits :
- **L'accueil sur un budget courant.** L'exemple affiché, 2 500 €, donne « ATTENTION / Aucune fiche à ce prix / Vélos dans votre budget : aucun ». Avec 2 400 €, Yanis se dit : « ce comparateur n'a rien pour moi ».
- **Le gros chiffre « 250 € ».** Il est présenté comme son aide alors que le simulateur ne lui a jamais demandé ses revenus.
- **Le jargon fiscal.** « revenu fiscal de référence par part » : un jeune de 24 ans qui vit seul ne sait pas forcément ce qu'est une « part ».

## 3. Parcours écran par écran

**Son cas : page Prime, Bordeaux, 2 400 €**
- **09-…-2400-1 : compris.** Le titre « Prime vélo électrique 2026 : les aides qui restent » et la phrase « La prime vélo électrique de l'État a disparu le 14 février 2025 » répondent à sa question en 3 s. Le formulaire est simple : « Où habitez-vous ? », le type de vélo, le prix.
- **09-…-suite1 : compris, puis coince.** « 250 € » en très gros, puis :
  - « Prix restant à payer 2 150 € » : il le prend pour acquis.
  - La petite ligne au-dessus du chiffre dit pourtant « au mieux, selon vos revenus ». Le barème en gras dit « 250 € si le revenu fiscal de référence par part ne dépasse pas 7 100 €… 100 € jusqu'à 24 900 € ». Un développeur salarié dépasse sans doute 24 900 € par part : il aurait alors 0 €, et le site ne le dit nulle part en clair.
  - Le nombre est coupé en fin de ligne (« ne dépasse pas 7 » puis « 100 € ») : on lit d'abord « 7 », puis « 100 € ».
  - « Règle : 100 % du prix payé, 250 € au plus » contredit le barème à trois paliers juste au-dessus. Les « 100 % » ne veulent rien dire pour lui.
- **09-…-suite1, « Étape suivante » : compris mais vague.** « Déposez la demande sur le site de la collectivité… dans le délai qu'elle fixe » : il n'y a ni lien ni délai. Il doit aller chercher lui-même.
- **09-…-suite2 : rassure.** « Vos réponses… ne sont envoyées nulle part », « ne vend aucun vélo, aucune commission ».
- **09-…-replis-suite2 : utile mais caché.** Dans « Détails » : « acheté chez un professionnel depuis moins d'un an », « certificat d'homologation », « dans la limite des crédits ». C'est important, et c'est replié.
- **09-…-replis-suite3 : utile mais il ne le lira pas.** Le texte long contient de vraies informations, comme « interdisent de revendre le vélo pendant deux à cinq ans » ou « Strasbourg arrête l'aide au VAE le 31 décembre 2026 ». C'est un bloc de 20 lignes sans intertitre.
- **09-…-suite3 : compris.** La FAQ (« Existe-t-il encore une prime de l'État… ? », « Faut-il demander l'aide avant d'acheter ? ») est pertinente. La question sur Île-de-France et Paris ne le concerne pas.
- **09-…-replis-1 : léger doute.** La liste « Où habitez-vous ? » ne propose pas la Région Nouvelle-Aquitaine. Il se demande s'il y a une aide régionale cumulable.

**Menu**
- **02-menu-1 et suite1 : compris.** « Règles, aides, coût » puis « Aides à l'achat » se trouvent vite. « Débridage » et « Speedbike » ne le concernent pas.

**Accueil**
- **01-accueil-1 : compris.** Le formulaire est lisible. « Affiner le calcul : 2 autres données » se comprend.
- **01-accueil-suite1 : coince fort.** Voir le point 2. Le lien « Étape suivante : … Les aides à l'achat → » est le bon chemin vers sa question, mais il arrive juste après un échec.
- **01-accueil-replis-1 à suite3 : compris.** Six marques seulement dans la liste « Marque », ce qui confirme un petit catalogue.
- **01-accueil-suite2 à suite5 : compris.** De belles photos, des lignes du type « Dès 3 499 € · 710 Wh · ≈ 130 km · 25,6 kg ». Tout est au-dessus de 2 999 €. Le Tern GSD à 6 850 € est hors sujet pour lui.
- **01-accueil-suite5 et suite6 : compris.** « Quatre questions avant d'acheter », dont « Quelle aide chez moi ? Plus d'aide de l'État : celles des villes et régions », est un bon raccourci, mais il arrive au 6e écran.
- **01-accueil-suite6 et suite7 : compris.** « Forfait mobilités durables, plafond 2026 : 600 € » l'intéresse beaucoup, puisqu'il est salarié. Ce n'est expliqué ni ici ni sur la page Prime.
- **01-accueil-suite7 à suite9 : compris.** Le tableau des 6 vélos est clair. Le format « 97 à 97 km » et « 140 à 140 km » fait bizarre.
- **01-accueil-suite10 et suite11 : compris.** FAQ et pied de page sans problème.

**Vélo ou voiture**
- **03-…-1 et replis : compris.** « Ligne P.6 de la carte grise » est une bonne aide.
- **03-…-suite2 : compris.** « Économie par an avec le vélo 1 179 € » se lit bien. Le bloc « Exemple… — pas votre résultat » est clair.
- **03-…-suite3 : coince.** « un entretien que vous réglez vous-même » : il comprend « que je répare moi-même ? ».
- **03-…-replis-suite2 : manque.** « Aide à l'achat reçue : 0 € » ne reprend pas les 250 € de la page Prime, alors que le site affirme « Vos réponses sont gardées pour les autres pages ». Les captures ont été faites sur un téléphone neuf, donc je ne peux pas trancher.

**Prime, sans réponses**
- **04-…-1 : compris.** « Choisir une collectivité » est clair.

## 4. Chaque fonction

| Fonction | Trouvée | Comprise | Utile pour lui | Évidence |
|---|---|---|---|---|
| Simulateur d'aide locale | Oui (menu, lien de l'accueil) | Oui, sauf le revenu | Oui, mais montant « au mieux » | 4/5 |
| Info « plus de prime de l'État » | Oui, en en-tête | Oui | Très | 5/5 |
| Comparateur « Quel vélo pour vous ? » | Oui | Oui | Non : aucun vélo sous 2 999 € | 3/5 |
| Vélo ou voiture | Oui | Oui | Moyen (il veut d'abord la prime) | 4/5 |
| Forfait mobilités durables | Seulement en chiffre sur l'accueil | Non expliqué | Potentiellement 600 €/an | 2/5 |
| Détails et Sources (replis) | Oui | Oui | Conditions importantes cachées | 3/5 |
| Mémoire des réponses, « Oublier mes réponses » | Oui | Oui | Rassurant | 4/5 |

## 5. Enchaînement et navigation

- Le menu est bien rangé et le fil d'Ariane est présent.
- Les « Étape suivante » relient bien les pages : accueil vers aides, voiture vers aides.
- Il manque le lien inverse, de la page Prime vers le comparateur filtré à son prix, puis vers le calcul vélo ou voiture avec l'aide déjà déduite.
- Le gros défaut est l'entrée depuis Google : la page d'accueil (« comparatif des modèles ») commence par un échec à un budget courant, avant de l'envoyer vers les aides.

## 6. Difficultés classées

1. **Accueil, « Aucune fiche à ce prix » sur l'exemple par défaut (01-accueil-suite1).** Il conclut que le site n'est pas fait pour lui et risque de partir avant de voir les aides.
   - Recommandation : ne jamais afficher par défaut un exemple qui échoue. Mettre le budget par défaut à 3 500 €, ou montrer le vélo le plus proche sans le gros « ATTENTION ».
   - Texte proposé : « Aucun des 6 vélos comparés ne descend sous 2 999 €. Le plus proche : UTO PRO20 à 2 999 €, moins 250 € d'aide possible selon votre ville. »
2. **Page Prime, « 250 € » affiché comme son aide sans question sur les revenus (09-suite1).** Il croit qu'il touchera 250 €, alors qu'il touchera peut-être 100 € ou 0 €.
   - Recommandation : ajouter une question « Revenu fiscal de référence par part » avec trois tranches, ou un bouton « Je ne sais pas ».
   - Texte proposé : « Entre 0 € et 250 € selon vos revenus. Au-delà de 24 900 € par part : pas d'aide. »
3. **« Règle : 100 % du prix payé, 250 € au plus » (09-suite1).** Cette ligne contredit le barème à paliers juste au-dessus.
   - Texte proposé : « Règle : forfait selon les revenus, jamais plus que le prix du vélo. »
4. **Nombre coupé « 7 / 100 € » (09-suite1).** On lit « 7 », puis « 100 € ». Il faut une espace insécable dans les montants.
5. **« revenu fiscal de référence par part » sans explication.**
   - Texte proposé, en ajout : « (ligne en haut de votre avis d'impôt, divisée par votre nombre de parts : 1 si vous vivez seul) ».
6. **Forfait mobilités durables absent de la page Prime.** Pour un salarié, cette aide peut dépasser l'aide de la métropole.
   - Recommandation : ajouter un encart sous le résultat.
   - Texte proposé : « Salarié ? Votre employeur peut aussi vous verser jusqu'à 600 € par an (forfait mobilités durables). Demandez-le aux RH. »
7. **« Étape suivante » sans lien (09-suite1).**
   - Texte proposé : « Faites la demande sur le site de Bordeaux Métropole → (lien), avec une facture à votre nom. Pas besoin de la faire avant l'achat. » Cette dernière phrase est à vérifier avant de la publier.
8. **Conditions repliées dans « Détails ».** « Chez un professionnel », « dans la limite des crédits » et « interdiction de revendre deux à cinq ans » sont décisives avant d'acheter.
   - Recommandation : les sortir en trois puces visibles sous le montant.

## 7. À garder

- L'en-tête de la page Prime, qui répond en une phrase : « La prime vélo électrique de l'État a disparu le 14 février 2025 ».
- Le formulaire court : collectivité, type, prix.
- Les blocs « Exemple… — pas votre résultat ».
- « Ne vend aucun vélo, aucune commission » et « Vos réponses… ne sont envoyées nulle part ».
- Les « Étape suivante » qui relient les pages.
- Les vraies photos, avec une ligne prix · Wh · km · kg par vélo.
- « Ligne P.6 de la carte grise ».
- La FAQ qui reprend sa question mot pour mot.

## 8. Notes

Clarté : 7/10
Facilité : 7/10
Utilité : 7/10

Je n'ai ouvert aucune image de la référence facultative. Je n'ai donc pas vérifié si les réponses saisies sur la page Prime sont bien reprises dans le calcul vélo ou voiture : les captures viennent de téléphones neufs.