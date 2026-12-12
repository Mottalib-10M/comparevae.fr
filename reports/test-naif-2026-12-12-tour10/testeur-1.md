# Test naïf comparevae.fr, tour 10 : testeur 1

**Persona** : Isabelle, 49 ans, secrétaire médicale à Reims. Elle veut savoir si elle peut toucher une aide pour un vélo électrique avant d'en acheter un. Elle lit vite sur son téléphone et n'aime pas le vocabulaire administratif.
**Avant le site** : un résultat Google « Vélo électrique : comparatif des modèles et coût réel 2026 », site Compare VAE, icône rouge avec un vélo et un éclair.
**Son cas** : page « Prime vélo électrique », avec « Ma ville n'est pas dans la liste » choisi (Reims n'y est pas), sur un téléphone neuf.

---

## 1. Concept

**Après 5 secondes (accueil, `01-accueil-1.png`)** : « C'est un comparatif de vélos électriques, avec les prix. » Le titre « Vélo électrique : comparer les modèles, l'autonomie et le coût réel » reprend bien le résultat Google, et l'icône rouge au vélo est la même. Elle sait qu'elle est au bon endroit pour *choisir* un vélo. En revanche, pour *sa* question (l'aide), le premier écran ne dit presque rien. Le mot n'apparaît qu'en fin de paragraphe, noyé : « …et les outils pour l'aide locale et le coût face à la voiture ». Les deux liens mis en avant parlent d'autre chose : « Vélo ou voiture : combien j'économise → » et « Balades et retraite : quel vélo → ».

**Après 2 minutes** : « C'est un site qui compare les vélos électriques, dit combien ça coûte face à la voiture, et explique les aides qui restent. Il n'y a plus de prime de l'État, seulement des aides locales. Pour Reims, ils n'ont rien de précis : je dois appeler ma mairie. »

- **Clair ?** Oui pour le comparatif. Pour l'aide, ça devient clair seulement une fois sur la page « Prime vélo électrique ».
- **Pour qui ?** Quelqu'un qui va acheter un VAE en France. Le sigle est expliqué tout de suite : « Des vélos à assistance électrique (VAE) ».
- **Bénéfice concret pour elle** : une information nette qu'elle ignorait, « L'État ne verse plus rien depuis le 14 février 2025 ». Une marche à suivre : mairie, puis agglomération ou région, puis employeur. Et l'avertissement de ne pas acheter avant d'avoir lu le règlement. Il ne lui donne ni montant ni nom d'organisme pour Reims.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour l'essentiel, avec des décrochages de vocabulaire.** Le message principal passe en une lecture : « La prime vélo électrique de l'État a disparu le 14 février 2025. Restent les aides des villes, métropoles et régions ». C'est là que ça décroche :

- « Votre ville n'est pas dans nos 14 **règlements lus** ». Elle ne comprend pas de quels « règlements » on parle ni ce que veut dire « lus ».
- « **trois guichets — 3 guichets** ». C'est un mot d'administration, et il est répété deux fois dans la même phrase.
- « Votre **agglomération ou métropole**, puis votre région ». Elle habite Reims et ne sait pas si elle dépend d'une « agglomération » ou d'une « métropole », ni comment ça s'appelle. Le site ne le lui dit pas.
- « **forfait mobilités durables** ». Grâce à « demandez aux ressources humaines », elle comprend à peu près qu'il s'agit d'un geste de l'employeur, mais le nom lui reste opaque.
- Dans le texte déplié : « ménages au **quotient familial** le plus bas », « **revenu fiscal de référence par part** », « **collectivités** ». C'est le vocabulaire qu'elle fuit.
- L'étiquette « **ATTENTION** », en jaune et orange au-dessus de « À demander chez vous », lui fait d'abord croire qu'elle a fait une erreur ou qu'elle n'a droit à rien.

## 3. Parcours écran par écran

| Écran | Ce qu'elle croit, ce qu'elle fait | Compris / coince |
|---|---|---|
| `08-…-99-1.png` | Titre « Prime vélo électrique 2026 : les aides qui restent ». Elle comprend que l'État ne donne plus rien. « Où habitez-vous ? » : elle cherche Reims, ne la trouve pas, prend « Ma ville n'est pas dans la liste ». Le bloc « ATTENTION / À demander chez vous » s'affiche. | **Compris** pour l'État. **Coince** sur « ATTENTION », qui inquiète, et sur « 14 règlements lus ». |
| `08-…-99-replis-1.png` / `replis-suite1` (liste ouverte) | Elle voit Angers, Bordeaux, Île-de-France, Lyon, Marseille, Montpellier, Nantes, Occitanie, Paris, Rouen, Saint-Étienne : 11 lieux visibles alors que le texte annonce « 14 ». Ni Reims, ni Grand Reims, ni Grand Est. Les noms entre parenthèses sont longs, et « Marseille (Aix-Marseille-Provence (ZFE de… » est coupé. | **Coince** : elle se demande si Reims est plus bas et si « Grand Est » existerait sous un autre nom. Entre « 11 » et « 14 », elle ne sait pas ce qu'elle a raté. |
| `08-…-99-suite1.png` | Les trois pistes : mairie, agglomération ou métropole puis région, employeur. « Achetez seulement après avoir lu le règlement ». « Étape suivante : Appelez ou écrivez à votre mairie avant d'acheter ». | **Compris** : c'est le cœur utile. **Coince** un peu : la piste 1 est en gras, les pistes 2 et 3 ont un titre gris, et la coupure « de-mandez » se lit mal. |
| `08-…-99-replis-suite2.png` | Phrase « la plupart des aides exigent une demande **après** l'achat » juste au-dessus de « Appelez… votre mairie **avant** d'acheter ». | **Hésitation** : « avant ou après ? » Elle finit par comprendre (se renseigner avant, déposer après), mais il faut relire. |
| `08-…-99-suite2.png` | « Sources », puis « Vos réponses sont gardées pour les autres pages… ne sont envoyées nulle part » : rassurant. Plus bas, le paragraphe sur Service-Public et « collectivités », puis « Lire la suite de cette réponse ». | Compris. Elle ne sait pas qu'il y a des montants derrière « Lire la suite ». |
| `08-…-99-replis-suite3.png` (suite dépliée) | « Les montants vont d'un forfait de 200 € … à 800 € au mieux à Nantes ». C'est **l'ordre de grandeur qu'elle cherchait**, mais il est caché et entouré de « quotient familial » et de « revenu fiscal de référence par part ». « interdisent de revendre le vélo pendant deux à cinq ans » : bon à savoir. | **Coince** : l'information chiffrée la plus utile est repliée. |
| `08-…-99-suite3.png` | « Questions fréquentes ». « Faut-il demander l'aide avant d'acheter le vélo ? » correspond exactement à sa question. « Peut-on cumuler l'aide d'Île-de-France Mobilités et celle de Paris ? » ne la concerne pas. | Compris. Elle ouvrirait la question « avant d'acheter ». |
| `08-…-99-suite4/5.png` | « Vélos et outils à voir aussi », signature « Rédigé par Radif Partners », « Mis à jour le 12 décembre 2026 ». | Compris. La date récente rassure. |
| `02-menu-1.png` / `suite1` | Trois groupes. « Aides à l'achat » est dans le troisième, « Règles, aides, coût ». | **Trouvé**, mais seulement après avoir lu deux groupes sur le type de vélo. Le sous-titre « Aides locales, speed bike, assurance, batterie » l'aide. |
| `01-accueil-1.png` | Comparateur, avec le formulaire « Quel vélo électrique pour vous ? ». | Compris. Rien sur l'aide au premier coup d'œil. |
| `01-accueil-suite1/2.png` | « Exemple… — pas votre résultat » : clair. 6 vélos avec prix, km et poids. « Étape suivante … regardez l'aide de votre ville avant d'acheter. Les aides à l'achat → ». | **Premier vrai lien vers l'aide**, au 2ᵉ ou 3ᵉ écran. |
| `01-accueil-suite3.png` | « Quatre questions avant d'acheter », dont « Quelle aide chez moi ? L'État n'aide plus depuis 2025 : voici les aides des villes et régions. » | **C'est son bouton**, mais au 4ᵉ écran. |
| `01-accueil-suite4…10` | Fiches photo des vélos, chacune avec « Photo sous licence libre : Matti Blume, CC BY-SA 4.0 ». | Compris. La mention de licence répétée sur chaque fiche est du bruit pour elle. |
| `01-accueil-suite11/12` | « Ce qui fait un VAE, en quatre chiffres » : 250 W, 25 km/h, 600 €, « Aide de l'État depuis le 14 février 2025 : 0 € ». | Le « 0 € » est très parlant. « Forfait mobilités durables, plafond 2026 : 600 € » peut lui faire croire à une aide de 600 € pour tout le monde. |
| `03-…-ou-voiture-1` → `suite6` | Calcul vélo contre voiture : « Distance jusqu'au travail (aller) », « Jours à vélo par semaine », « puissance fiscale » (avec « case P.6 de la carte grise » : bien). Résultat « 1 678 € », « vélo payé en 18 mois ». « Aide à l'achat reçue : 0 € » est replié dans « Affiner le calcul ». | Compris dans l'ensemble. « barème kilométrique » et « CV » sont plus techniques. Pour elle, la page est secondaire. |

## 4. Chaque fonction

| Fonction | Trouvée ? | Comprise ? | Utile pour elle ? | Évidence /5 |
|---|---|---|---|---|
| Choix « Où habitez-vous ? » (aides) | Oui, dès le premier écran de la page | Oui | Peu : Reims absente, réponse générique | 4 |
| Réponse « À demander chez vous » + 3 pistes | Oui | Oui, avec une gêne de vocabulaire (« guichets », « règlements lus ») | Oui : lui dit quoi faire | 3 |
| « Étape suivante » (appeler la mairie) | Oui | Oui | Oui, c'est la meilleure phrase pour elle | 5 |
| Montants 200 € à 800 € (texte « Lire la suite ») | Difficilement, c'est replié | Moyennement (« quotient familial ») | Oui : ordre de grandeur | 2 |
| Questions fréquentes | Oui | Oui | Oui (« avant d'acheter ? ») | 4 |
| Lien vers les aides depuis l'accueil | Tard (2ᵉ et 4ᵉ écrans) | Oui | Oui | 2 |
| Menu ☰ → « Aides à l'achat » | Oui, 3ᵉ groupe | Oui | Oui | 3 |
| Comparateur de vélos (accueil) | Oui | Oui | Secondaire, utile ensuite | 4 |
| Calcul vélo contre voiture | Oui | Oui, avec un peu de jargon | Secondaire | 4 |
| « Oublier mes réponses » / réponses gardées sur l'appareil | Oui | Oui | Rassurant | 4 |

## 5. Enchaînement et navigation

- Si elle arrive depuis Google (le résultat vise l'accueil), le chemin vers l'aide est trop long. Le premier écran met en avant « Vélo ou voiture » et « Balades et retraite », pas l'aide. Le lien utile n'arrive qu'au bas du résultat du comparateur, puis dans la carte « Quelle aide chez moi ? » au 4ᵉ écran.
- Une fois sur la page des aides, l'enchaînement est bon : question, réponse, étape suivante, FAQ, pages liées.
- Le fil d'Ariane « Accueil / Aides à l'achat » et le menu sont cohérents. Le nom change pourtant d'un écran à l'autre : le titre dit « Prime vélo électrique », le menu dit « Aides à l'achat », l'accueil dit « Quelle aide chez moi ? » et « Les aides à l'achat → », et la page voiture dit « Aides à l'achat par collectivité → ». C'est le même endroit sous quatre noms.
- La page voiture renvoie bien vers les aides (« Étape suivante : Regardez si votre ville ou votre région verse une aide »), et la carte « Aides à l'achat » promet « les aides de 14 collectivités, montant calculé ». Pour elle, il n'y a pas de montant calculé, puisque Reims n'y est pas : la promesse ne tient pas dans son cas.
- Le bas de page « Vélos et outils à voir aussi » de la page des aides propose « Occasion… aides possibles », ce qui est une piste pertinente.

## 6. Difficultés classées

1. **Reims (et Grand Est) absente, réponse générique** (`08-…-99-1`, `replis-1`)
   - *Vécu* : elle cherche Reims dans la liste, ne la trouve pas et repart avec « demandez à votre mairie ». Elle ne sait toujours pas si une aide existe chez elle, ni qui la verse.
   - *Recommandation* : quand la ville n'est pas listée, demander le code postal ou la ville en texte libre et afficher au moins le nom de l'agglomération et de la région concernées (pour elle, le Grand Reims et la Région Grand Est), avec « non vérifié par nous » si besoin. À défaut, ajouter une ligne : « Votre agglomération : son nom figure sur le site de votre mairie (ex. "Grand …", "… Métropole"). »
2. **Vocabulaire administratif dans la réponse** (`08-…-99-1`, `suite1`)
   - *Vécu* : « 14 règlements lus », « guichets — 3 guichets », « agglomération ou métropole » la font relire.
   - *Texte de remplacement* : « Nous n'avons pas encore les aides de votre ville. S'il en existe une, elle vient de l'un de ces trois endroits : »
3. **L'étiquette « ATTENTION » inquiète à tort** (`08-…-99-1`)
   - *Vécu* : elle croit d'abord qu'elle n'a droit à rien ou qu'elle s'est trompée.
   - *Recommandation* : remplacer par une étiquette neutre, par exemple « À VÉRIFIER », et le titre par « Une aide existe peut-être près de chez vous ».
4. **L'aide est peu visible depuis l'accueil** (`01-accueil-1`, `suite3`)
   - *Vécu* : elle vient pour l'aide et voit d'abord un comparateur. Elle doit descendre 2 à 4 écrans.
   - *Recommandation* : ajouter en tête, à côté des deux liens existants, un troisième lien : « Quelle aide pour mon vélo ? → ».
5. **L'ordre de grandeur (200 € à 800 €) est caché** (`08-…-99-suite2`, `replis-suite3`)
   - *Vécu* : la seule information chiffrée qui l'aiderait à décider est derrière « Lire la suite de cette réponse ».
   - *Texte à ajouter dans la réponse* : « Là où elles existent, ces aides vont en général de 200 € à 800 €, souvent selon vos revenus. »
6. **« Après l'achat » contre « avant d'acheter »** (`08-…-99-suite1`)
   - *Vécu* : elle hésite sur le bon moment.
   - *Texte de remplacement* : « Renseignez-vous avant d'acheter. Le dossier se dépose en général après l'achat, dans un délai fixé, avec une facture à votre nom chez un professionnel. »
7. **Liste : 11 lieux visibles pour « 14 » annoncés, noms à rallonge** (`08-…-99-replis-1`)
   - *Vécu* : elle doute d'avoir tout vu. « Marseille (Aix-Marseille-Provence (ZFE de… » est coupé.
   - *Recommandation* : libellés courts (« Marseille », « Lyon »…), régions groupées à part, et une ligne d'aide sous le champ : « Votre ville n'y est pas ? Choisissez "Ma ville n'est pas dans la liste". »
8. **Le chiffre « 600 € » de l'accueil peut tromper** (`01-accueil-suite11`)
   - *Vécu* : « Forfait mobilités durables, plafond 2026 : 600 € », placé juste à côté de « Aide de l'État : 0 € », peut faire croire à un droit automatique.
   - *Texte de remplacement* : « Aide possible de votre employeur, s'il le veut : jusqu'à 600 € par an ».

## 7. À garder

- Le titre et le chapeau de la page des aides : « La prime vélo électrique de l'État a disparu le 14 février 2025. Restent les aides des villes, métropoles et régions ». C'est franc, daté et compris en une lecture.
- « L'État ne verse plus rien depuis le 14 février 2025. » et le « 0 € » de l'accueil.
- La case « Étape suivante : Appelez ou écrivez à votre mairie avant d'acheter… », concrète et rassurante.
- « gardez seulement les pages officielles, pas les sites de vendeurs ».
- « Vos réponses sont gardées pour les autres pages. Elles restent sur cet appareil et ne sont envoyées nulle part. »
- Le cadre « Exemple… — pas votre résultat » sur les calculs.
- La FAQ « Faut-il demander l'aide avant d'acheter le vélo ? ».
- « Mis à jour le 12 décembre 2026 » et « ne vend aucun vélo, aucune commission » : c'est ce qui la fait faire confiance au site.
- Sur la page voiture : « case P.6 de la carte grise ; une citadine fait souvent 4 ou 5 CV ».

## 8. Notes

Clarté : 7/10
Facilité : 6/10
Utilité : 6/10
