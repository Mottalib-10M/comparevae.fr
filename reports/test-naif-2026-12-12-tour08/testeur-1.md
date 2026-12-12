# Test naïf comparevae.fr — tour 08 — testeur 1

Persona : Sophie, 41 ans, comptable à Lille, 12 km aller en voiture (qu'elle vendrait), vise un VAE vers 2 000 €, veut savoir en combien de temps il est remboursé. Lit vite, peu de patience.

Avant le site : résultat Google « Vélo électrique : comparatif des modèles et coût réel 2026 », icône rouge vélo + éclair.

Base : 40 captures du lot, ouvertes dans l'ordre. Cas tapé : page « Vélo ou voiture : le coût », 12 km, 2 000 €.

---

## 1. Concept

**Après 5 s (accueil, `01-accueil-1.png`)** : « Un comparateur de vélos électriques, avec les prix et un calcul du coût face à la voiture. » Le titre « Vélo électrique : comparer les modèles, l'autonomie et le coût réel » correspond mot pour mot à ce qu'elle a vu sur Google, et l'icône rouge est la même que dans le résultat. Elle sait qu'elle est au bon endroit. Le mot « coût réel » l'accroche, puisque c'est sa question.

**Après 2 min** : « Il y a trois choses : une liste de vélos qu'on filtre par budget, une calculette vélo contre voiture, et une page sur les aides des villes. C'est indépendant, ça ne vend rien. » Le bandeau « ne vend aucun vélo, aucune commission » la rassure.

**Clair ?** Oui pour le « quoi ». Pour qui : quelqu'un qui hésite à acheter un VAE, surtout pour le trajet du travail. Bénéfice concret pour elle : un chiffre « vélo payé en 10 mois » et « 2 593 € » économisés par an. Elle a sa réponse.

Bémol : sur l'accueil, la réponse à sa question n'est pas l'outil du haut. Le premier outil est « Quel vélo électrique pour vous ? » (filtre par budget). Le calcul vélo contre voiture n'est qu'une carte, « Rentable face à la voiture ? », environ trois écrans plus bas.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour l'essentiel, avec quelques mots qui décrochent.** Une personne pressée tape sa distance et son prix et lit un résultat. Là où ça décroche :

- « VAE » est dans le nom du site et dans l'intro de sa page (« ce que coûte vraiment un VAE ») sans être expliqué sur cette page. Il ne l'est que sur l'accueil (« vélos à assistance électrique (VAE) »).
- « barème kilométrique » arrive dès la deuxième ligne de sa page. Une comptable connaît le terme, d'autres ne le connaîtront pas. L'explication (« la moyenne officielle utilisée par les impôts ») ne vient qu'en dessous du résultat.
- « Forfait mobilités durables » : jargon RH, sans aide en ligne sauf « Facultatif pour l'employeur privé ; plafond de 600 € en 2026 », caché dans le repli.
- « Puissance fiscale », « CV » : le rappel « case P.6 de la carte grise ; une citadine fait souvent 4 ou 5 CV » est très bien fait.
- « Wh », « Nm », « mode mixte (5,6 Wh/km) » sur l'accueil : trop technique pour un public large, mais ça ne bloque pas.

## 3. Parcours écran par écran

| Fichier | Ce qu'elle croit / fait | Compris / coince |
|---|---|---|
| `08-…-12-2000-1.png` | Titre « Vélo électrique ou voiture : le coût réel de votre trajet ». C'est exactement sa question. Elle voit 12 km, « Jours à vélo par semaine : 4 », 2 000 €, puis « Je m'en sépare ou je n'en rachète pas » déjà choisi. | **Compris.** Petit doute : « 4 jours ? Moi j'y vais 5 jours. » Elle peut rater ce réglage, qui est pré-rempli. |
| `08-…-suite1.png` | Choix de la voiture : 3 à 7 CV, essence ou électrique. « Je m'en sépare » correspond à son cas (elle vendrait la voiture). Ensuite vient un bloc « Affiner le calcul : 5 autres données » avec une liste « Pour l'instant : Aide à l'achat reçue : 0 € … ». | **Compris**, mais c'est long avant le résultat. Elle doit faire défiler un écran et demi de réglages avant de voir un chiffre. Elle se demande si elle doit tout remplir. La phrase « Elles changent le résultat » l'inquiète un peu. |
| `08-…-suite2.png` | Le résultat. En petit et en gris : « Économisé chaque année si le vélo remplace la voiture : vélo payé en 10 mois ». En très gros : « 2 593 € ». Ensuite : voiture 2 748 € sur 4 320 km, vélo 155 €/an, « Économisé sur 5 ans, achat du vélo déduit 10 963 € ». | **Compris**, réponse trouvée. Mais **la réponse à SA question (10 mois) est dans la petite ligne grise**, et le gros chiffre répond à une autre question (l'économie par an). Une lectrice rapide retient « 2 593 € » et risque de chercher encore « en combien de temps ». Les chiffres sont cohérents : 12 × 2 × 4 × 45 = 4 320 km, et 2 000 / 2 593 ≈ 9,3 mois, arrondi à 10. |
| `08-…-suite3.png` | Encadré « Étape suivante : Regardez si votre ville ou votre région verse une aide… Aides à l'achat par collectivité → ». Ensuite : Détails, Sources, « Vos réponses sont gardées… Oublier mes réponses ». | **Compris.** L'étape suivante est logique pour elle (Lille ?). |
| `08-…-suite4.png` | Texte de méthode (barème du ministère, Tarif Bleu 0,2001 €/kWh), « Lire la suite », éditeur, « Guide complet », FAQ. | Elle ne lit pas. Ça rassure (sources datées), sans plus. |
| `08-…-suite5.png` / `-suite6.png` | FAQ, « Vélos et outils à voir aussi » (Aides, Vélo de ville, Batterie), Sources, « Rédigé par Radif Partners », pied de page. | **Compris.** « Vélo de ville » est un bon rebond pour choisir un modèle. |
| `08-…-replis-1.png` / `-replis-suite1.png` | La liste des jours (1 à 7) est ouverte : 4 est sélectionné. | **Compris.** |
| `08-…-replis-suite2.png` / `-suite3.png` | « Affiner » ouvert : 5 champs (aide 0 €, forfait 0 €, 45 semaines, 5 ans, entretien 150 €). | **Compris.** Le résumé « Pour l'instant : … » répète les mêmes valeurs juste au-dessus des champs, donc elle lit deux fois la même chose. |
| `02-menu-1.png` / `-suite1.png` | Menu en trois blocs : « En ville, au travail », « Chemins et loisirs », « Règles, aides, coût ». « Vélo ou voiture : le coût » est dans le troisième. | **Compris.** Rangement lisible. Elle aurait toutefois cherché le calcul de coût plutôt sous « au travail » que sous « Règles ». |
| `01-accueil-1.png` | Titre conforme à Google, sous-titre qui annonce « le coût face à la voiture ». Outil « Quel vélo électrique pour vous ? », budget 3 500 €. | **Compris**, mais **coince** : elle cherche le calcul de coût et tombe sur un filtre de modèles. Rien dans le premier écran ne mène directement au calcul. |
| `01-accueil-suite1.png` | Bandeau jaune « Exemple : tous les types, budget de 3 500 € — pas votre résultat », puis « 6 vélos » avec prix et autonomie. | **Compris.** Le bandeau « Exemple » est clair. Pour son budget de 2 000 €, elle voit l'Engwe à 1 699 € et le Btwin à 2 500 €. |
| `01-accueil-suite2.png` / `-suite3.png` | « Quatre questions avant d'acheter » : « Rentable face à la voiture ? Votre trajet chiffré avec le barème kilométrique. » | **Compris.** C'est là qu'elle trouve sa porte d'entrée, mais au troisième écran. |
| `01-accueil-suite3.png` à `-suite10.png` | Fiches photo par usage (ville, enfants, montagne), prix « Dès … », Wh, km par charge, poids, crédits photo. | **Compris.** Agréable et concret. Le bandeau « Photo en cadre droit : ce modèle existe en cadre bas » est utile. Les mentions « Photo sous licence libre : Matti Blume, CC BY-SA 4.0 » répétées partout font du bruit. |
| `01-accueil-suite11.png` / `-suite12.png` | « Ce qui fait un VAE, en quatre chiffres » (250 W, 25 km/h, 600 €, 0 €) puis le tableau « Les 13 vélos côte à côte ». | **Compris.** Le « 0 € d'aide de l'État » est une info qui compte pour elle. Le tableau n'est pas pour elle. |
| `01-accueil-replis-*.png` | Listes ouvertes : types, marques, « Peu importe / Oui, indispensable ». | **Compris.** |
| `03-fr-prime-velo-electrique-1.png` | « Prime vélo électrique 2026 : les aides qui restent ». « Où habitez-vous ? Choisir une collectivité. » | **Compris.** |
| `03-…-replis-1.png` / `-replis-suite1.png` | La liste des collectivités : Île-de-France, Paris, Lyon, Bordeaux, Toulouse, Aix-Marseille, Nantes, Strasbourg, Montpellier, Rouen, Toulon… | **Coince : pas de Lille ni de Métropole Européenne de Lille dans ce qui est visible.** Elle conclut « rien pour moi » sans être sûre : il n'y a pas d'option « Ma ville n'est pas dans la liste ». Dans la capture, la liste ouverte déborde aussi de l'écran à droite (le ☰ est poussé hors cadre). |
| `03-…-suite1.png` à `-suite4.png` | Tant qu'aucune ville n'est choisie : « Choisir une collectivité. Faites votre choix pour voir le résultat. » Puis texte, FAQ, liens. | **Compris.** Le texte « Nous avons lu… 14 d'entre elles » confirme une liste fermée, sans dire quoi faire si on n'y est pas. |
| `03-…-replis-suite2.png` / `-suite3.png` | Texte complet, puis le guide avec le tableau par collectivité. | **Compris**, mais long. |
| `04-fr-velo-electrique-pliant-1.png` | « Vélo électrique pliant : poids, batterie et prix », même outil que l'accueil, filtré sur Pliant. | **Compris.** Cohérent avec l'accueil. Pas son sujet. |

## 4. Chaque fonction

| Fonction | Trouvée ? | Comprise ? | Utile pour elle ? | Évidence /5 |
|---|---|---|---|---|
| Calcul vélo contre voiture | Oui, directement depuis la page, et en 3 écrans depuis l'accueil | Oui | **Très**, c'est sa question | 4/5 (le délai de remboursement est en petit) |
| Choix « Je m'en sépare / Je la garde » | Oui | Oui, l'explication sous les boutons est nette | Oui | 5/5 |
| Puissance fiscale (CV) | Oui | Oui, grâce à « case P.6 » | Oui | 5/5 |
| « Affiner le calcul : 5 autres données » | Oui | Plutôt, sauf « Forfait mobilités durables » | Moyenne (aide = 0 à Lille ?) | 3/5 |
| Filtre « Quel vélo électrique pour vous ? » | Oui (accueil) | Oui, le bandeau « Exemple » est clair | Oui pour choisir un modèle vers 2 000 € | 4/5 |
| Aides par collectivité | Oui (lien « Étape suivante », menu) | Oui | **Non** : Lille n'est pas visible dans la liste | 3/5 |
| Fiches photo par usage | Oui | Oui | Moyenne (une seule fiche proche de 2 000 €) | 4/5 |
| Tableau « 13 vélos côte à côte » | Oui | Oui, mais technique | Faible | 3/5 |
| Mémoire des réponses / « Oublier mes réponses » | Oui | Oui | Faible, mais rassurant | 4/5 |
| Menu ☰ | Oui | Oui | Oui | 4/5 |

## 5. Enchaînement et navigation

- **Depuis Google vers l'accueil** : le titre correspond, l'icône aussi, donc la confiance est bonne. Mais il n'y a pas de raccourci vers le calcul de coût en haut de page. Le sous-titre en parle (« le coût face à la voiture ») sans lien.
- **Sur sa page** : l'ordre champs, réglages, résultat, étape suivante est logique. Le résultat arrive tard sur mobile (environ 1,5 écran de réglages avant).
- **Étape suivante vers les aides** : enchaînement naturel, mais l'impasse pour Lille casse l'élan.
- **Fil d'Ariane** « Accueil / Vélo ou voiture : le coût » présent : bien.
- **Menu** : clair. La rubrique « Règles, aides, coût » mélange réglementaire et calcul. « Vélo ou voiture : le coût » serait aussi attendu sous « En ville, au travail ».
- **Cohérence entre écrans** : bonne (même outil, mêmes « Affiner », mêmes « Étape suivante »). Une seule incohérence de forme : sur l'accueil le budget part de 3 500 €, alors qu'elle a 2 000 € en tête. C'est un exemple, et il est annoncé comme tel.

## 6. Difficultés classées

1. **La réponse à sa question est en petit, la grosse valeur répond à autre chose** — `08-…-suite2.png`.
   Vécu : elle lit « 2 593 € » en gros et cherche encore « en combien de temps ». Le « vélo payé en 10 mois » est noyé dans une ligne grise.
   Recommandation : faire du délai le chiffre principal, ou au moins le mettre au même niveau.
   Texte de remplacement : titre gros « **Vélo remboursé en 10 mois** », puis dessous « 2 593 € économisés chaque année si le vélo remplace la voiture ».

2. **Lille absente de la liste des aides, et pas de sortie prévue** — `03-…-replis-1.png`.
   Vécu : « Rien pour moi ? ou ils ne l'ont pas mise ? » Elle repart sans savoir.
   Recommandation : ajouter la Métropole Européenne de Lille si elle aide, et dans tous les cas une option de fin de liste.
   Texte : « **Ma ville n'est pas dans la liste** : pas d'aide trouvée chez nous, vérifiez auprès de votre mairie ou région. »

3. **Accueil : pas d'accès direct au calcul de coût** — `01-accueil-1.png`.
   Vécu : elle venait pour le « coût réel » et tombe sur un filtre de modèles. Il faut trois écrans pour trouver « Rentable face à la voiture ? ».
   Recommandation : un lien visible sous le sous-titre de l'accueil.
   Texte : « **Combien économisez-vous face à la voiture ? Faire le calcul →** »

4. **Trop de réglages avant le résultat sur mobile** — `08-…-1.png` puis `-suite1.png`.
   Vécu : CV, motorisation, « Affiner », et toujours pas de chiffre. Elle hésite à continuer.
   Recommandation : remonter le résultat juste après distance et prix, ou afficher un rappel du résultat (« Vélo remboursé en 10 mois ↓ ») en haut du formulaire.

5. **« 4 jours par semaine » pré-rempli, facile à rater** — `08-…-1.png`.
   Vécu : elle ne voit pas que le calcul suppose 4 jours alors qu'elle travaille 5. Résultat faussé sans qu'elle s'en rende compte.
   Recommandation : le rappeler dans le résultat.
   Texte : « Calcul pour 12 km aller, **4 jours par semaine**, 45 semaines par an. »

6. **Jargon non expliqué sur sa page : « VAE », « barème kilométrique », « Forfait mobilités durables »** — `08-…-1.png`, `-suite1.png`.
   Vécu : le sigle VAE n'est pas défini sur cette page. « Forfait mobilités durables » : « c'est quoi, je dois demander à mon patron ? »
   Textes :
   - intro : « …et ce que coûte vraiment un vélo électrique (VAE). »
   - sous le champ forfait, visible sans ouvrir : « Somme que votre employeur peut vous verser si vous venez à vélo (jusqu'à 600 € par an, non obligatoire dans le privé). »

7. **Résumé « Pour l'instant : … » qui doublonne les champs une fois le repli ouvert** — `08-…-replis-suite2.png`.
   Vécu : elle lit deux fois les mêmes valeurs et se demande lesquelles comptent.
   Recommandation : masquer le résumé quand le repli est ouvert.

8. **Crédits photo répétés sous chaque fiche** — `01-accueil-suite3.png` à `-suite10.png`.
   Vécu : bruit visuel en lecture rapide.
   Recommandation : texte plus petit et plus pâle, ou un crédit groupé en bas de section.

## 7. À garder

- La correspondance exacte entre le titre Google et le titre de l'accueil, et la même icône.
- Le titre de sa page, « Vélo électrique ou voiture : le coût réel de votre trajet » : c'est sa question telle quelle.
- Les boutons « Je m'en sépare ou je n'en rachète pas / Je la garde pour le reste », avec l'explication en dessous.
- « Chevaux fiscaux, case P.6 de la carte grise ; une citadine fait souvent 4 ou 5 CV. »
- Le détail du calcul (km par an, coût voiture, coût vélo, économie sur 5 ans) : des chiffres vérifiables et cohérents.
- « Parking et péage ne sont pas comptés » : une honnêteté qui rassure.
- L'encadré « Étape suivante » qui mène aux aides.
- Le bandeau jaune « Exemple : … — pas votre résultat ».
- « ne vend aucun vélo, aucune commission » et les dates de relecture.
- « Vos réponses sont gardées… ne sont envoyées nulle part. Oublier mes réponses ».

## 8. Notes

Clarté : 8/10
Facilité : 7/10
Utilité : 8/10
