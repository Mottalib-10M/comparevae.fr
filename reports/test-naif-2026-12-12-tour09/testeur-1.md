# Test naïf comparevae.fr, tour 09, testeur 1

Persona : Claire, 46 ans, assistante de direction à Lille. Elle veut un vélo électrique d'environ 2 200 € et cherche l'aide qu'elle peut toucher chez elle. Elle lit sur son téléphone dans le métro, pressée.
Avant d'arriver : un résultat Google « Vélo électrique : comparatif des modèles et coût réel 2026 », Compare VAE, icône rouge vélo + éclair.
Cas tapé : page « Prime vélo électrique », « Ma ville n'est pas dans la liste », prix 2 200 €.

---

## 1. Concept

**Après 5 secondes (accueil, `01-accueil-1.png`)** : « C'est un comparateur de vélos électriques, comme annoncé sur Google. » Le titre « Vélo électrique : comparer les modèles, l'autonomie et le coût réel » colle mot pour mot au résultat Google, le logo rouge avec le vélo et l'éclair aussi : elle sait qu'elle est au bon endroit. Elle note au passage « les outils pour l'aide locale », ce qui est sa question, mais ce n'est pas un lien.

**Après 5 secondes (page de son cas, `08-…-1.png`)** : « La prime de l'État n'existe plus, il reste des aides locales, je choisis ma ville. » C'est limpide, le titre « Prime vélo électrique 2026 : les aides qui restent » répond à ce qu'elle cherche.

**Après 2 minutes** : « Le site liste les aides de quelques grandes villes. Lille n'y est pas. Pour moi il me dit en gros : cherchez vous-même sur le site de votre mairie ou de la métropole, et demandez aux RH le forfait mobilités. » Elle comprend aussi que le site compare 13 vélos avec prix et autonomie, et qu'il calcule ce que le vélo fait économiser par rapport à la voiture.

- **Clair ?** Oui pour le concept (comparateur + aides + coût). Le bénéfice pour *son* cas est faible.
- **Pour qui ?** Les acheteurs de VAE en France. Pour l'aide locale, surtout ceux des 11 à 14 collectivités listées (Paris, Lyon, Bordeaux, Nantes…).
- **Bénéfice concret pour elle** : apprendre que l'État ne donne plus rien (0 €), que son employeur peut lui verser « jusqu'à 600 € par an », et qu'il ne faut pas acheter avant d'avoir lu le règlement. Pas de montant pour Lille.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour le parcours, non pour la réponse.** Les écrans sont lisibles, les gros titres sont clairs, le formulaire est court. Ça décroche à trois endroits :

1. **La liste des villes** : elle doit faire défiler une liste alphabétique (Angers → Saint-Étienne) pour constater que Lille n'y est pas, sans savoir si c'est parce que Lille ne donne rien ou parce que le site ne l'a pas regardée.
2. **Le vocabulaire administratif** : « collectivité », « agglomération qui verse », « revenu fiscal de référence par part », « quotient familial », « forfait mobilités durables ». Une personne qui ne fait pas de démarches régulièrement bute dessus.
3. **Les mots techniques sur les autres pages** : « VAE » (expliqué une fois sur l'accueil), « Wh », « CV », « barème kilométrique », « case P.6 de la carte grise ».

## 3. Parcours écran par écran

| Fichier | Ce qu'elle croit / fait | Compris / coince |
|---|---|---|
| `08-fr-prime-velo-electrique-99-2200-1.png` | « Bonne page. L'État a supprimé la prime le 14 février 2025, je choisis ma ville. » Elle ouvre « Où habitez-vous ? » | **Compris.** Titre et sous-titre parfaits pour sa question. |
| `08-…-replis-1.png` (liste ouverte) | Elle cherche Lille entre « Île-de-France » et « Lyon » : rien. Pas de « Hauts-de-France » ni de « Métropole européenne de Lille » non plus. Elle choisit « Ma ville n'est pas dans la liste ». | **Coince.** Déception immédiate. Sur la capture, la liste déborde à droite de la carte (« Marseille (Aix-Marseille-Provence (ZFE de… », « Montpellier Méditerranée Mét… » coupés). |
| `08-…-1.png` / `suite1` (type, prix) | « Vélo à assistance électrique » est déjà choisi, elle tape 2 200 €. | **Compris.** « Prix payé, TTC » est clair. |
| `08-…-suite1.png` (résultat) | « ATTENTION — À vérifier chez vous ». « Ville hors de notre liste : où chercher votre aide — 3 vérifications ». État : 0 €. Région… mairie : « cherchez "aide achat vélo électrique" sur le site de chacune ». Employeur : « jusqu'à 600 € par an ». | **À moitié.** Honnête et utile (le forfait employeur est une vraie piste), mais aucun chiffre pour elle. Elle se demande à quoi a servi de taper 2 200 € : le prix n'apparaît nulle part dans la réponse. « 3 vérifications » alors que la première (État) n'est pas une vérification, c'est un fait (0 €). |
| `08-…-suite2.png` | « Achetez seulement après avoir lu le règlement… demande après l'achat ». Puis « Étape suivante : Déposez la demande sur le site de la collectivité ». | **Coince un peu.** « La collectivité » : laquelle ? Elle n'en a pas, puisque sa ville n'est pas listée. « Vos réponses sont gardées… ne sont envoyées nulle part » la rassure. |
| `08-…-suite2.png` (texte sous la carte) | Rappel du 14 février 2025, « Lire la suite de cette réponse ». | Compris, mais redit ce qu'elle sait déjà. |
| `08-…-replis-suite3.png` (suite ouverte) | « 14 d'entre elles… de 200 € … à 800 € au mieux à Nantes… revenu fiscal de référence par part… interdisent de revendre le vélo pendant deux à cinq ans ». | **Utile mais lourd** : elle en tire un ordre de grandeur (200 à 800 €) et des pièges (revente interdite, achat chez un pro). « 14 collectivités » alors qu'elle n'en a compté que 11 dans la liste jusqu'à Saint-Étienne : petite incohérence perçue (Strasbourg est citée dans le texte, peut-être plus bas dans la liste). |
| `08-…-suite3.png` | « Guide complet : règles, exceptions, exemples », questions fréquentes. « Peut-on cumuler l'aide d'Île-de-France Mobilités et celle de Paris ? » | Les questions sont bien posées, mais aucune ne parle d'elle (pas de « Et si ma ville n'est pas listée ? »). |
| `08-…-suite4.png` / `suite5` | « Vélos et outils à voir aussi », Sources, « Rédigé par Radif Partners », « Mis à jour le 12 décembre 2026 ». | Rassurant : daté, signé, sourcé. |
| `02-menu-1.png` / `suite1` | Menu en trois groupes ; « Aides à l'achat » est sous « Règles, aides, coût ». | **Compris**, elle le trouve en 5 s. |
| `01-accueil-1.png` | Titre conforme à Google, simulateur « Quel vélo électrique pour vous ? » avec un budget de 3 500 €. | Compris. Aucun lien « aides » visible dans le premier écran (seulement « Vélo ou voiture » et « Balades et retraite »). |
| `01-accueil-suite1.png` / `replis-suite2` | Cadre jaune « Exemple : tous les types, budget de 3 500 € — pas votre résultat ». 6 vélos avec prix, km, poids. | **Très clair**, l'étiquette « pas votre résultat » évite la confusion. |
| `01-accueil-suite2.png` / `replis-suite3` | « Étape suivante… regardez l'aide de votre ville avant d'acheter. Les aides à l'achat → » puis « Quatre questions avant d'acheter » dont « Quelle aide chez moi ? ». | Compris : c'est ici que la question de l'aide apparaît sur l'accueil, au 3e écran. |
| `01-accueil-suite3` à `suite9` | Vélos en photo par usage (ville, cargo, montagne), prix « Dès … », batterie, km, poids. | Compris et agréable. Elle repère l'Engwe à 1 699 € et le Btwin LD 920 E à 2 500 € proches de son budget. Les « Wh » ne lui parlent pas. |
| `01-accueil-suite11.png` | « Ce qui fait un VAE, en quatre chiffres » : 250 W, 25 km/h, 600 €, 0 €. | Lisible. Le « 600 € » du forfait est utile pour elle. |
| `01-accueil-suite12.png` | Tableau des 13 vélos côte à côte. « 5,6 Wh/km » | Trop technique pour elle, elle survole. |
| `03-fr-velo-electrique-ou-voiture-1.png` | Calcul vélo/voiture : 8 km, 4 jours, 2 500 €. | Compris. Champs simples. |
| `03-…-replis-suite1.png` | « Voiture remplacée : puissance fiscale » 3 CV… « case P.6 de la carte grise ». | Aide bienvenue, mais la notion de CV la fait hésiter. |
| `03-…-replis-suite2.png` | « Affiner le calcul : 5 autres données » : aide reçue 0 €, forfait employeur 0 €… | Compris. Elle aurait aimé que l'aide trouvée sur la page précédente s'y reporte, mais elle n'en a pas trouvé. |
| `03-…-replis-suite3.png` / `suite2` | « Exemple… — pas votre résultat », « 1 678 € » économisés par an, « vélo payé en 18 mois », « 5 892 € » sur 5 ans. | **Très parlant.** Les chiffres se tiennent (2 500 / 1 678 ≈ 18 mois). |
| `03-…-suite3.png` à `suite6` | Explication du barème, FAQ, liens, signature. | Compris ; le lien « Aides à l'achat : les aides de 14 collectivités, montant calculé » renvoie à la page où elle n'a rien trouvé. |

## 4. Chaque fonction

| Fonction | Trouvée ? | Comprise ? | Utile pour elle ? | Évidence /5 |
|---|---|---|---|---|
| Aide à l'achat par collectivité | Oui (menu, accueil écran 3, liens « Étape suivante ») | Oui | **Peu** : Lille absente, réponse générique sans montant | 4/5 |
| Cas « Ma ville n'est pas dans la liste » | Oui, en tête de liste | Oui | Moyen : pistes (mairie, agglomération, RH), pas de chiffre | 4/5 |
| Champ « Prix payé, TTC » | Oui | Oui | **Aucun effet visible** dans son cas | 3/5 |
| Forfait mobilités durables (employeur) | Oui, dans le résultat et sur l'accueil | Moyennement (terme administratif) | **Oui**, la seule piste chiffrée pour elle | 3/5 |
| Comparateur de vélos par budget (accueil) | Oui, dès le premier écran | Oui | Oui pour choisir un vélo vers 2 200 € | 5/5 |
| Fiches vélos en photo | Oui | Oui (sauf Wh) | Oui | 4/5 |
| Vélo ou voiture : le coût | Oui (accueil, menu, liens) | Oui, avec un peu d'effort sur CV et barème | Secondaire, mais motivant | 4/5 |
| Questions fréquentes | Oui | Oui | Faible pour elle (Paris/IDF, occasion) | 3/5 |
| Sources, signature, date | Oui | Oui | Rassurant | 4/5 |
| Mémoire des réponses / « Oublier mes réponses » | Oui | Oui | Rassurant | 4/5 |

## 5. Enchaînement et navigation

- Du Google « comparatif des modèles et coût réel » à l'accueil : cohérent. Mais si elle avait atterri sur l'accueil avec sa question d'aide, le premier écran ne lui propose pas « aides » : elle doit descendre jusqu'à « Étape suivante… Les aides à l'achat → » ou « Quelle aide chez moi ? », ou ouvrir le menu.
- Le fil d'Ariane « Accueil / Aides à l'achat » et le menu à trois groupes sont clairs ; « Aides à l'achat » se trouve vite.
- Les blocs « Étape suivante » relient bien les pages entre elles (accueil → aides, coût → aides). En revanche, de la page aides, l'étape suivante l'envoie vers « le site de la collectivité » sans lien, sans nom : c'est un cul-de-sac pour une ville hors liste.
- Les étiquettes « Exemple… — pas votre résultat » sur l'accueil et la page coût évitent de croire à un résultat personnel : bon réflexe, cohérent d'une page à l'autre.
- Petite incohérence : « 14 collectivités » annoncées (page coût et texte de la page aides) contre 11 noms visibles dans la liste jusqu'à Saint-Étienne.
- Sur la capture de la liste ouverte, les intitulés longs dépassent la carte et la page s'élargit vers la droite.

## 6. Difficultés classées

1. **Lille absente, et aucun mot sur pourquoi** — `08-…-replis-1.png`, `08-…-suite1.png`.
   Vécu : « Je suis dans la 4e métropole de France et elle n'est pas là. Est-ce que Lille ne donne rien, ou est-ce que le site ne sait pas ? » Elle repart chercher sur Google.
   Recommandation : ajouter la Métropole européenne de Lille et la région Hauts-de-France à la liste (avec « pas d'aide en 2026 » si c'est le cas, c'est déjà une réponse). Pour les villes hors liste, dire ce que le site sait : « Nous n'avons pas relevé d'aide pour votre ville. Les 14 collectivités vérifiées le 12 décembre 2026 sont : … »

2. **Le prix tapé ne sert à rien dans la réponse** — `08-…-suite1.png`.
   Vécu : « J'ai tapé 2 200 € pour rien ? »
   Recommandation : soit masquer le champ prix tant qu'aucune ville n'est choisie, soit l'utiliser : « Sur 2 200 €, une aide locale typique de 200 à 800 € ramènerait le prix entre 1 400 € et 2 000 €. Avec le forfait employeur (jusqu'à 600 €/an), il pourrait baisser encore. »

3. **« Étape suivante » qui renvoie à une collectivité inconnue** — `08-…-suite2.png`.
   Vécu : « Quelle collectivité ? C'est justement ce que je cherche. »
   Texte de remplacement : « Étape suivante : cherchez "aide vélo électrique" suivi du nom de votre métropole ou de votre région, lisez le règlement, puis achetez chez un professionnel avec une facture à votre nom. »

4. **« 3 vérifications » dont une n'en est pas une** — `08-…-suite1.png`.
   Vécu : « L'État, c'est 0 €, il n'y a rien à vérifier. »
   Texte de remplacement : « Ville hors de notre liste : 2 pistes à vérifier » (mairie/métropole/région, employeur), avec l'État en ligne d'information.

5. **Vocabulaire administratif** — `08-…-suite1.png`, `08-…-replis-suite3.png`.
   « collectivité », « c'est souvent l'agglomération qui verse », « revenu fiscal de référence par part », « quotient familial », « forfait mobilités durables ».
   Textes de remplacement : « Région, département, métropole ou mairie » au lieu de « collectivité » ; « Employeur : il peut vous rembourser jusqu'à 600 € par an pour venir au travail à vélo (forfait mobilités durables). Ce n'est pas obligatoire dans le privé : demandez aux ressources humaines. »

6. **L'aide n'est pas visible dans le premier écran de l'accueil** — `01-accueil-1.png`.
   Vécu : « Je cherche l'aide, je vois un choix de vélo à 3 500 €. » La mention « les outils pour l'aide locale » n'est pas cliquable.
   Recommandation : ajouter un troisième lien sous le titre, au même format que les deux autres : « Quelle aide chez moi en 2026 → ».

7. **Écart entre « 14 collectivités » et la liste** — `08-…-replis-1.png`, `03-…-suite5.png`.
   Vécu : « On m'en promet 14, j'en compte 11. »
   Recommandation : vérifier que la liste complète est visible (Strasbourg, Grenoble cités dans le texte) ou harmoniser le nombre.

8. **Liste déroulante qui déborde** — `08-…-replis-1.png`, `08-…-replis-suite1.png`.
   Sur la capture, « Marseille (Aix-Marseille-Provence (ZFE de… » et « Montpellier (Montpellier Méditerranée Mét… » sortent de la carte et élargissent la page.
   Recommandation : raccourcir les intitulés (« Marseille (métropole) », « Montpellier (métropole) ») ; la parenthèse « ZFE » ne lui dit rien.

## 7. À garder

- Le titre de la page aides et sa phrase d'entrée : « La prime vélo électrique de l'État a disparu le 14 février 2025. Restent les aides des villes, métropoles et régions : choisissez la vôtre. » Réponse immédiate, sans détour.
- L'option « Ma ville n'est pas dans la liste », placée en tête : elle ne se sent pas exclue.
- Le rappel « Achetez seulement après avoir lu le règlement… demande après l'achat, dans un délai fixé, avec une facture à votre nom » : le conseil qui peut lui éviter de perdre l'aide.
- La ligne « Employeur : forfait mobilités durables, jusqu'à 600 € par an ».
- « Vos réponses… restent sur cet appareil et ne sont envoyées nulle part. »
- Les cadres jaunes « Exemple… — pas votre résultat ».
- Le calcul vélo/voiture : « 1 678 € », « vélo payé en 18 mois ».
- Les fiches vélos en photo avec prix, km et poids sur une ligne.
- Signature, date « Mis à jour le 12 décembre 2026 », sources, « ne vend aucun vélo, aucune commission ».

## 8. Notes

Clarté : 7/10
Facilité : 6/10
Utilité : 5/10

(Clarté : elle sait dès le premier écran que c'est un comparateur et que l'État ne donne plus rien. Facilité : elle arrive au résultat vite mais hésite devant la liste sans Lille et devant une étape suivante sans destinataire. Utilité : une réponse générale (où chercher, forfait employeur), pas la sienne ; sous 6 parce qu'aucun montant ni aucune piste propre à Lille n'apparaît.)
