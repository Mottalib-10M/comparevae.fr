# Test naïf comparevae.fr — tour 06 — testeur 2

**Persona :** Karim, 38 ans, technicien à Toulouse, 6 km pour aller au travail. Le couple garde la voiture (sa compagne s'en sert). Il se demande si un vélo électrique à 2 500 € vaut le coup quand même. Pressé, il lit en diagonale.

**Ce qu'il a vu avant :** le résultat Google « Vélo électrique : comparatif des modèles et coût réel 2026 », Compare VAE, icône rouge vélo + éclair.

**Son cas :** page « Vélo ou voiture : le coût », 6 km aller, « Je la garde pour le reste » (téléphone neuf).

Les 40 images du lot ont été ouvertes dans l'ordre. Aucune image de référence facultative n'a été ouverte.

---

## 1. Concept

**Après 5 s (accueil, `01-accueil-1.png`) :** « Un comparateur de vélos électriques, avec les prix et un calcul du coût. » Le titre « Vélo électrique : comparer les modèles, l'autonomie et le coût réel » colle exactement au résultat Google. Le logo rouge vélo + éclair est le même que l'icône vue dans Google. Il sait qu'il est au bon endroit. Le sous-titre annonce aussi « le coût face à la voiture » : c'est sa question, il le repère.

**Après 2 min (sa page, son cas) :** « C'est un outil qui me dit franchement que si je garde la voiture, le vélo ne se rembourse pas : 94 € gagnés par an, 2 030 € perdus sur 5 ans. Je l'achèterais pour le plaisir, la santé ou le parking, pas pour l'argent. » Le concept est clair. Le site s'adresse à quelqu'un qui hésite à acheter un VAE en France. Bénéfice concret : un chiffre personnel et un verdict écrit en clair (« On l'achète alors pour le plaisir, la santé ou le parking, pas pour l'argent. »), plus une liste de modèles avec leurs prix.

Ce qu'il ne comprend pas tout à fait : la page promet « le barème kilométrique », mais son résultat ne compte que l'essence (voir difficulté 2).

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour l'essentiel, avec deux décrochages.**

- Le chiffre en gros, « 94 € », s'appelle « Carburant économisé chaque année ». Juste en dessous, on lit « Carburant de la voiture sur ces 2 160 km par an … 246 € ». Qui lit en diagonale se demande : « J'économise 94 € ou 246 € de carburant ? » Il faut faire soi-même 246 − 152 = 94 pour comprendre que 94 € est un gain net, une fois les frais du vélo retirés.
- Le jargon : « barème kilométrique », « VAE » (jamais développé sur la page de calcul, seulement sur l'accueil), « Forfait mobilités durables », « puissance fiscale » sur l'autre réglage. Ces mots sont expliqués à moitié par les petites lignes d'aide, mais un lecteur pressé saute ces lignes.
- « vélo payé en 27 ans » est compris, et même parlant. « Perdu sur 5 ans, achat du vélo compris 2 030 € » est brutal mais clair.

## 3. Parcours écran par écran

| Fichier | Ce qu'il croit / fait | Compris / coince |
|---|---|---|
| `09-…-Je-la-ga-1.png` | Titre « Vélo électrique ou voiture : le coût réel de votre trajet ». Il voit 6 km, 4 jours, 2 500 €. « C'est mon cas, 2 500 € est déjà mis. » | Compris. Il hésite sur « 4 » jours : il va au travail 5 jours, mais ne pense pas forcément à corriger. L'intro parle du « barème kilométrique » : mot flou pour lui. |
| `09-…-suite1.png` | « Et la voiture ? » « Je la garde pour le reste » est sélectionné, avec la phrase « seul le carburant de ces trajets est économisé ». Puis 6 litres et 1,901 €, « Moyenne nationale du 4 décembre 2026 ». | Compris, rassurant : il voit que le site a prévu son cas exact. Les valeurs par défaut (6 L, prix du jour) lui conviennent, il ne touche à rien. |
| `09-…-suite2.png` | Le bloc « Affiner le calcul : 5 autres données » est replié mais affiche les valeurs (« Aide à l'achat reçue : 0 € », « Forfait mobilités durables … 0 € », 45 semaines, 5 ans, 150 €). Puis le résultat : « 94 € », encadré orange « Voiture gardée, l'essence seule ne rembourse pas le vélo en 5 ans… ». | Le verdict est compris. **Coince** sur 94 € face à 246 € (voir §2). Il ne s'arrête pas sur la ligne « Forfait mobilités durables … 0 € », alors que c'est ce qui pourrait changer sa réponse. |
| `09-…-suite3.png` | « Perdu sur 5 ans… 2 030 € ». Texte « Voiture gardée : nous ne comptons que le carburant… ». « Étape suivante : … Aides à l'achat par collectivité → ». Boutons Détails / Sources. « Vos réponses sont gardées… Oublier mes réponses ». | Compris. L'étape suivante est logique : une aide de Toulouse ferait baisser le prix. Rassurant : les données restent sur son téléphone. |
| `09-…-suite4.png` | Paragraphe : « nous prenons pour la voiture le barème kilométrique… il couvre l'usure, l'entretien, l'assurance et le carburant ». | **Coince / incohérence** : trois écrans plus haut, on lui a dit que seul le carburant était compté. Il se demande lequel des deux est vrai. « Lire la suite de cette réponse ▾ » : la réponse à quelle question ? Aucune question n'apparaît au-dessus. |
| `09-…-suite5.png` | FAQ (« Combien coûte un vélo électrique à recharger par an ? », « Le forfait mobilités durables est-il obligatoire… ? »), « Vélos et outils à voir aussi ». | Compris. La question sur le forfait l'intrigue : c'est la seule piste vers « ça peut quand même valoir le coup ». |
| `09-…-suite6.png` | Sources, « Rédigé par Radif Partners », date du 12 décembre 2026, pied de page. | Compris, rassurant (à jour, indépendant). |
| `09-…-replis-1.png` | Liste de 1 à 7 jours. | Compris. |
| `09-…-replis-suite1/2/3.png` | Les 5 données dépliées. Sous le forfait : « Facultatif pour l'employeur privé ; plafond de 600 € en 2026. » | Compris, mais seulement s'il ouvre le repli. Rien n'indique que ce champ peut faire passer son gain de 94 € à près de 700 € par an. |
| `02-menu-1.png`, `02-menu-suite1.png` | Trois rubriques. « Vélo ou voiture : le coût » se trouve dans la 3e, « Règles, aides, coût ». | Trouvable mais en bas. Le titre de rubrique « Aides locales, speed bike, assurance, batterie » ne mentionne pas la voiture. |
| `01-accueil-1.png` | Titre conforme à Google. Formulaire « Quel vélo électrique pour vous ? », budget 3 500 €. | Compris. Ce n'est pas sa question, il fait défiler. |
| `01-accueil-replis-1..3.png` | Listes de types et de marques ; 6 vélos à moins de 3 500 €. | Compris. Il note que le Btwin à 2 500 € correspond à son prix. |
| `01-accueil-suite1/2.png` | Encadré jaune « Exemple : … pas votre résultat », 6 vélos, puis « Quatre questions avant d'acheter » : « Rentable face à la voiture ? ». | **C'est là qu'il trouve sa porte d'entrée**, environ 2 écrans plus bas. Sous-titre « Votre trajet chiffré avec le barème kilométrique » : même ambiguïté que plus haut. |
| `01-accueil-suite3..10.png` | Fiches photo par usage (ville, enfants, montagne), avec prix, batterie, autonomie, poids. | Compris, beau, crédible. Les fiches ne l'aident pas pour sa question d'argent. |
| `01-accueil-suite11/12.png` | « Ce qui fait un VAE, en quatre chiffres » (250 W, 25 km/h, 600 €, 0 €), puis le tableau des 13 vélos. | Compris. Il voit « Forfait mobilités durables, plafond 2026 : 600 € » ; le lien avec sa question n'est pas fait. |
| `03-…-ou-voiture-1.png` + suites | La même page sans rien saisir : 8 km, « Je m'en sépare » présélectionné, 5 CV. Résultat « 1 678 € », « vélo payé en 18 mois ». | **Risque pour lui** : s'il arrive ici et lit en diagonale, il voit 1 678 € avant de penser à changer le réglage de la voiture. L'encadré jaune « pas votre résultat » limite ce risque. |

## 4. Chaque fonction

| Fonction | Trouvée ? | Comprise ? | Utile pour lui ? | Évidence /5 |
|---|---|---|---|---|
| Calcul vélo ou voiture (son cas « voiture gardée ») | Oui : carte « Rentable face à la voiture ? » de l'accueil ou menu, 3e rubrique | Oui, sauf l'écart 94 / 246 € | Oui, c'est exactement sa question | 4 |
| Choix « Et la voiture ? » | Oui | Oui, la phrase d'aide est claire | Essentiel | 4 (la valeur par défaut est l'autre option) |
| « Affiner le calcul » (aide, forfait employeur, semaines, durée, entretien) | Visible, replié, avec les valeurs affichées | Oui | Très : le forfait employeur peut changer sa réponse | 2 (le levier n'est pas mis en avant) |
| Verdict écrit (encadré orange) | Oui | Oui | Très | 5 |
| Étape suivante vers les aides par collectivité | Oui | Oui | Oui (Toulouse ?) | 4 |
| Détails / Sources | Oui | Il ne les ouvre pas | Peu, il est pressé | 3 |
| Sélecteur de vélos de l'accueil | Oui, premier écran | Oui | Secondaire (il a déjà un prix en tête) | 4 |
| Fiches photo et tableau des 13 vélos | Oui | Oui | Secondaire | 4 |
| Menu | Oui | Oui | Moyen, sa page est enfouie dans la 3e rubrique | 3 |
| « Vos réponses sont gardées… Oublier mes réponses » | Oui | Oui | Rassurant | 4 |

## 5. Enchaînement et navigation

- Google → accueil : cohérent (même titre, même icône).
- Accueil → son calcul : il faut faire défiler environ 2 écrans au-delà du sélecteur de vélos. Le premier écran ne propose aucun accès direct à « Rentable face à la voiture ? ». Pour une personne pressée venue pour le « coût réel », c'est un peu loin, mais il le trouve.
- Dans le calcul, l'ordre est logique : trajet, voiture, résultat, étape suivante vers les aides. Les réponses sont gardées pour les autres pages : utile s'il va voir les aides.
- Incohérences d'un écran à l'autre :
  1. L'intro et le paragraphe du bas parlent du barème kilométrique (assurance, usure comprises), alors que le résultat « voiture gardée » ne compte que l'essence.
  2. La carte de l'accueil « Votre trajet chiffré avec le barème kilométrique » pose le même problème.
  3. La valeur par défaut « Je m'en sépare » donne un chiffre optimiste (1 678 €) ; le cas le plus courant pour un couple, garder la voiture, demande un clic de plus.

## 6. Difficultés classées

1. **Le levier qui change tout est caché** (`09-…-suite2.png`, `replis-suite2.png`).
   - Vécu : Karim lit « l'essence seule ne rembourse pas le vélo », conclut « pas rentable » et s'en va. Il ne voit jamais que le forfait mobilités durables de son employeur (jusqu'à 600 €/an) ferait passer le gain de 94 € à près de 700 € par an, donc un vélo remboursé en 4 ans environ.
   - Recommandation : quand la voiture est gardée et que le forfait vaut 0, ajouter sous l'encadré orange une ligne avec un lien qui ouvre le champ. Texte : « Votre employeur verse-t-il le forfait mobilités durables (jusqu'à 600 € par an) ? Avec 300 € par an, le vélo est remboursé en 6 ans. Indiquez-le dans « Affiner le calcul ». » Le chiffre doit être calculé, pas écrit en dur.

2. **Contradiction barème / carburant seul** (`09-…-1.png` intro, `09-…-suite4.png`, `01-accueil-suite2.png`).
   - Vécu : « On m'a dit que seul le carburant compte, puis que le calcul couvre l'assurance et l'usure. Lequel est vrai pour moi ? »
   - Recommandation : rédiger l'intro et la carte de l'accueil sans promettre le barème dans tous les cas. Intro : « Entrez votre distance et le prix du vélo : si vous vous passez de la voiture, le calcul prend le barème kilométrique (carburant, assurance, usure) ; si vous la gardez, seulement le carburant de ces trajets. » Carte de l'accueil : « Votre trajet chiffré, que vous gardiez la voiture ou non. »

3. **« Carburant économisé » = 94 €, mais « Carburant de la voiture » = 246 €** (`09-…-suite2.png`).
   - Vécu : il ne sait pas lequel des deux chiffres retenir.
   - Recommandation : renommer le libellé du chiffre principal. Texte : « Gain net par an, voiture gardée (essence évitée moins frais du vélo) : vélo payé en 27 ans ». Et la ligne de 246 € : « Essence évitée sur ces 2 160 km par an ».

4. **Valeur par défaut « Je m'en sépare »** (`03-…-1.png`, `03-…-suite2.png`).
   - Vécu : en lisant vite, il voit d'abord « 1 678 € » et « vélo payé en 18 mois » avant d'avoir corrigé le réglage de la voiture.
   - Recommandation : ne présélectionner aucun des deux choix et afficher le résultat seulement après ce choix. À défaut, écrire en tête de l'encadré jaune : « Exemple où la voiture est vendue. Vous la gardez ? Choisissez « Je la garde pour le reste » : le gain change beaucoup. »

5. **L'accès à sa question depuis l'accueil est loin** (`01-accueil-1.png`, `01-accueil-suite2.png`, `02-menu-1.png`).
   - Vécu : le premier écran ne parle que du choix d'un modèle. Il doit faire défiler ou fouiller la 3e rubrique du menu.
   - Recommandation : un lien court sous le sous-titre du premier écran. Texte : « Rentable face à la voiture ? Calculez votre trajet → ». Dans le menu, renommer le sous-titre de la rubrique : « Aides locales, coût face à la voiture, assurance, batterie ».

6. **Le parking et la santé sont cités mais pas chiffrés** (`09-…-suite2.png`, `09-…-suite3.png`).
   - Vécu : « Pour le parking, justement, je paie peut-être un abonnement à Toulouse », mais rien ne permet de l'entrer (« Parking et péage ne sont pas comptés »).
   - Recommandation : ajouter dans « Affiner » un champ « Parking ou transport évité, par mois (€) », ajouté au gain.

7. **« Lire la suite de cette réponse ▾ » sans question visible** (`09-…-suite4.png`).
   - Vécu : « La réponse à quoi ? »
   - Recommandation : soit afficher la question en titre au-dessus du paragraphe (« Comment est calculé le coût ? »), soit écrire « Lire la suite de la méthode ▾ ».

8. **Jours par semaine à 4 par défaut, semaines à 45 dans le repli** (`09-…-1.png`).
   - Vécu : il travaille 5 jours. Il ne corrige pas, et le résultat est légèrement sous-estimé sans qu'il le sache.
   - Recommandation : ajouter une ligne d'aide sous le champ. Texte : « Comptez les jours où vous prendriez vraiment le vélo (pluie, télétravail). »

## 7. À garder

- La correspondance exacte entre le résultat Google et l'accueil (titre, icône).
- Le choix « Et la voiture ? » et sa phrase d'aide, qui couvrent précisément son cas.
- Le verdict honnête : « Voiture gardée, l'essence seule ne rembourse pas le vélo en 5 ans. On l'achète alors pour le plaisir, la santé ou le parking, pas pour l'argent. » Il inspire confiance justement parce qu'il ne vend rien.
- « vélo payé en 27 ans » et « Perdu sur 5 ans, achat du vélo compris 2 030 € » : concret, sans détour.
- Le prix du carburant daté (« Moyenne nationale du 4 décembre 2026 »).
- Le repli « Affiner » qui montre les valeurs retenues même fermé.
- L'étape suivante vers les aides locales.
- « Vos réponses … ne sont envoyées nulle part. »
- « comparateur indépendant : ne vend aucun vélo, aucune commission. »
- Les fiches photo avec prix, batterie, autonomie et poids.

## 8. Notes

Clarté : 7/10
Facilité : 7/10
Utilité : 8/10

Justification selon la grille :
- **Clarté 7** : il sait dès le premier écran ce que fait le site et pour qui. La contradiction barème / carburant seul et le libellé « Carburant économisé » brouillent la lecture de son propre résultat.
- **Facilité 7** : il arrive à son résultat en moins d'une minute environ, mais en hésitant (accès 2 écrans plus bas, choix de la voiture à inverser, 94 contre 246 €).
- **Utilité 8** : la réponse à sa question est là, chiffrée et tranchée. Le levier du forfait employeur, qui pourrait l'inverser, n'est pas mis en avant.
