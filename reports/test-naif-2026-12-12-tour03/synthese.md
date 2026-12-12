# Synthèse des testeurs naïfs, tour 03 (2026-12-12)

Notes : testeur 1 (Karine, 45 ans) 7/7/7 ; testeur 2 (Inès, 24 ans) 8/7/7 ; testeur 3 (Gérard, 61 ans) 7/7/6. Clarté 7,3 et Facilité 7,0 au seuil ; Utilité 6,7 sous le seuil. Corrections ci-dessous, puis tour 04 avec trois nouveaux testeurs.

| Difficulté | Testeurs | Décision |
|---|---|---|
| Photos grises sur l'accueil (Tern, Moustache, Levo, Cube) | 1, 2, 3 | corrigé : le chargement « async » laissait les images non peintes dans la capture pleine page ; images chargées normalement (eager, décodage par défaut) |
| Prime : fourchette au lieu de son montant, faute de connaître sa tranche | 2 (trois tours) | corrigé : champ « Vos revenus » (je ne sais pas / tranche la plus aidée / la moins aidée / au-dessus du plafond), avec l'aide pour lire l'avis d'impôt ; un seul montant dès qu'on choisit |
| Prime : reste à payer calculé sur l'aide maximale | 2 | corrigé : fourchette de reste à payer si la tranche n'est pas connue |
| Prime : conditions cachées dans Détails, ligne « Règle » redondante | 2 (deux tours) | corrigé : conditions en clair sous le montant (« À savoir »), règle passée dans Détails |
| Vélo ou voiture : le gros chiffre suppose qu'on se sépare de la voiture | 1 (trois tours) | corrigé : « Économisé chaque année si le vélo remplace la voiture » |
| « Moyenne officielle des impôts » sème le doute | 1 | corrigé : « Ce que coûte la voiture … (essence, entretien, assurance, usure) » |
| « +6 535 € » : gain ou dépense ? | 1 | corrigé : « Économisé sur 5 ans, achat du vélo déduit » (ou « Perdu » si négatif), sans signe |
| Cadre bas : « prix de la version d'entrée, pas toujours le cadre bas » contredit « au même prix » | 3 | corrigé : phrase par vélo, lue chez la marque (Tero : cadre bas au même prix ; UTO : cadre ouvert d'origine) |
| Menu « Cadre bas (femme) » freine un homme | 3 | corrigé : « Cadre bas, facile à enjamber » |
| « Wh » incompris dans la liste de résultats | 3 | corrigé : « ≈ 64 km par charge · batterie 353 Wh » (les km d'abord) |
| « Plus d'aide de l'État » ambigu (carte des pages voisines) | 1 | corrigé au tour 02 sur l'accueil ; la carte de page voisine reprend le texte court de la page Prime, laissé tel quel car précédé de « Aides à l'achat » |
| Catalogue réduit (2 vélos sous 4 000 €, rien sous 2 999 €) | 1, 2, 3 | non retenu pour ce tour : limite assumée (photos libres de la génération vendue), dite sur l'accueil et au compte rendu |
| Région Nouvelle-Aquitaine absente | 2 | non retenu : aucune aide régionale aux particuliers trouvée |
| Calcul vélo/voiture centré sur le trajet de travail | 3 | non retenu : objet de la page |
| « Affiner le calcul » : quel calcul ? | 3 | non retenu : libellé de la trame commun aux sites |
| Photo du Tero (cadre droit) absente de la page cadre bas | 3 | non retenu : choix du tour 02 (photo à cadre droit retirée de cette page, demande d'un autre senior) ; le texte dit que la version cadre bas existe au même prix |
