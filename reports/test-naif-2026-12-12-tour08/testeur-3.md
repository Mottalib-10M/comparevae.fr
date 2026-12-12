# Test naïf comparevae.fr, tour 08, testeur 3

**Persona** : Monique, 64 ans, jeune retraitée à Angers. Elle fait des sorties de 40 km sur la Loire à Vélo, veut un cadre facile à enjamber, budget 4 000 €. Elle est peu à l'aise avec le téléphone et lit lentement.
**Avant le site**, elle a vu sur Google « Vélo électrique : comparatif des modèles et coût réel 2026 » (Compare VAE), avec une icône rouge vélo et éclair.
**Son cas** : la page « Balades, loisirs, retraite », avec une sortie de 40 km, 2 sorties par semaine, un budget de 4 000 € et « Cadre bas : Oui » (captures 10).

---

## 1. Concept

**Après 5 s (accueil, `01-accueil-1.png`)** : « Vélo électrique : comparer les modèles, l'autonomie et le coût réel ». Elle comprend : « c'est un site qui compare des vélos électriques ». Le titre reprend celui de Google, ce qui rassure : elle est au bon endroit. L'icône rouge vélo et éclair est la même que sur Google. En revanche, rien ne lui dit « ce site est aussi pour vous » : le premier écran parle de « VAE », d'« autonomie recalculée », d'« aide locale » et de « coût face à la voiture ». Elle a déjà une voiture et ne cherche pas à la remplacer.

**Après 2 min (page Balades, `10-…-1.png` à `suite2`)** : elle a compris. On indique la longueur de sa sortie et son budget, et le site donne la liste des vélos qui font la balade sans recharger, « les plus légers d'abord ». Le bénéfice concret est réel : 5 noms, avec poids, prix et « 1 sortie » ou « 2 sorties par charge ». Elle peut aller chez un vélociste avec cette liste.

**Clair ?** Oui pour « comparateur ». Il est en revanche peu clair que le site s'adresse aussi à quelqu'un qui roule pour le plaisir : l'accueil parle de ville, de travail, d'enfants et de montagne, jamais de balade ou de retraite.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict** : oui une fois qu'elle est sur la bonne page, avec des décrochages avant et après.
- **Avant** : depuis l'accueil, rien ne mène visiblement à « Balades, loisirs, retraite ». Le menu ☰ la range sous « Chemins et loisirs », à côté de « VTT électrique », « Fatbike » et « Draisienne électrique » (`02-menu-1.png`). Une retraitée qui fait la Loire à Vélo ne se reconnaît pas dans « VTT, fatbike, draisienne ».
- **Sur la page** : des mots décrochent, comme « VTC » (pour elle, ce sont les chauffeurs type Uber, même si la parenthèse le corrige), « Wh », « assistance moyenne » et « un quart de réserve ».
- **Après** : deux des trois premiers vélos de « sa » liste ne ressemblent pas à ce qu'elle a demandé (un pliant à petites roues, et un VanMoof photographié cadre droit). L'aide d'Angers n'existe pas dans la page des aides.

## 3. Parcours écran par écran

| Écran | Ce qu'elle croit / fait | Compris / coince |
|---|---|---|
| `10-fr-vtc-electrique-40-4000-2-1.png` | Titre « Vélo électrique pour la balade et la retraite (VTC, vélo tout chemin) ». « Enfin, c'est pour moi. » Elle lit le chapeau : « Indiquez la longueur de vos sorties ». Le formulaire est grand et lisible : 40 km, 2, 4 000 €, « Cadre bas, facile à enjamber » sur Oui. | **Compris.** Le mot « retraite » la touche. « VTC » la fait tiquer une seconde. Elle se demande à quoi sert « Sorties par semaine » : ça ne change pas la liste. |
| `…-suite1.png` | « 5 vélos », chacun avec poids, prix et nombre de sorties par charge. | **Compris**, c'est le cœur. **Coince** sur le premier nom, « UTO PRO20 (ex-Eovolt Afternoon Pro) » : jargon de marque, et « ex- » ne lui dit rien. « 1 sortie par charge » est ambigu : ça suffit, ou c'est juste ? |
| `…-suite1.png` (bas) | « Autonomie estimée en assistance moyenne, avec un quart de réserve : une sortie de 40 km demande 50 km d'autonomie. » | **À moitié.** Le 40 → 50 rassure, mais « assistance moyenne » et « quart de réserve » demandent une relecture. |
| `…-suite2.png` | « Étape suivante : Essayez le plus léger de la liste chez un vélociste ». Puis « Vos réponses sont gardées… » et « Électricité pour 4 160 km par an : environ 5 € ». | **Compris**, conseil concret. Le plus léger est le pliant, alors qu'elle ne veut pas un pliant. Le 4 160 km l'étonne (« je n'ai jamais dit ça ») : il vient des 2 sorties × 52 semaines, mais ce n'est écrit nulle part. Les 5 € rassurent. |
| `…-suite2.png` (bas) | « Toutes nos fiches de cette page, tous budgets (7) ». La première fiche porte un bandeau rose « Photo en cadre droit : ce modèle existe en cadre bas, facile à enjamber, au même prix. » | **Coince.** Elle a demandé un cadre bas et la première photo montre un cadre haut. Le bandeau explique, mais elle doit le lire avant de regarder la photo. |
| `…-suite3.png` | Specialized Turbo Tero, puis UTO PRO20 en photo : un pliant à petites roues. | **Coince.** « Ce n'est pas un vélo pour 40 km sur la Loire, c'est un vélo de citadin. » Pourtant, c'est le n° 1 de sa liste. |
| `…-suite4.png` | Btwin LD 940 E « à cadre bas », photo conforme, 2 500 €. Brompton à 4 299 €. | **Compris.** Le Btwin est le premier vélo qui lui « parle ». Le Brompton dépasse son budget, mais le titre dit « tous budgets ». |
| `…-suite5.png` | « Cadre droit ; existe en cadre bas (S6 Open). » La photo montre un VanMoof cadre haut. Puis Engwe, cadre carbone, sans mention de cadre bas. | **Coince.** Dans la liste du haut, il est écrit « VanMoof S6 » et non « S6 Open ». Elle ne sait pas lequel acheter. L'Engwe ne fait pas partie de sa liste de 5 : pourquoi est-il là ? |
| `…-suite6.png` | Canyon Pathlite:ON 7 SUV cadre bas : « Cadre bas, équipé pour la randonnée. » Puis le texte « Le VTC, ou vélo tout chemin, est le vélo des balades… chemins de halage et voies vertes ». | **Compris**, et c'est le passage le plus parlant pour elle (voies vertes, halage). Il arrive tout en bas, après 6 écrans. |
| `…-replis-1.png`, `replis-suite1` à `suite3` | Liste « Sorties par semaine » de 1 à 7 ; le reste est identique. | **Compris.** Rien de nouveau. |
| `02-menu-1.png`, `02-menu-suite1.png` | Le menu montre trois rubriques. « Balades, loisirs, retraite » est sous « Chemins et loisirs », et « Cadre bas, facile à enjamber » sous « En ville, au travail ». | **Coince.** Ses deux besoins sont rangés dans deux rubriques différentes. Rien ne dit dans quelle rubrique regarder. |
| `01-accueil-1.png` | Elle arrive ici depuis Google. Titre clair, formulaire « Quel vélo électrique pour vous ? », budget pré-rempli à 3 500 €. | **Compris** (c'est un comparateur). **Coince** : elle ne voit pas d'entrée « balade ». |
| `01-accueil-replis-1.png` | Liste « Type de vélo » : Ville et trajets, Polyvalent chemins faciles, VTT, Cargo, Pliant, Fatbike, Speed bike. | **Coince.** Ni « balade » ni « loisir ». « Polyvalent, chemins faciles » est peut-être le bon choix, mais elle n'en est pas sûre. |
| `01-accueil-replis-suite1.png` | « Affiner le calcul : 2 autres données ». Cadre bas : « Peu importe / Oui, indispensable ». | **Compris** une fois ouvert. Il faut savoir appuyer sur ce repli. Le mot « données » la gêne (« données de quoi ? »). Le libellé dit « Oui, indispensable » ici et « Oui » sur la page Balades. |
| `01-accueil-replis-suite2.png`, `01-accueil-suite1.png` | Encadré jaune : « Exemple : tous les types, budget de 3 500 € — pas votre résultat. » Puis « 6 vélos ». | **Compris**, l'encadré jaune est honnête. L'« Étape suivante » parle de « Véligo Location » et d'Île-de-France : « Je suis à Angers, ça ne me concerne pas. » |
| `01-accueil-suite2.png`, `suite3` | « Quatre questions avant d'acheter » : voiture, aide, cyclomoteur, kilomètres. | **À moitié.** « Quelle aide chez moi ? » l'intéresse. « Vélo ou cyclomoteur ? » lui fait peur (« faut-il un permis ? »). |
| `01-accueil-suite3.png` à `suite9` | Sections « En ville et pour aller au travail », « Pour porter des enfants ou des courses », « Pour les chemins et la montagne ». | **Coince.** Aucune section « balade, loisir ». Le Canyon cadre bas « équipé pour la randonnée » est rangé sous « En ville et pour aller au travail ». |
| `01-accueil-suite10.png` à `suite12` | VTT à 5 500 €, puis « Ce qui fait un VAE, en quatre chiffres » (250 W, 25 km/h, 600 €, 0 €), puis le tableau des 13 vélos. | **À moitié.** « Aide de l'État : 0 € » est clair. Elle ne comprend pas « Forfait mobilités durables » : c'est une aide de l'employeur, et elle est retraitée. Le tableau contient « 5,6 Wh/km » et « Nm » : trop technique pour elle. |
| `03-fr-prime-velo-electrique-1.png` | « Prime vélo électrique 2026 : les aides qui restent ». « Où habitez-vous ? » | **Compris**, le formulaire est clair. |
| `03-…-replis-1.png` | Liste : Île-de-France, Paris, Lyon, Bordeaux, Toulouse, Aix-Marseille, Nantes, Strasbourg, Montpellier, Rouen, Toulon. | **Coince fort.** Angers n'y est pas. Elle ne sait pas si cela veut dire « pas d'aide à Angers » ou « le site ne connaît pas Angers ». Rien ne le dit. Sur cette capture, la liste dépasse aussi à droite et le bouton ☰ est coupé. |
| `03-…-suite1.png`, `replis-suite2` | « Choisir une collectivité — Faites votre choix pour voir le résultat. » Texte : 14 collectivités, de 200 € à 800 €. | **Compris.** Elle note que le texte parle de 14 collectivités alors que la liste en montre 11 (la Région Occitanie et Saint-Étienne, citées, n'y apparaissent pas). Pas de mention des Pays de la Loire. |
| `03-…-suite2.png` à `suite4` | Questions fréquentes, « Vélos et outils à voir aussi », « Rédigé par Radif Partners », « ne vend aucun vélo, aucune commission ». | **Compris.** « Aucune commission » la rassure. Les questions fréquentes parlent de Paris et d'Île-de-France. |
| `04-fr-velo-electrique-pliant-1.png` | Page Pliant : « il doit monter dans un train, un coffre ». | **Compris.** Ça ne la concerne pas, ce qui l'aide à écarter l'UTO PRO20. |

## 4. Chaque fonction

| Fonction | Trouvée ? | Comprise ? | Utile pour elle ? | Évidence /5 |
|---|---|---|---|---|
| Outil « Pour vos balades : quel vélo, et combien de sorties par charge ? » | Oui une fois sur la page, difficile depuis l'accueil | Oui | **Très**, c'est sa question | 3/5 (accès), 4/5 (usage) |
| Résultat « 5 vélos » | Oui, juste sous le formulaire | Oui, sauf « 1 sortie par charge » et les noms | Oui, mais l'ordre (le pliant en tête) et le VanMoof sans « Open » la trompent | 3/5 |
| Choix « Cadre bas, facile à enjamber » | Oui sur la page Balades ; caché dans un repli sur l'accueil | Oui, la formulation est parfaite | Essentiel | 4/5 (Balades), 2/5 (accueil) |
| « Sorties par semaine » | Oui | Pas à quoi ça sert | Ne sert qu'aux « 5 € d'électricité » | 2/5 |
| « Étape suivante » | Oui | Oui | Oui (essayer chez un vélociste) | 4/5 |
| « Vos réponses sont gardées… Oublier mes réponses » | Oui | Oui | Rassurant | 4/5 |
| Fiches photo « tous budgets » | Oui | Les bandeaux « cadre droit / existe en cadre bas » se comprennent, mais contredisent la photo | Moyen | 3/5 |
| Comparateur de l'accueil « Quel vélo électrique pour vous ? » | Oui, premier écran | Oui, avec l'encadré « Exemple » | Moyen : pas de type « balade » | 3/5 |
| Menu ☰ | Oui | Les rubriques sont mal rangées pour elle | Moyen | 2/5 |
| Aides à l'achat | Oui (lien « Les aides à l'achat → ») | Oui | **Nul pour Angers** : pas dans la liste | 2/5 |
| « Quatre questions avant d'acheter » | Oui | Titres clairs, sous-titres techniques | Faible | 3/5 |
| Tableau des 13 vélos | Oui | Partiellement (Wh, Nm, « Autonomie estimée/annoncée ») | Faible | 2/5 |
| Bouton EN | Visible | Oui | Inutile pour elle | — |

## 5. Enchaînement et navigation

- **Google vers l'accueil** : cohérent (même titre, même icône rouge).
- **Accueil vers sa page** : c'est le maillon faible. L'accueil ne propose ni section ni choix « balade, loisir, retraite ». Il faut ouvrir ☰, deviner que « Chemins et loisirs » contient « Balades, loisirs, retraite », et ignorer « Cadre bas » rangé ailleurs. Monique, qui lit lentement, risque de rester sur l'accueil avec « Polyvalent, chemins faciles » ou « Tous les types », sans cadre bas, puisque ce choix est replié.
- **Dans sa page** : bon enchaînement (formulaire, résultat, conseil, lien vers les aides). Le résultat arrive tout de suite sous le formulaire, ce qui est très bien.
- **Vers les aides** : le lien est bien placé, mais la page ne connaît pas Angers. Elle ne propose rien en repli, pas même un renvoi vers sa région ou sa mairie.
- **Cohérence entre écrans** :
  - « Oui » ici, « Oui, indispensable » là.
  - « assistance moyenne » ici, « mode mixte » là.
  - « VanMoof S6 » dans la liste, « existe en cadre bas (S6 Open) » dans la fiche.
  - Le Canyon « équipé pour la randonnée » est rangé sous « En ville et pour aller au travail ».

## 6. Difficultés classées

1. **Accueil sans porte d'entrée « balade / retraite »** (`01-accueil-1.png`, `01-accueil-replis-1.png`, `02-menu-1.png`)
   **Vécu** : « Je viens pour la Loire à Vélo, on me parle de ville, d'enfants, de montagne. » Elle ne trouve sa page que si elle ose ouvrir ☰ et devine la rubrique.
   **Recommandation** : ajouter « Balades et loisirs » dans la liste « Type de vélo » de l'accueil, et une section d'accueil du même nom. Dans le menu, renommer la rubrique pour qu'elle se reconnaisse.
   **Texte** : rubrique « Chemins et loisirs » → « **Balades, chemins et loisirs** », avec le sous-titre « Balade, retraite, VTT, occasion » ; dans la liste Type, ajouter « **Balade, loisir, retraite** ».

2. **Le n° 1 de « sa » liste est un pliant à petites roues** (`…-suite1.png`, `…-suite3.png`)
   **Vécu** : « On me propose en premier un petit vélo pliant pour faire 40 km ? » Elle doute de toute la liste.
   **Recommandation** : sur la page Balades, signaler le pliant dans la ligne du résultat, ou ne pas le classer en tête pour un usage balade.
   **Texte** : « UTO PRO20 (ex-Eovolt Afternoon Pro) » → « **UTO PRO20 — pliant, petites roues** · 21 kg · 2 999 € · 1 sortie par charge ».

3. **Cadre bas demandé, mais le modèle cité est en cadre droit** (`…-suite1.png`, `…-suite2.png`, `…-suite5.png`)
   **Vécu** : la liste dit « VanMoof S6 », et la photo et la fiche montrent un cadre haut. « Lequel dois-je demander au magasin ? »
   **Recommandation** : quand « Cadre bas : Oui » est choisi, nommer la version à cadre bas dans le résultat.
   **Texte** : « VanMoof S6 » → « **VanMoof S6 Open (cadre bas)** » ; « Specialized Turbo Tero 4.0 EQ » → « **Specialized Turbo Tero 4.0 EQ, version cadre bas** ».

4. **Angers absent des aides, sans explication** (`03-fr-prime-velo-electrique-replis-1.png`)
   **Vécu** : « Pas d'Angers. Il n'y a rien chez moi, ou ils n'ont pas regardé ? »
   **Recommandation** : ajouter en fin de liste un choix « Ma ville n'est pas dans la liste », qui affiche quoi faire.
   **Texte** : « **Ma ville n'est pas dans la liste** » → résultat : « Nous n'avons pas trouvé d'aide en cours pour votre ville. Demandez à votre mairie ou à votre région avant d'acheter : certaines aides doivent être demandées avant l'achat. »

5. **« 1 sortie par charge » est ambigu** (`…-suite1.png`)
   **Vécu** : « Une sortie, c'est juste ? Je risque de tomber en panne au retour ? »
   **Texte** : « 1 sortie par charge » → « **1 sortie de 40 km, puis recharge** » ; « 2 sorties par charge » → « **2 sorties de 40 km sans recharger** ».

6. **Jargon dans la note sous le résultat et dans les fiches** (`…-suite1.png`, `01-accueil-suite11.png`, `suite12`)
   **Vécu** : « assistance moyenne », « un quart de réserve », « Wh », « Nm », « 5,6 Wh/km » : elle saute ces lignes.
   **Texte** : « Autonomie estimée en assistance moyenne, avec un quart de réserve : une sortie de 40 km demande 50 km d'autonomie. » → « **Nous gardons une marge : pour 40 km, nous demandons au vélo d'en tenir 50. Côtes, vent et froid font baisser l'autonomie.** »

7. **« Sorties par semaine » et « 4 160 km par an » sont incompris** (`…-1.png`, `…-suite2.png`)
   **Vécu** : « À quoi sert ce choix ? D'où sortent 4 160 km ? »
   **Texte** : « Électricité pour 4 160 km par an : environ 5 €. » → « **2 sorties de 40 km par semaine, soit 4 160 km par an : environ 5 € d'électricité.** »

8. **Accueil : étape suivante et forfait centrés sur l'Île-de-France et le travail** (`01-accueil-replis-suite3.png`, `01-accueil-suite11.png`)
   **Vécu** : « Véligo Location, forfait mobilités durables : ce n'est pas pour une retraitée d'Angers. »
   **Texte** : « (en Île-de-France : Véligo Location) » → « **(beaucoup de villes louent des vélos électriques au mois)** » ; « Forfait mobilités durables, plafond 2026 » → « **Forfait mobilités durables (payé par l'employeur), plafond 2026** ».

## 7. À garder

- Le titre « Vélo électrique pour la balade et la retraite » : elle se sent visée.
- « Cadre bas, facile à enjamber » : c'est exactement ses mots.
- Le résultat juste sous le formulaire, en grand (« 5 vélos »), avec poids, prix et sorties par charge.
- « les plus légers d'abord » et « le poids se sent surtout à l'arrêt, pour le sortir et le ranger » : un conseil concret et juste pour elle.
- « Vos réponses sont gardées… ne sont envoyées nulle part », et « ne vend aucun vélo, aucune commission » : rassurant.
- L'encadré jaune « Exemple… pas votre résultat » sur l'accueil : honnête.
- Les bandeaux « Photo en cadre droit : ce modèle existe en cadre bas » : la bonne idée. Il reste à l'appliquer aussi au nom dans la liste.
- Le paragraphe « chemins de halage et voies vertes » : très parlant, à remonter plus haut.
- « Aide de l'État : 0 € » : direct.

## 8. Notes

Clarté : 7/10
Facilité : 6/10
Utilité : 7/10
