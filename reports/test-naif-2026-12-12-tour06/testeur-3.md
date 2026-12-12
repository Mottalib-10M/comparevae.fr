# Test naïf comparevae.fr, tour 06, testeur 3

**Persona :** Léa, 33 ans, infirmière à Nantes, deux enfants de 2 et 5 ans. Elle veut remplacer la seconde voiture par un vélo cargo électrique, budget 5 000 €. Elle compare beaucoup avant d'acheter.
**Avant le site :** un résultat Google « Vélo électrique : comparatif des modèles et coût réel 2026 » de Compare VAE, avec une icône rouge (vélo et éclair).
**Son cas :** la page « Vélo cargo », avec un budget de 5 000 € tapé (captures `10-…`).
**Images ouvertes :** les 40 du lot, dans l'ordre. En référence, j'ai ouvert seulement `05-fr-velo-cargo-electrique-1.png` et `-suite1.png`, pour vérifier ce que montre la page cargo avant toute saisie.

---

## 1. Concept

**Après 5 secondes (sur `10-…-1`) :** « C'est une page de comparaison de vélos cargo électriques. Il y a un petit formulaire avec mon budget, et ça va me dire lesquels rentrent dedans. » Le titre « Vélo cargo électrique : biporteur, triporteur ou rallongé » et le chapeau « Un vélo cargo électrique transporte enfants et courses à la place d'une voiture » parlent exactement de son projet. Le logo rouge vélo-éclair est le même que dans Google : elle est au bon endroit.

**Après 2 minutes :** « C'est un comparateur indépendant, qui ne vend rien ("ne vend aucun vélo, aucune commission"). Il a des fiches de vélos avec le prix de la marque et une autonomie recalculée pour tous. Il a aussi des outils : les aides locales, et vélo contre voiture. Mais en vélo cargo, il n'y a que 3 modèles ("Nos 3 fiches vont de 4 399 € … à 6 850 €"). Sur tout le site, il y en a 13 ("Les 13 vélos électriques côte à côte"). »

- **Clair ?** Oui pour le principe. Le mot « comparateur » laisse attendre un catalogue large ; elle découvre qu'il est très petit.
- **Pour qui ?** Des acheteurs de VAE en France qui veulent des prix et une autonomie comparables, plus les aides et le coût face à la voiture.
- **Bénéfice concret pour elle :** en une saisie, elle obtient deux vélos dans son budget (O2feel Equo 5 Adventure à 4 399 €, Btwin F900E à 5 000 €) avec l'autonomie et le poids. Elle a aussi une piste pour les aides locales et un calcul vélo contre voiture. Pour une « grosse comparatrice », c'est un début, pas une décision.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour le parcours principal (type + budget → liste). C'est moins clair dès qu'on entre dans le vocabulaire technique et dans la logique des listes.**

Les points où ça décroche :
- **Sigle « VAE »** : il n'est pas expliqué sur la page cargo. Il y est même opposé au cargo (« Il coûte plus cher qu'un VAE »), alors qu'un cargo électrique est aussi un VAE. Elle se demande : « ce n'est donc pas un VAE ? »
- **« Wh », « mode mixte », « ≈ 112 km par charge »** : elle comprend « km », pas « batterie 630 Wh » ni « mode mixte ».
- **« Biporteur / triporteur / rallongé / longtail »** : la définition existe, mais plus bas, dans un paragraphe (`suite3`), après les cartes. Le titre emploie les mots avant de les expliquer.
- **« Affiner le calcul : 2 autres données »** : elle ne voit pas de calcul, seulement une liste filtrée. Le mot « données » fait administratif.
- **La liste à photos sous l'outil n'est pas filtrée** : le Tern GSD S10 à 6 850 € arrive en premier, juste après « 2 vélos » dans son budget. Rien ne dit qu'il est hors budget.

## 3. Parcours écran par écran

| Fichier | Ce qu'elle croit / fait | Compris / coince |
|---|---|---|
| `10-…-5000-1` | Bon sujet, son budget est déjà tapé (5 000 €), type « Cargo, enfants, charges ». Le bloc « Affiner le calcul : 2 autres données / Elles changent le résultat. Pour l'instant : Cadre bas… Peu importe / Marque : Toutes les marques » est lisible. | **Compris.** Petite gêne : « VAE » non expliqué, « calcul » pour un filtre. |
| `10-…-suite1` | « Vélos dans votre budget **2 vélos** » : O2feel Equo 5 Adventure 4 399 € · ≈ 96 km, Btwin F900E biporteur famille 5 000 € · ≈ 112 km · 66 kg. Encadré « Étape suivante » puis « Vos réponses sont gardées… Oublier mes réponses ». | **Compris**, et rassurant (rien n'est envoyé). **Coince :** l'exemple de l'étape suivante est « en Île-de-France : Véligo Location ». Elle est à Nantes : « et chez moi ? ». Le poids manque pour l'O2feel, alors qu'il est donné pour le Btwin. |
| `10-…-suite2` | Les cartes à photos commencent par **Tern GSD S10, Dès 6 850 €**. | **Coince :** « je viens de lire 2 vélos dans mon budget, pourquoi on m'en montre un à 6 850 € en premier ? ». Pas de type (biporteur / longtail) sous le Tern, alors que les deux autres en ont un. |
| `10-…-suite3` | Btwin F900E « Biporteur : caisse avant pour deux enfants » : c'est ce qu'elle cherche (2 enfants). O2feel « Longtail : enfants assis à l'arrière ». Puis le paragraphe qui définit enfin biporteur, triporteur et rallongé. | **Compris**, utile. **Coince :** « Dès 5 000 € » : le « Dès » lui fait craindre des options (siège, capote de pluie) en plus, et donc de dépasser son budget. Le texte parle de trois formes, mais aucun triporteur n'a de fiche. |
| `10-…-suite4` | « Lire la suite de cette réponse », mention éditeur indépendant, « Guide complet : règles, exceptions, exemples », FAQ « Biporteur ou triporteur électrique : lequel choisir ? », « Quelle aide pour un vélo cargo électrique en 2026 ? », « Faut-il une assurance… ». | **Compris.** Les questions de la FAQ sont exactement les siennes ; elle les ouvrirait. |
| `10-…-suite5` | « Vélos et outils à voir aussi » : Aides à l'achat (« les aides de 14 collectivités »), Vélo ou voiture, Assurance. | **Compris.** Elle se demande si Nantes fait partie des 14. |
| `10-…-suite6` | « Rédigé par Radif Partners… Mis à jour le 12 décembre 2026 ». | Rassurant (date récente). |
| `10-…-replis-1` | La liste des types est ouverte : Tous les types, Ville et trajets, … Cargo, enfants, charges, … | **Compris.** |
| `10-…-replis-suite1` | « Cadre bas, facile à enjamber » : Peu importe / Oui, indispensable ; liste des 12 marques. | **Compris.** Ce choix ne compte pas pour elle. La liste propose des marques qui n'ont aucun cargo (Brompton, VanMoof, Canyon…) : si elle en choisit une, risque de résultat vide. |
| `10-…-replis-suite2/3` | Même résultat à 2 vélos, puis les cartes. | Cohérent avec l'écran non replié. |
| `02-menu-1 / suite1` | Trois rubriques : « En ville, au travail » (avec Vélo cargo), « Chemins et loisirs », « Règles, aides, coût » (Aides à l'achat, Vélo ou voiture : le coût, Assurance, Batterie et autonomie, Comparatif). | **Compris**, menu court et clair. « Vélo cargo » rangé sous « En ville, au travail » se trouve facilement. « Comparatif », seul en bas, reste flou : comparatif de quoi ? |
| `01-accueil-1` | « Vélo électrique : comparer les modèles, l'autonomie et le coût réel ». Le chapeau explique VAE. Formulaire « Tous les types / 3 500 € ». | **Compris** : c'est le titre vu dans Google, le concept est clair dès le premier écran. |
| `01-accueil-replis-*`, `suite1`, `suite2` | Encadré jaune « Exemple : tous les types, budget de 3 500 € — pas votre résultat », 6 vélos, aucun cargo. | **Compris** : elle sait qu'il faut changer le type et le budget. |
| `01-accueil-suite2/3` | « Quatre questions avant d'acheter » : Rentable face à la voiture ?, Quelle aide chez moi ?, Vélo ou cyclomoteur ?, Combien de kilomètres ? | **Compris**, très parlant. « Quelle aide chez moi ? » est sa question n° 2. |
| `01-accueil-suite3 → 9` | Cartes par usage : ville, puis « Pour porter des enfants ou des courses » (Tern, Btwin F900E, O2feel), puis chemins. | **Compris.** Rubrique « enfants » bien nommée. Il faut défiler longtemps pour l'atteindre. |
| `01-accueil-suite11/12` | « Ce qui fait un VAE, en quatre chiffres » : 250 W, 25 km/h, Forfait mobilités durables 600 €, Aide de l'État 0 €. Puis le tableau « Les 13 vélos électriques côte à côte ». | **Compris.** « Aide de l'État 0 € » la refroidit mais l'informe. « Forfait mobilités durables » : elle ne sait pas si son hôpital le verse. « 5,6 Wh/km » : jargon. |
| `03-…-voiture-1` | « Vélo électrique ou voiture : le coût réel de votre trajet » : distance jusqu'au travail 8 km, 4 jours, prix du vélo 2 500 €, « Et la voiture ? Je m'en sépare… ». | **Compris.** L'option « Je m'en sépare ou je n'en rachète pas » colle à son projet. **Coince :** tout est pensé « domicile-travail ». Son usage, c'est crèche + école + courses + horaires d'infirmière. Le prix proposé est 2 500 €, pas un prix de cargo. |
| `03-…-replis-*` | Puissance fiscale (« case P.6 de la carte grise »), motorisation, 5 réglages repliés (aide reçue, forfait mobilités, 45 semaines, 5 ans, entretien 150 €). | **Compris**, l'aide sur la carte grise est appréciée. Le résultat est l'exemple de 2 500 €. |
| `03-…-suite1 → 3` | « Exemple : 8 km… — pas votre résultat », « Économisé chaque année… vélo payé en 18 mois : 1 678 € », détail voiture 1 832 €, vélo 153 €, « sur 5 ans… 5 892 € ». | **Compris** et motivant. Les chiffres se recoupent (2 880 km = 8 × 2 × 4 × 45). |
| `03-…-suite4/5` | Méthode (barème kilométrique, kWh à 0,2001 €), FAQ, liens, Sources. | Sérieux. Long à lire pour elle. |
| *Réf.* `05-…-cargo-1 / suite1` | Page cargo **avant saisie** : type « Cargo, enfants, charges », budget 3 500 €. L'encadré jaune dit « Exemple : **tous les types**, budget de 3 500 € ». Le résultat dit « ATTENTION **Aucune fiche à ce prix** ». | **Incohérent et décourageant** : l'encadré annonce « tous les types » alors que le formulaire affiche « Cargo ». La première chose qu'elle verrait en arrivant de Google est un « ATTENTION / Aucune fiche » orange. |

## 4. Fonctions

| Fonction | Trouvée ? | Comprise ? | Utile pour elle ? | Évidence /5 |
|---|---|---|---|---|
| Filtre type + budget (« Quel vélo électrique pour vous ? ») | Oui, en haut de la page | Oui | Oui, 2 vélos dans son budget | **5** |
| « Affiner le calcul » (cadre bas, marque) | Oui | Oui, malgré le mot « calcul » | Faible pour elle | 4 |
| Liste du résultat (prix, km, poids) | Oui | Oui ; « ≈ km par charge » compris, « mode mixte » non | Oui, mais poids absent pour l'O2feel | 4 |
| Cartes photo avec ligne de type (biporteur / longtail) | Oui | Oui | Très utile (« caisse avant pour deux enfants ») | 3 (liste non filtrée, Tern hors budget en tête, sans type) |
| Étape suivante → aides à l'achat | Oui | Oui | Oui, mais l'exemple est l'Île-de-France | 4 |
| Mémoire des réponses / « Oublier mes réponses » | Oui | Oui | Rassurant | 4 |
| FAQ cargo (biporteur ou triporteur, aide 2026, assurance) | Oui | Oui | Exactement ses questions (réponses non vues) | 4 |
| Calcul vélo ou voiture | Oui (menu, accueil, page cargo) | Oui | Oui pour vendre la 2ᵉ voiture ; trajet pensé travail seulement | 4 |
| Tableau « Les 13 vélos côte à côte » (accueil) | Oui, tout en bas | Oui | Moyen : il n'y a que 3 cargos | 3 |
| Menu ☰ | Oui | Oui | Oui | 4 |
| Bouton EN | Vu | Oui | Non | — |

## 5. Enchaînement et navigation

- **Fil d'Ariane** « Accueil / Vélo cargo » : clair. La page cargo se suffit à elle-même pour son cas.
- **Ordre logique** : outil → résultat → étape suivante (essayer, puis regarder les aides) → cartes → explication → FAQ → liens. C'est un bon ordre pour une acheteuse.
- **Rupture** : la liste du résultat (2 vélos) et les cartes photo (3 vélos dont un à 6 850 € en tête) ne disent pas la même chose. Elle doit comprendre seule que les cartes sont « toute la gamme cargo du site ».
- **Lien entre les outils** : l'étape suivante renvoie vers les aides ; la page vélo ou voiture renvoie aussi vers les aides. Rien ne passe le prix du vélo choisi (4 399 € ou 5 000 €) dans le calcul vélo ou voiture. La page `03` affiche 2 500 €, mais elle a été capturée dans une autre session, donc je ne peux pas affirmer que la reprise ne marche pas.
- **Accueil → cargo** : sur l'accueil, il faut changer le type dans la liste ou défiler jusqu'à « Pour porter des enfants ou des courses ». Il n'y a pas de raccourci « enfants » en haut.

## 6. Difficultés classées

1. **Page cargo avant saisie (référence `05-…-1` et `suite1`) : incohérence et « Aucune fiche ».**
   *Vécu :* en arrivant de Google sur la page cargo, elle lit « Exemple : tous les types, budget de 3 500 € » alors que le formulaire affiche « Cargo », puis un gros « ATTENTION Aucune fiche à ce prix ». Première impression : « ce site n'a rien pour moi ».
   *Recommandation :* sur la page cargo, prendre par défaut un budget où au moins un cargo apparaît, et accorder l'encadré au type affiché.
   *Texte :* « Exemple : vélo cargo, budget de 5 000 € — pas votre résultat. Modifiez les réponses pour voir le vôtre. »

2. **Cartes photo non filtrées, Tern à 6 850 € en tête (`10-…-suite2`).**
   *Vécu :* « 2 vélos dans votre budget », puis le premier vélo montré en grand coûte 1 850 € de plus que son budget.
   *Recommandation :* trier les cartes par prix ou mettre d'abord ceux du budget, et marquer les autres.
   *Texte :* un bandeau sur la carte « Au-dessus de votre budget (5 000 €) » et un titre de bloc « Tous les vélos cargo du comparatif (3) ».

3. **Catalogue cargo très court, pas de triporteur (`10-…-suite3`).**
   *Vécu :* le titre promet « biporteur, triporteur ou rallongé », et « Nos 3 fiches » arrive tard. Elle, qui compare beaucoup, partira chercher ailleurs.
   *Recommandation :* annoncer le périmètre dès le résultat et ajouter au moins un triporteur et un biporteur plus courant.
   *Texte :* « 3 vélos cargo comparés à ce jour : 2 rallongés et 1 biporteur, pas encore de triporteur. »

4. **Aides locales : exemple francilien, Nantes invisible (`10-…-suite1`, `suite5`).**
   *Vécu :* « en Île-de-France : Véligo Location » ; « les aides de 14 collectivités ». Elle ne sait pas si Nantes Métropole en fait partie. Le chapeau promet que « les aides locales sont plus fortes », sans montant.
   *Recommandation :* demander la ville dans l'outil, ou citer quelques villes dans l'étape suivante.
   *Texte :* « Étape suivante : essayez-le chez un vélociste ou en location, puis regardez si votre ville ou votre région aide l'achat d'un cargo (souvent plus que pour un VAE classique). Les aides à l'achat → »

5. **« Dès 5 000 € » et accessoires enfants absents (`10-…-suite3`).**
   *Vécu :* son budget est pile 5 000 €. « Dès » lui fait craindre des options en plus (siège, ceintures, capote de pluie). Rien ne dit ce qui est inclus pour transporter deux enfants de 2 et 5 ans.
   *Recommandation :* ajouter sur chaque carte cargo une ligne « nombre d'enfants, âge, inclus ».
   *Texte :* « Biporteur : caisse avant pour deux enfants, banc et ceintures inclus ; capote de pluie en option. » (à adapter à la fiche réelle)

6. **« VAE » opposé au cargo, et jargon (`10-…-1`, `suite1`).**
   *Vécu :* « Il coûte plus cher qu'un VAE » : elle croit que le cargo n'est pas un VAE. Les mots « Wh » et « mode mixte » ne lui disent rien.
   *Texte :* « Il coûte plus cher qu'un vélo électrique classique, et les aides locales sont plus fortes. » Et : « autonomie estimée sur un parcours mêlant ville et petites côtes, même règle pour tous. »

7. **Données de fiche incomplètes (`10-…-suite1`, `suite2`).**
   *Vécu :* l'O2feel n'a pas de poids ; le Tern n'a pas sa ligne de type. Elle ne peut pas comparer les 3 sur les mêmes critères. Les 66 kg du Btwin ne lui disent pas si ça passe dans sa cave ou son ascenseur.
   *Recommandation :* mêmes champs pour tous (poids, type, nombre d'enfants, longueur).
   *Texte pour le Tern :* « Rallongé (longtail) : jusqu'à deux enfants à l'arrière, compact. » (à vérifier sur la fiche)

8. **Le calcul vélo ou voiture est pensé « travail » (`03-…-1`).**
   *Vécu :* « Distance jusqu'au travail (aller) », « Jours à vélo par semaine ». Son usage, c'est crèche, école et courses ; elle ne sait pas quoi taper. « Je m'en sépare ou je n'en rachète pas » lui parle, en revanche.
   *Texte :* « Distance moyenne par jour à vélo (travail, école, courses) » plutôt que « Distance jusqu'au travail (aller) ».

## 7. À garder

- Le titre et le chapeau de la page cargo : « transporte enfants et courses à la place d'une voiture » décrit exactement son projet.
- Le résultat immédiat et lisible : « 2 vélos », prix · km · poids sur une ligne.
- « Biporteur : caisse avant pour deux enfants » / « Longtail : enfants assis à l'arrière » : ces lignes l'aident vraiment à choisir.
- L'encadré « Étape suivante » (essayer avant d'acheter, puis les aides).
- « ne vend aucun vélo, aucune commission », « Prix public lu chez chaque marque », « même règle pour tous », date de mise à jour : tout cela crée de la confiance.
- « Vos réponses… restent sur cet appareil et ne sont envoyées nulle part. Oublier mes réponses. »
- L'encadré jaune « Exemple… — pas votre résultat » (sur l'accueil et la page voiture), à condition qu'il soit cohérent avec la page.
- Le calcul vélo ou voiture avec « Je m'en sépare ou je n'en rachète pas » et « case P.6 de la carte grise ».
- La FAQ cargo, avec exactement ses questions.
- Le menu court en trois rubriques.

## 8. Notes

Clarté : 7/10
Facilité : 8/10
Utilité : 6/10

*Clarté 7 :* dès le premier écran de la page cargo, elle sait ce que fait la page et pour qui. Le sigle VAE, le jargon (Wh, mode mixte) et les cartes non filtrées l'empêchent d'être sûre de tout. *Facilité 8 :* son résultat (2 vélos à 5 000 €) est là seule, en moins d'une minute. *Utilité 6 :* elle a une réponse, mais générale et mince : 3 fiches cargo, pas de triporteur, rien sur Nantes, rien sur les accessoires enfants ni le prix réel « tout compris ».
