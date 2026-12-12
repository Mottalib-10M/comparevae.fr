# Test naïf comparevae.fr, tour 07, testeur 2

Persona : Gérard, 71 ans, retraité à Annecy. Il fait des sorties de 20 km autour du lac avec sa femme, qui a déjà un vélo électrique. Son budget est de 2 500 €. Il n'aime pas les termes techniques et lit lentement.
Avant le site, il a seulement vu le résultat Google « Vélo électrique : comparatif des modèles et coût réel 2026 », de Compare VAE, avec une icône rouge montrant un vélo et un éclair.
Son cas : la page « Balades, loisirs, retraite » sur un téléphone neuf, avec 20 km et 2 500 € tapés.

---

## 1. Concept

**Après 5 secondes (accueil, `01-accueil-1.png`).** Le logo rouge avec le vélo et l'éclair est celui de Google : il est au bon endroit. Le titre « Vélo électrique : comparer les modèles, l'autonomie et le coût réel » reprend presque mot pour mot ce qu'il a lu sur Google. Il se dit : « C'est un site qui compare les vélos électriques. » Il ne voit rien encore qui parle de lui (la balade, la retraite). Il bute sur « VAE » dans le nom (expliqué dans la ligne du dessous, en petit) et sur « une autonomie recalculée de la même façon pour tous », qui reste abstrait pour lui. Il ne se sent pas concerné par « le coût face à la voiture » : il garde la voiture.

**Après 2 minutes (page Balades, `09-…-1.png` à `-suite1`).** Là, c'est limpide : « Vélo électrique pour la balade et la retraite ». Le mot « retraite » le vise directement. La phrase « Indiquez la longueur de vos sorties : l'outil garde les vélos qui la font sans recharger, les plus légers d'abord » lui dit quoi faire. Il tape 20 km et 2 500 €, et obtient « 2 vélos » avec le poids, le prix et le nombre de sorties par charge.

- **Clair ?** Oui, une fois sur la page Balades. Sur l'accueil, à moitié seulement.
- **Pour qui ?** Pour quelqu'un qui hésite entre plusieurs vélos électriques. La page Balades nomme explicitement les retraités.
- **Bénéfice concret :** il saura quels vélos tiennent sa sortie de 20 km dans son budget, et lequel est le plus léger. Il voit aussi que la recharge ne coûte presque rien (« environ 2 € »).

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour la page Balades, non pour l'accueil et les fiches.** Le formulaire de son cas utilise des mots simples (« Longueur d'une sortie (aller et retour) », « Sorties par semaine », « Budget maximum », « Cadre bas, facile à enjamber »). Le résultat est lisible. Ça décroche :
- dès que les chiffres techniques apparaissent : « batterie 710 Wh », « assistance moyenne », « mode mixte (5,6 Wh/km) », « Puissance nominale du moteur », « Bosch Performance Line CX, 120 Nm » ;
- sur les noms de rubriques du menu : « Speedbike », « Débridage », « Draisienne », « Fatbike », « Longtail », « biporteur » ;
- sur l'accueil : « Affiner le calcul : 2 autres données », « Vélo ou cyclomoteur ? Trois chiffres de la fiche décident de tout » (sibyllin), « Combien de kilomètres ? La batterie en Wh » ;
- sur la mention « CC BY-SA 4.0 » sous chaque photo. Elle l'intrigue : est-ce un modèle ? un code ?

## 3. Parcours écran par écran

| Fichier | Ce qu'il croit / fait | Compris / coince |
|---|---|---|
| `09-fr-vtc-electrique-20-2500-1.png` | « C'est pour moi : balade et retraite. » Il voit ses 20 km et 2 500 €. | Compris. « VTC » lui évoque d'abord les chauffeurs, mais le titre l'explique aussitôt (« vélo tout chemin »). « Sorties par semaine : 2 » est prérempli et il ne l'a pas touché. Cela lui convient à peu près. |
| `09-…-suite1.png` | Le résultat : « 2 vélos ». Engwe MapFour N1 Pro, « 19 kg · 1699 € · 2 sorties par charge ». Btwin LD 920 E et LD 940 E Connect, « 26 kg · 2 500 € · 4 sorties par charge ». | Compris. Il traduit tout seul : « avec le premier, je recharge après deux balades ». La note « une sortie de 20 km demande 25 km d'autonomie » le rassure : c'est prudent. **Coince** sur « Étape suivante : Essayez le plus léger de la liste chez un vélociste ». Le plus léger est l'Engwe, et plus bas sa fiche dit « vendu en ligne ». Où l'essayer ? Il hésite aussi sur « Peu importe » (cadre bas), choisi d'office : à 71 ans, c'est justement ce qui compte pour lui. |
| `09-…-suite2.png` | « Vos réponses sont gardées… ne sont envoyées nulle part » : rassuré. « Électricité pour 2 080 km par an : environ 2 € » : il refait le calcul (20 × 2 × 52) et sourit. Puis vient « Toutes nos fiches de cette page, tous budgets (7) ». | Compris. La première fiche montrée est un vélo à 3 499 €, au-dessus de son budget. Il se demande pourquoi on la met en premier. |
| `09-…-suite3.png` à `-suite6.png` | Il fait défiler les 7 fiches : Specialized 3 499 €, UTO pliant 2 999 €, Btwin 2 500 €, Brompton pliant 4 299 €, VanMoof 3 298 €, Engwe 1 699 €, Canyon cadre bas 2 999 €. | En partie. Deux pliants à petites roues dans une page « balade » : il s'interroge. Il voit « Dès 2 500 € » sur la fiche Btwin alors que l'outil disait « 2 500 € » : « Dès », donc peut-être plus cher ? Il remarque que le Canyon cadre bas (« équipé pour la randonnée ») n'était pas dans son résultat, à 2 999 € : 500 € de plus seulement. Il n'y a pas de repère pour dire si ça vaut le coup. Il voit « ≈ 64 km par charge » sur l'Engwe et « 2 sorties » dans l'outil : 64 ÷ 20 = 3, alors pourquoi 2 ? La réponse (le quart de réserve) est plus haut, mais il a pu l'oublier en faisant défiler. |
| `09-…-suite6.png` (bas) | Le texte explique ce qu'est un VTC. Lien « Lire la suite de cette réponse ». Pied de page : « ne vend aucun vélo, aucune commission ». | Compris. La mention d'indépendance le rassure. |
| `09-…-replis-1` à `-replis-suite3` | Menu « Sorties par semaine » ouvert (de 1 à 7). Le reste est identique. | Compris. |
| `02-menu-1.png`, `02-menu-suite1.png` | Trois groupes : « En ville, au travail », « Chemins et loisirs », « Règles, aides, coût ». | **Coince** pour trouver sa page depuis l'accueil. « Balades, loisirs, retraite » est rangé sous « Chemins et loisirs », dont le sous-titre annonce « VTT, fatbike, draisienne, occasion ». Rien de ce sous-titre ne lui parle, et il risque de ne pas ouvrir ce groupe. Il ne comprend pas « Speedbike » ni « Débridage ». |
| `01-accueil-1.png` | « Quel vélo électrique pour vous ? » : un type de vélo, un budget à 3 500 €. | En partie. Il ne sait pas quoi choisir dans « Type de vélo ». |
| `01-accueil-replis-1.png` | Liste des types : « Ville et trajets », « Polyvalent, chemins faciles », « VTT électrique », « Cargo… », « Pliant », « Fatbike », « Speed bike (45 km/h) ». | **Coince** : il n'y a pas de type « Balade » ou « Loisirs ». Il hésite entre « Ville » et « Polyvalent ». |
| `01-accueil-replis-suite1.png` | « Affiner le calcul : 2 autres données » contient le cadre bas et la marque. | En partie. « données » lui semble un mot d'informaticien. Le choix « Oui, indispensable » est clair. |
| `01-accueil-replis-suite2.png`, `01-accueil-suite1.png` | Encadré jaune : « Exemple : tous les types, budget de 3 500 € — pas votre résultat ». « 6 vélos ». | Compris. L'avertissement est clair. |
| `01-accueil-replis-suite3.png`, `01-accueil-suite2.png` | « Étape suivante : … (en Île-de-France : Véligo Location) ». « Quatre questions avant d'acheter ». | En partie. L'Île-de-France ne le concerne pas : il est à Annecy. « Rentable face à la voiture ? » ne le concerne pas non plus. « Quelle aide chez moi ? » l'intéresse. |
| `01-accueil-suite3.png` à `-suite7.png` | « En ville et pour aller au travail » : les mêmes 7 vélos que sur sa page Balades. | **Incohérence** : il reconnaît exactement les mêmes vélos rangés « en ville et pour aller au travail ». Est-ce vraiment une sélection pour la balade ? |
| `01-accueil-suite7.png` à `-suite10.png` | « Pour porter des enfants ou des courses » (à partir de 4 399 €), puis « Pour les chemins et la montagne » (à partir de 4 399 €). | Compris, mais pas pour lui. |
| `01-accueil-suite11.png` | « Ce qui fait un VAE, en quatre chiffres » : 250 W, 25 km/h, « Forfait mobilités durables… 600 € », « Aide de l'État… 0 € ». | En partie. Le 600 € en gros chiffres rouges peut lui faire croire qu'il y a droit, alors que le forfait est réservé aux salariés. Ce n'est pas dit ici. |
| `01-accueil-suite12.png` | « Les 13 vélos électriques côte à côte » : tableaux avec Wh, Nm, nom du moteur. | **Décroche.** Il comprend aussi qu'il n'y a que 13 vélos en tout. Pour un « comparatif des modèles », c'est peu. |
| `03-fr-vtc-electrique-1.png` et suites | Même page Balades, avec l'exemple 25 km et 3 500 € : « 6 vélos », encadré jaune « pas votre résultat ». | Compris. Dans son cas, l'encadré jaune disparaît une fois ses chiffres tapés. C'est cohérent, mais rien ne dit « Voici votre résultat ». |

## 4. Chaque fonction

| Fonction | Trouvée ? | Comprise ? | Utile pour lui ? | Évidence /5 |
|---|---|---|---|---|
| Outil « Pour vos balades : quel vélo, et combien de sorties par charge ? » | Oui, en haut de la page Balades | Oui | Oui, c'est exactement sa question | 5 |
| Résultat « 2 vélos » (poids, prix, sorties par charge) | Oui, juste sous les champs | Oui, sauf l'écart entre « 64 km par charge » et « 2 sorties », à relire | Oui | 4 |
| Choix « Cadre bas, facile à enjamber » | Oui | Oui | Très utile à 71 ans, mais réglé sur « Peu importe » d'office | 4 |
| « Étape suivante » (essayer chez un vélociste) | Oui | Oui | Contradictoire avec l'Engwe « vendu en ligne » | 3 |
| Lien « Les aides à l'achat → » | Oui | Oui | Probablement : il veut savoir ce qu'il y a à Annecy (page non vue) | 4 |
| Coût de l'électricité (« environ 2 € ») | Oui | Oui | Rassurant | 4 |
| « Toutes nos fiches de cette page, tous budgets (7) » | Oui | Oui | Moyennement : hors budget en tête, pliants mélangés | 3 |
| Mémoire des réponses / « Oublier mes réponses » | Oui | Oui | Rassurant | 4 |
| Menu ☰ pour trouver « Balades, loisirs, retraite » | Après hésitation | Libellés techniques autour | Oui, s'il trouve | 3 |
| Outil de l'accueil (type et budget) | Oui | Pas de type « balade » | Moyennement | 3 |
| Tableau « 13 vélos côte à côte » | Oui | Non (Wh, Nm, moteur) | Peu | 2 |
| Bouton « EN » | Oui | Oui (anglais) | Non | 5 |

## 5. Enchaînement et navigation

- **Depuis Google :** l'accueil tient la promesse du titre Google. En revanche, rien sur le premier écran ne dit « retraite » ou « balade ». Il doit deviner qu'il existe une page pour lui. Le chemin naturel serait le menu, où sa page est cachée sous « Chemins et loisirs ».
- **Sur sa page,** l'ordre est bon : titre, consigne, champs, résultat, prochaine étape. Il obtient sa réponse en un écran et demi de défilement.
- **Après le résultat,** la liste des 7 fiches commence par un vélo à 3 499 €. Elle n'est triée ni par budget ni par poids, alors que l'outil disait « les plus légers d'abord ». Il perd le fil.
- **Le fil d'Ariane** (« Accueil / Balades, loisirs, retraite ») est clair et permet de revenir.
- **D'une page à l'autre,** les mêmes 7 vélos reviennent sous « En ville et pour aller au travail » sur l'accueil. Cela affaiblit l'idée d'une sélection faite pour la balade.

## 6. Difficultés classées

1. **« Essayez le plus léger de la liste chez un vélociste » alors que le plus léger (Engwe) est « vendu en ligne »** (`09-…-suite1.png`, `-suite5.png`).
   - **Vécu :** « On me dit d'aller l'essayer, mais on ne peut pas l'essayer. Lequel je vais voir alors ? »
   - **Recommandation :** adapter l'étape suivante quand le vélo n'est vendu qu'en ligne.
   - **Texte :** « Étape suivante : le plus léger, l'Engwe, se vend seulement en ligne, sans essai en magasin. Pour essayer avant d'acheter, allez voir le Btwin chez Decathlon : le poids se sent surtout à l'arrêt, pour le sortir et le ranger. »

2. **« Cadre bas : Peu importe » choisi d'office sur une page « retraite »** (`09-…-1.png`).
   - **Vécu :** il ne le remarque pas, ou se demande si ça change quelque chose. Le premier vélo proposé (Engwe, cadre droit sur la photo) est peut-être difficile à enjamber pour lui.
   - **Recommandation :** sur cette page, présélectionner « Oui », ou au moins signaler à côté du résultat quels vélos sont à cadre bas.
   - **Texte :** « Cadre bas, facile à enjamber (conseillé après 60 ans) ».

3. **Page introuvable depuis l'accueil** (`02-menu-1.png`, `01-accueil-replis-1.png`).
   - **Vécu :** « Balades, loisirs, retraite » est sous « Chemins et loisirs — VTT, fatbike, draisienne, occasion ». L'outil de l'accueil n'a pas de type « Balade ».
   - **Recommandation :** ajouter « balade » au sous-titre du groupe et un type « Balade, loisirs » dans l'outil de l'accueil. Ajouter aussi un lien visible sur le premier écran.
   - **Textes :** sous-titre « Balade, retraite, VTT, occasion » ; lien « Pour la balade ou la retraite → ».

4. **« ≈ 64 km par charge » sur la fiche contre « 2 sorties par charge » dans l'outil pour 20 km** (`09-…-suite1.png` / `-suite5.png`).
   - **Vécu :** 64 ÷ 20 = 3. L'explication du quart de réserve est loin, et il lit lentement.
   - **Recommandation :** mettre l'explication sur la ligne même du résultat.
   - **Texte :** « 2 sorties par charge (on garde une marge : 25 km comptés pour 20 km roulés) ».

5. **Liste « Toutes nos fiches… (7) » sans ordre lisible, hors budget en tête, avec des pliants** (`09-…-suite2.png` à `-suite6.png`).
   - **Vécu :** « Pourquoi un vélo à 3 499 € d'abord ? Et ces petits pliants, c'est pour la balade ? »
   - **Recommandation :** trier comme l'outil (dans le budget d'abord, puis les plus légers) et marquer les fiches hors budget.
   - **Texte :** « Au-dessus de votre budget » en étiquette sur les fiches concernées.

6. **Jargon technique sur les fiches et l'accueil** (`01-accueil-suite11.png`, `-suite12.png`, fiches).
   - **Vécu :** « batterie 710 Wh », « 5,6 Wh/km », « Puissance nominale », « 120 Nm » : il décroche.
   - **Recommandation :** sur les cartes, garder les km et les kg et reléguer les Wh ; expliquer Wh une fois.
   - **Texte :** « batterie 710 Wh (la taille du réservoir) ».

7. **« Forfait mobilités durables, plafond 2026 : 600 € » en gros sur l'accueil** (`01-accueil-suite11.png`).
   - **Vécu :** « J'ai droit à 600 € ? » Rien ne dit que ce forfait est réservé aux salariés.
   - **Texte :** « Forfait mobilités durables (salariés, versé par l'employeur), plafond 2026 ».

8. **« Dès 2 500 € » sur la fiche Btwin contre « 2 500 € » dans le résultat, pile au budget** (`09-…-suite4.png`).
   - **Vécu :** « Dès » lui fait craindre que le modèle à cadre bas photographié (LD 940 E Connect) coûte plus de 2 500 €.
   - **Recommandation :** donner le prix de chaque version quand la fiche en regroupe deux.
   - **Texte :** « LD 920 E : 2 500 € · LD 940 E Connect (photo, cadre bas) : X € ».

## 7. À garder

- Le titre « Vélo électrique pour la balade et la retraite » : il se sent visé.
- Les libellés des champs : « Longueur d'une sortie (aller et retour) », « Sorties par semaine », « Cadre bas, facile à enjamber ».
- Le résultat en « sorties par charge » : c'est l'unité qu'il comprend, bien mieux que des km ou des Wh.
- Le tri « les plus légers d'abord », justifié par « le poids se sent surtout à l'arrêt, pour le sortir et le ranger ».
- « Électricité pour 2 080 km par an : environ 2 € » : concret et rassurant.
- « Vos réponses… restent sur cet appareil et ne sont envoyées nulle part ».
- « ne vend aucun vélo, aucune commission ».
- L'encadré jaune « Exemple… pas votre résultat » sur les pages pas encore remplies.
- Les vraies photos des vélos, avec la mention cadre droit / cadre bas en bandeau rose.

## 8. Notes

Clarté : 7/10
Facilité : 7/10
Utilité : 7/10
