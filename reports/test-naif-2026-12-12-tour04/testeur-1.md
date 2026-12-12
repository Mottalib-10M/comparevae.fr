# Test naïf comparevae.fr : testeur 1, Valérie

Persona : Valérie, 45 ans, agente immobilière à Lyon. Elle fait 9 km en voiture essence pour aller au travail et hésite à acheter un vélo électrique à 3 000 €.

## 1. Concept

**Après 5 secondes, sur l'accueil (`01-accueil-1`).** Le titre « Vélo électrique : comparer les modèles, l'autonomie et le coût réel » correspond au résultat Google, donc elle est au bon endroit. Elle pense « un comparatif de vélos électriques ». Le premier outil, « Quel vélo électrique pour vous ? », la conforte dans cette idée. Mais ce n'est pas sa question à elle, qui est « est-ce que ça vaut le coup ». La phrase « les outils pour l'aide locale et le coût face à la voiture » le promet, à la fin d'un paragraphe de 5 lignes qu'elle ne lira pas.

**Après 2 minutes, sur la page « Vélo électrique ou voiture ».** Là, c'est très clair. Elle tape 9 km et 3 000 €, et elle obtient « 1 907 € » économisés par an et « vélo payé en 19 mois ». Le bénéfice concret est net.

- **Pour qui :** quelqu'un qui hésite entre la voiture et le vélo pour aller au travail.
- **Réserve de fond :** tout le calcul suppose que le vélo **remplace** la voiture. Or une agente immobilière garde presque sûrement sa voiture pour les visites. Le site le dit en une phrase (« Si vous gardez la voiture, une partie de ces frais reste »), sans donner aucun chiffre pour ce cas. C'est pourtant le sien.

## 2. Tout le monde peut-il comprendre ?

Oui pour le haut du simulateur et le gros chiffre. Ça décroche à quatre endroits :

- **Le jargon :**
  - « barème kilométrique » dans l'introduction ;
  - « VAE » non expliqué sur la page du calcul ;
  - « puissance fiscale / CV », heureusement aidé par « case P.6 de la carte grise ; une citadine fait souvent 4 ou 5 CV » ;
  - « Forfait mobilités durables ».
- **Le paragraphe technique sous l'outil :** « non revalorisé en 2026 », « 0,2001 € le kWh du Tarif Bleu d'EDF ». Elle ne le lira pas.
- **« Plus d'aide de l'État » (carte « Aides à l'achat »), qui se lit à contresens :** lu vite, cela veut dire « davantage d'aide ».
- **« Vélo payé en 19 mois » collé au libellé du chiffre annuel :** deux idées dans une seule ligne grise, on ne sait pas laquelle se rapporte à 1 907 €.

## 3. Parcours écran par écran

**Son cas : la page « Vélo électrique ou voiture » avec 9 km et 3 000 € (captures 08)**

- **`08-…-1` : compris.** Le titre « le coût réel de votre trajet » et « Distance jusqu'au travail (aller) » sont limpides, et « aller » évite l'erreur aller-retour. Petite coince : « barème kilométrique » et « VAE » dans l'introduction.
- **`08-…-suite1` : compris, avec une hésitation.** Les boutons CV et la motorisation se comprennent. « Affiner le calcul : 5 autres données » rassure, parce que les valeurs par défaut sont affichées (« Aide à l'achat reçue : 0 € »). Elle ne comprendra pas « Forfait mobilités durables ».
- **`08-…-suite2` : compris.** Le gros chiffre « 1 907 € » se voit tout de suite. Le détail est cohérent : 3 240 km par an, voiture 2 061 €, vélo 154 €, sur 5 ans 6 535 €. Coince : le paragraphe « Coût de la voiture : la moyenne officielle utilisée par les impôts… » arrive après le chiffre, et c'est la seule mise en garde sur le fait qu'elle garde la voiture. L'encadré « Étape suivante » vers les aides est bien placé.
- **`08-…-suite3` : compris.** « Vos réponses sont gardées… ne sont envoyées nulle part » rassure. Le pavé méthode est trop dense pour elle, et « Lire la suite de cette réponse » se demande « de quelle réponse ? ».
- **`08-…-suite4` à `suite6` : compris mais inutile pour elle.** « Guide complet : règles, exceptions, exemples » reste vague. Les questions fréquentes sont pertinentes (« Combien coûte un vélo électrique à recharger par an ? »).
- **Captures `-replis` : compris.** Les 5 champs supplémentaires sont lisibles. « Facultatif pour l'employeur privé ; plafond de 600 € en 2026 » est utile.

**Menu (`02-menu-1` et `02-menu-suite1`) : compris.** Trois rubriques claires. « Vélo ou voiture : le coût » est trouvable sous « Règles, aides, coût ». Elle ne comprendra pas « Speedbike », « Débridage » ni « Draisienne électrique ».

**Accueil (captures 01)**

- **`01-accueil-1` et `suite1` : compris.** L'encadré jaune « Exemple : tous les types, budget de 3 500 € — pas votre résultat » est très clair. On voit « 2 vélos » dans le budget.
- **`01-accueil-suite2` : c'est ici qu'elle trouve sa porte d'entrée.** La carte « Rentable face à la voiture ? » arrive au deuxième ou troisième écran seulement.
- **`suite3` à `suite6` : compris.** Les belles photos aident. Mais seulement 6 modèles, dont 4 au-dessus de 4 000 €. Pour un budget de 3 000 €, il ne reste qu'un vélo pliant à petites roues.
- **`suite7` à `suite9` : coince.** On lit « Autonomie estimée 110 km » à côté de « Autonomie annoncée jusqu'à 97 km ». Le site estime plus que la marque, ce qui l'intrigue. La phrase d'explication est technique (« 5,5 Wh/km »).
- **`suite10` à `suite12` : compris.** Les questions fréquentes sont pertinentes, dont « Un vélo électrique est-il rentable par rapport à la voiture ? ».

**Page 03 par défaut (exemple 8 km, 2 500 €) : compris.** Le bandeau « Exemple… — pas votre résultat » évite la confusion, et il disparaît bien une fois ses chiffres tapés (captures 08).

## 4. Chaque fonction

| Fonction | Trouvée | Comprise | Utile | Évidence |
|---|---|---|---|---|
| Calcul vélo ou voiture | Oui, mais au 2e ou 3e écran de l'accueil ou dans le menu | Oui | Oui, c'est sa question | 4/5 |
| Affiner le calcul | Oui | Plutôt oui, « Forfait mobilités durables » excepté | Moyen | 3/5 |
| Lien vers les aides par collectivité | Oui, encadré « Étape suivante » | Oui | Oui : « Métropole de Lyon » figure dans la liste (vu sur `04-…-replis-1`) | 4/5 |
| « Quel vélo électrique pour vous ? » | Oui, premier outil de l'accueil | Oui | Faible : 2 vélos, dont un pliant | 3/5 |
| Fiches et tableau des 6 vélos | Oui | Oui, avec un doute sur l'autonomie estimée | Faible : 6 modèles seulement | 3/5 |
| Détails et Sources | Oui | Oui | Rassurant, peu lu | 3/5 |
| Oublier mes réponses | Oui | Oui | Rassurant | 4/5 |

## 5. Enchaînement et navigation

L'enchaînement « calcul, puis aide de ma ville » est logique et bien signalé. Le fil d'Ariane et le menu sont clairs.

Deux réserves :
- L'accueil met en avant le choix d'un modèle, pas la rentabilité, alors que le résultat Google promet le « coût réel ».
- Rien ne la ramène du résultat vers des vélos de son budget. « Vélo de ville » est en bas de page, sous « Vélos et outils à voir aussi ».

Défaut visuel sur la capture de référence `04-…-replis-1` : la page dépasse à droite. Le bouton ☰ et la liste des villes sont coupés.

## 6. Difficultés classées

**1. Le résultat suppose qu'elle vend sa voiture (`08-…-suite2`).**
- Vécu : « 1 907 € par an, super… mais je garde ma voiture pour les visites. »
- Recommandation : ajouter une ligne chiffrée « Si vous gardez la voiture : environ X € par an économisés (carburant et entretien seulement) », ou un choix « Je garde la voiture / je m'en sépare ».

**2. Le calcul est caché sur l'accueil (`01-accueil-1`).**
- Vécu : elle croit à un catalogue et doit défiler pour trouver « Rentable face à la voiture ? ».
- Recommandation : un bouton dans le bandeau rouge du premier écran, par exemple « Vélo ou voiture : combien j'économise ? → ».

**3. « Plus d'aide de l'État » se lit à contresens (`08-…-suite5`).**
- Recommandation, texte de remplacement : « L'État n'aide plus depuis 2025 : les aides de 14 villes et régions, montant calculé. »

**4. Un libellé qui mélange deux informations (`08-…-suite2`).**
- Libellé actuel : « Économisé chaque année si le vélo remplace la voiture : vélo payé en 19 mois ».
- Recommandation, deux lignes : « Économisé chaque année : 1 907 € » puis, en dessous, « Votre vélo est remboursé en 19 mois ».

**5. Jargon dans l'introduction (`08-…-1`).**
- Texte actuel : « le calcul met face à face le barème kilométrique et ce que coûte vraiment un VAE ».
- Texte de remplacement : « Entrez votre distance et le prix du vélo : on compare ce que vous coûte la voiture (chiffre officiel des impôts) et ce que coûte vraiment un vélo électrique. »

**6. « Forfait mobilités durables » incompris (`08-…-suite1` et replis).**
- Texte de remplacement : « Prime vélo versée par votre employeur (forfait mobilités durables), par an ».

**7. Autonomie estimée supérieure à l'autonomie annoncée (`01-accueil-suite8`).**
- Recommandation : sous le tableau, une phrase simple, par exemple « Notre estimation peut dépasser celle de la marque : nous comptons pareil pour tous les vélos. »

**8. Peu de modèles pour son budget (`01-accueil-suite1`).**
- Vécu : à 3 000 €, elle ne trouve qu'un vélo pliant à petites roues, ce qui fait douter du mot « comparatif ».
- Recommandation : ajouter des vélos de ville entre 2 000 et 3 500 €.

## 7. À garder

- Le simulateur court, avec les valeurs par défaut affichées dans « Affiner le calcul ».
- L'aide « case P.6 de la carte grise ; une citadine fait souvent 4 ou 5 CV ».
- Le gros chiffre unique, avec un détail cohérent (3 240 km, 2 061 €, 154 €, 6 535 €).
- Le bandeau jaune « Exemple… — pas votre résultat », qui disparaît dès qu'elle saisit ses chiffres.
- L'encadré « Étape suivante » vers les aides, où Lyon est présent.
- « Vos réponses… ne sont envoyées nulle part ».
- « ne vend aucun vélo, aucune commission ».
- Les photos réelles des vélos.

## 8. Notes

Clarté : 6/10
Facilité : 8/10
Utilité : 7/10

Sur la facilité : avec ses 9 km et 3 000 €, elle obtient son chiffre seule en moins d'une minute une fois sur la bonne page. Le 7 en utilité vient de la réponse incomplète pour son cas, puisqu'elle garde la voiture.

Non vérifié : le contenu des replis « Détails », « Sources », des questions fréquentes et du « Guide complet ». Hors de la vérification de Lyon, je n'ai ouvert aucune capture de la page aides.