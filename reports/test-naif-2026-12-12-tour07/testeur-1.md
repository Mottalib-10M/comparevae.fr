# Test naïf comparevae.fr, tour 07, testeur 1

**Persona** : Nadia, 52 ans, aide-soignante à Rennes, 4 km de trajet, garde sa petite voiture pour les week-ends. Elle se demande si un vélo électrique vaut la dépense. Lit vite, sur téléphone.
**Avant le site** : résultat Google « Vélo électrique : comparatif des modèles et coût réel 2026 », icône rouge vélo + éclair.
**Son cas** : page « Vélo ou voiture : le coût », 4 km aller, « Je la garde pour le reste ».

---

## 1. Concept

**Après 5 s (accueil, `01-accueil-1.png`)** : « C'est un comparateur de vélos électriques. » Le titre « Vélo électrique : comparer les modèles, l'autonomie et le coût réel » reprend presque mot pour mot le résultat Google, donc pas de surprise. Le logo rouge vélo + éclair est le même que dans Google : elle se sait au bon endroit. Le premier outil, « Quel vélo électrique pour vous ? » avec « Type de vélo » et « Budget maximum », lui fait croire qu'on veut lui vendre un modèle, alors que sa question est « est-ce que ça vaut le coup ? ». La phrase « les outils pour l'aide locale et le coût face à la voiture » est bien là, mais en fin de paragraphe, sans lien.

**Après 2 min** : elle a compris que le site sert à trois choses : choisir un modèle (photos, prix, km par charge), voir les aides, calculer si c'est rentable face à la voiture. Sur sa page de coût, elle a une réponse nette : **13 € gagnés par an**, « vélo payé en 198 ans », « Perdu sur 5 ans, achat du vélo compris 2 437 € ». Le message « l'essence seule ne rembourse pas le vélo » est clair.

**Pour qui ?** Toute personne qui hésite à acheter un VAE, en ville ou pour les loisirs. On le voit bien.
**Bénéfice concret** : savoir en chiffres si son trajet rembourse le vélo, et quelles aides existent. Pour Nadia, la réponse est « non, pas avec l'essence seule ; peut-être avec le forfait de l'employeur ».

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour le résultat principal, non pour la mécanique et une partie du vocabulaire.**

Où ça décroche :
- **« barème kilométrique »** (chapeau de sa page, accueil, FAQ) : terme d'impôts que Nadia ne connaît pas. Et c'est contradictoire : le chapeau dit que « le calcul met face à face le barème kilométrique et ce que coûte vraiment un VAE », alors que son résultat dit « nous ne comptons que le carburant de ces trajets ».
- **« Forfait mobilités durables »** : elle ne sait pas ce que c'est ni si son hôpital le verse. La seule mention, « Facultatif pour l'employeur privé », la laisse dans le doute : elle travaille peut-être dans le public.
- **« VAE »** : expliqué sur l'accueil (« vélos à assistance électrique (VAE) »), mais pas sur sa page, si elle y arrive directement (« ce que coûte vraiment un VAE »).
- **Le gros « 13 € »** en gras, positif, peut se lire comme une bonne nouvelle en lecture rapide. La mauvaise nouvelle (« Perdu… 2 437 € ») est plus bas et en plus petit.
- Le menu et l'accueil emploient du jargon : « Speedbike », « Débridage », « Fatbike », « Draisienne électrique », « Puissance nominale », « 5,6 Wh/km », « VTC » (pour elle, c'est un chauffeur Uber ; le titre de la page 03 le corrige heureusement : « VTC, vélo tout chemin »).

## 3. Parcours écran par écran

| Écran | Ce qu'elle croit / fait | Compris / coince |
|---|---|---|
| `08-…-1.png` | Titre « Vélo électrique ou voiture : le coût réel de votre trajet » : exactement sa question. Elle tape 4 km. « Jours à vélo par semaine : 4 » et « Prix du vélo : 2 500 € » déjà remplis. | **Compris.** Elle hésite sur le prix : elle n'a pas de vélo en tête, et rien ne lui dit que 2 500 € est une valeur d'exemple ni combien coûte un modèle d'entrée de gamme. Elle hésite aussi sur les jours : ses horaires d'aide-soignante (gardes, week-ends) ne tombent pas toujours sur 4 jours. |
| `08-…-suite1.png` | « Et la voiture ? » : « Je la garde pour le reste » est son cas, elle appuie. Le texte gris « seul le carburant de ces trajets est économisé » la prépare au résultat. Essence 6 L, 1,901 € avec « Moyenne nationale du 4 décembre 2026 » : ça rassure. | **Compris.** Elle ne connaît pas la consommation de sa voiture, mais la valeur déjà remplie lui va. |
| `08-…-suite2.png` | « Affiner le calcul : 5 autres données » avec un récapitulatif : elle survole. Résultat : « Gain net par an… : vélo payé en 198 ans », puis **13 €**. Encadré orange : « l'essence seule ne rembourse pas le vélo en 5 ans ». Carburant 164 €, vélo 152 €. | **Compris, mais avec un choc.** « 198 ans » fait sourire et dit bien les choses. Elle ne comprend pas pourquoi le vélo coûte 152 € par an : c'est presque autant que l'essence. Les 150 € d'entretien sont une valeur par défaut, cachée dans « Affiner », et elle ne peut pas savoir si c'est réaliste pour 1 440 km par an. |
| `08-…-suite3.png` | « Perdu sur 5 ans, achat du vélo compris 2 437 € », puis l'explication (assurance et contrôle technique continuent, parking non compté). « Étape suivante : Aides à l'achat par collectivité ». « Vos réponses sont gardées… Oublier mes réponses ». | **Compris.** Le résultat est franc et l'étape suivante est logique. Mais elle ne sait pas si Rennes fait partie des collectivités ; il faut cliquer pour le savoir. |
| `08-…-suite4.png` | Texte de méthode : « nous prenons pour la voiture le barème kilométrique… il couvre l'usure, l'entretien, l'assurance et le carburant ». | **Coince** : ça contredit ce qu'elle vient de lire (« nous ne comptons que le carburant »). Elle ne comprend pas que le barème ne sert qu'au cas « je m'en sépare ». Elle doute alors du calcul. |
| `08-…-suite5/6.png` | FAQ repliées (dont « Le forfait mobilités durables est-il obligatoire pour l'employeur ? », la question qu'elle se pose), liens « Aides à l'achat », « Vélo de ville », « Batterie et autonomie », signature Radif Partners. | Compris. Le bloc « Rédigé par… comparateur indépendant » rassure. |
| `08-…-replis-*.png` | Liste 1 à 7 jours ; « Affiner » ouvert : aide reçue, forfait employeur, 45 semaines, 5 ans, entretien 150 €. « Facultatif pour l'employeur privé ; plafond de 600 € en 2026 ». | Les champs sont compris. Le forfait est la seule chose qui puisse changer sa réponse, et il est caché dans un repli fermé par défaut. |
| `02-menu-1.png`, `-suite1` | Trois rubriques : « En ville, au travail », « Chemins et loisirs », « Règles, aides, coût ». Elle trouve « Vélo ou voiture : le coût » dans la troisième. | **Compris.** Mais sa question (« est-ce rentable ? ») est rangée sous « Règles », en 2e position, après « Aides à l'achat » : elle ne l'attend pas là. |
| `01-accueil-1.png` | Titre conforme à Google ; outil « Quel vélo électrique pour vous ? ». | Compris, mais le premier outil n'est pas sa question. |
| `01-accueil-suite1.png` | « Exemple : tous les types, budget de 3 500 € — pas votre résultat », 6 vélos de 1 699 € à 3 499 €. | Compris. Elle note que le moins cher est à 1 699 € : c'est plus cher qu'elle ne pensait. |
| `01-accueil-replis-*.png` | Types, « Cadre bas, facile à enjamber : Peu importe / Oui, indispensable », marques. | Compris. « Affiner le calcul » sur une simple liste de vélos : le mot « calcul » est bizarre. |
| `01-accueil-suite2/3.png` | « Quatre questions avant d'acheter » : « **Rentable face à la voiture ?** — Votre trajet chiffré avec le barème kilométrique. » | **C'est sa porte d'entrée**, mais elle arrive environ 3 écrans plus bas. Une lectrice pressée peut ne pas descendre jusque-là. |
| `01-accueil-suite3 à 9.png` | Fiches avec photo : « En ville et pour aller au travail », « Pour porter des enfants ou des courses », « Pour les chemins et la montagne ». | Compris et agréable. Mais dans « En ville et pour aller au travail », la première photo (Specialized Turbo Tero, gros pneus) ressemble à un VTT, et le Canyon est « équipé pour la randonnée ». La rubrique ville n'a pas l'air faite pour la ville. |
| `01-accueil-suite10/11/12.png` | VTT à 5 499 €, « Ce qui fait un VAE, en quatre chiffres » (250 W, 25 km/h, 600 €, 0 €), tableau « Les 13 vélos côte à côte ». | « Aide de l'État… 0 € » et « Forfait… 600 € » lui parlent. « Puissance nominale » et « Wh » ne lui parlent pas. |
| `03-fr-vtc-electrique-*.png` | « Vélo électrique pour la balade et la retraite (VTC, vélo tout chemin) ». Sortie 25 km, 2 par semaine, 6 vélos, « 2 sorties par charge ». « Électricité pour 2 600 km par an : environ 3 € ». | **Compris.** Le format « X sorties par charge » est très parlant. « Retraite » ne la concerne pas encore. Elle remarque que l'électricité ne coûte presque rien ici (3 €), alors que sur sa page « entretien et électricité » fait 152 € : elle ne fait pas le lien avec l'entretien. |

## 4. Fonctions

| Fonction | Trouvée ? | Comprise ? | Utile pour elle ? | Évidence /5 |
|---|---|---|---|---|
| Calcul vélo ou voiture (son cas) | Oui, par le menu ou à 3 écrans sous l'accueil | Oui pour le résultat, non pour la méthode (barème) | **Très** : c'est sa question | 4 |
| Choix « Je la garde / Je m'en sépare » | Oui | Oui, avec l'aide en gris | Oui, décisif | 5 |
| « Affiner le calcul » (forfait employeur, aide, entretien) | Visible, mais fermé | Oui une fois ouvert | Oui : le forfait est la seule chose qui change sa réponse | 3 |
| Résultat « 13 € / 198 ans / perdu 2 437 € » | Oui | Oui, mais le gros 13 € en positif brouille la lecture | Oui | 4 |
| Étape suivante « Aides à l'achat par collectivité » | Oui | Oui | Oui (Rennes ?) | 4 |
| Sélecteur de vélos de l'accueil | Oui, 1er écran | Oui | Moyen : vient après sa vraie question | 4 |
| Fiches avec photo | Oui | Oui | Oui pour se faire une idée des prix | 4 |
| Outil balade (VTC) | Par le menu | Oui | Moyen, pour ses week-ends | 4 |
| « Vos réponses sont gardées… Oublier mes réponses » | Oui | Oui | Rassurant | 5 |
| FAQ repliées | Oui | Oui | La question sur le forfait est la sienne | 3 |

## 5. Enchaînement et navigation

- Venue de Google, elle tombe sur l'accueil (le titre correspond). **Sa question n'est pas le premier outil** : il faut ouvrir le menu (3e rubrique, « Règles, aides, coût ») ou descendre jusqu'à « Quatre questions avant d'acheter ». C'est faisable, mais en hésitant.
- Sur sa page, l'ordre questions puis résultat puis étape suivante fonctionne bien. Il faut faire défiler environ 2 écrans pour voir le résultat après avoir tapé.
- Liens de retour : le fil d'Ariane « Accueil / Vélo ou voiture : le coût » est clair.
- Le chemin naturel « ce n'est pas rentable, alors un vélo moins cher ? » n'existe pas : aucun lien vers « Occasion » (pourtant dans le menu) ni vers les modèles les moins chers depuis son résultat.
- Incohérence d'un écran à l'autre : « barème kilométrique » est annoncé (accueil, chapeau, texte de méthode) mais n'est pas utilisé dans son cas.

## 6. Difficultés classées

1. **Le chapeau et la méthode annoncent le barème kilométrique, son résultat dit « que le carburant »** (`08-…-1`, `08-…-suite4`). Elle croit à une erreur et doute du chiffre. *Recommandation* : dire dans le chapeau que le calcul dépend du choix sur la voiture.
   Texte : « Entrez votre trajet : si vous gardez la voiture, on compare l'essence économisée aux frais du vélo ; si vous vous en séparez, on compte tout ce qu'elle coûte (assurance, entretien, usure). »
2. **Le gros « 13 € » positif masque la conclusion** (`08-…-suite2`). En lecture rapide, elle lit « je gagne 13 € », pas « je perds 2 437 € ». *Recommandation* : mettre la conclusion en premier.
   Texte : « Voiture gardée : le vélo ne se rembourse pas par l'essence (13 € gagnés par an, 198 ans pour le payer). »
3. **Le forfait employeur, seul levier qui change sa réponse, est caché et flou pour une salariée du public** (`08-…-replis-suite2`). « Facultatif pour l'employeur privé » ne lui dit rien sur son hôpital. *Recommandation* : sortir ce champ du repli quand « Je la garde » est choisi, et ajouter une phrase pour le public.
   Texte : « Votre employeur (privé ou public) vous verse-t-il un forfait vélo ? Demandez aux ressources humaines ; jusqu'à 600 € par an. »
4. **Entretien du vélo 150 €/an par défaut, presque égal à l'essence économisée** (`08-…-suite2`). Ce chiffre décide tout, mais il est caché et sans justification. *Recommandation* : l'afficher hors du repli avec une phrase d'appui.
   Texte : « Entretien compté : 150 € par an (révision, pneus, plaquettes). Modifiez-le si vous entretenez vous-même. »
5. **Prix du vélo 2 500 € déjà rempli, sans repère** (`08-…-1`). Elle ne sait pas si elle peut payer moins. *Recommandation* : un repère sous le champ.
   Texte : « Prix d'exemple. Sur le site, les vélos de ville vont de 1 699 € à 3 499 € ; un vélo d'occasion coûte moins. »
6. **Sa question n'est pas visible au premier écran de l'accueil** (`01-accueil-1`). *Recommandation* : un lien en haut, sous le chapeau.
   Texte : « Rentable face à votre voiture ? Calculez votre trajet → »
7. **Rien n'est proposé après un résultat « pas rentable »** (`08-…-suite3`). *Recommandation* : ajouter un lien vers l'occasion ou les modèles les moins chers à côté des aides.
   Texte : « Moins cher : voir les vélos d'occasion → »
8. **Jargon dans le menu et l'accueil** (`02-menu-1`, `01-accueil-suite11`) : « Speedbike », « Débridage », « Fatbike », « Puissance nominale », « Wh ». *Recommandation* : ajouter un sous-titre court, par exemple « Speedbike (vélo à 45 km/h, immatriculé) », « Débridage (rendre le vélo plus rapide : interdit) ».

## 7. À garder

- Le titre « Vélo électrique ou voiture : le coût réel de votre trajet » : c'est mot pour mot sa question.
- Le choix « Je m'en sépare / Je la garde pour le reste » avec son explication en gris : c'est exactement sa situation.
- La franchise du résultat : « vélo payé en 198 ans », « on l'achète pour le plaisir, la santé ou le parking ». C'est honnête et ça inspire confiance.
- Le détail chiffré (1 440 km, 164 €, 152 €) qui permet de vérifier.
- « Moyenne nationale du 4 décembre 2026 » pour le prix de l'essence : du concret et daté.
- L'encadré « Exemple… pas votre résultat » sur l'accueil et la page balade.
- « X sorties par charge » sur la page balade.
- « Vos réponses… restent sur cet appareil » et « comparateur indépendant : ne vend aucun vélo ».
- Les photos réelles avec prix, poids et km par charge.

## 8. Notes

Clarté : 7/10
Facilité : 7/10
Utilité : 8/10
