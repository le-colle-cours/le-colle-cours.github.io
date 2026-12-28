/* Le Collé — planning de révision.
   Fichier maintenu à la main (non régénéré par outils/generer_site.py). Les titres, pages et liens viennent de livres.js.
   examens : difficulte de 1 (abordable) à 3 (difficile), estimation à ajuster ; format = forme de l'épreuve.
   seances : examen = id de l'examen préparé ; min = durée conseillée ; annale = sujet à faire en temps réel (non publié ici) ;
   avec = [livre, 'tout'] (livre entier, une seule séance) | [livre, chapitres] | [livre, 'fiche'] | [livre, 'sujet']. */
window.LC_PLANNING = {
  examens: [
    { id: 'metrologie', titre: 'Métrologie et circuits', date: '2027-01-04', moment: 'après-midi (1er)', difficulte: 2, format: 'métrologie, monophasé et triphasé' },
    { id: 'electromag', titre: 'Électromagnétisme', date: '2027-01-04', moment: 'après-midi (2e)', difficulte: 3, format: 'fascicule de formules fourni' },
    { id: 'be-logique', titre: 'BE Fonctions logiques', date: '2027-01-05', moment: 'après-midi', difficulte: 2, format: 'pratique, individuel, sur machine (à confirmer)' },
    { id: 'logique', titre: 'Fonctions logiques', date: '2027-01-11', moment: 'après-midi (1er)', difficulte: 2, format: 'écrit' },
    { id: 'probas', titre: 'Probabilités', date: '2027-01-11', moment: 'après-midi (2e)', difficulte: 3, format: 'écrit' },
    { id: 'tp', titre: 'TP Circuits', date: '2027-01-13', moment: 'matin', difficulte: 2, format: 'pratique, courants forts' },
    { id: 'be-probas', titre: 'BE Probabilités', date: '2027-01-14', moment: 'matin', difficulte: 2, format: 'écrit, une feuille A4 recto-verso manuscrite autorisée' },
    { id: 'lignes', titre: 'Propagation des lignes', date: '2027-01-15', moment: 'matin (1er)', difficulte: 3, format: 'écrit' },
    { id: 'archi', titre: 'Architecture et programmation', date: '2027-01-15', moment: 'matin (2e)', difficulte: 2, format: 'écrit, calculatrice simple' }
  ],
  jours: [
    { date: '2026-12-29', note: 'Les deux livres du 4 janvier sont lus.', seances: [
      { moment: 'Matin', examen: 'electromag', min: 210, avec: [['electromagnetisme', 'tout']], consigne: 'Tout le livre d\'une traite. Cocher au passage les démonstrations et exercices qui bloquent, sans s\'arrêter dessus.' },
      { moment: 'Après-midi', examen: 'metrologie', min: 150, avec: [['metrologie-circuits-puissance', 'tout']], consigne: 'Tout le livre. S\'attarder sur les incertitudes, le bilan de Boucherot et le triphasé.' }
    ] },
    { date: '2026-12-30', note: 'Première semaine : tous les livres sont lus, il ne reste que de l\'entraînement.', seances: [
      { moment: 'Matin', examen: 'be-logique', min: 75, avec: [['logique-combinatoire', 'tout'], ['logique-sequentielle', 'tout']], consigne: 'Deux livres courts, à la suite : Karnaugh, puis du graphe d\'états aux équations.' },
      { moment: 'Après-midi', examen: 'be-logique', min: 135, avec: [['fonctions-logiques', 'tout']], consigne: 'Tout le livre : il sert pour le BE du 5 et pour l\'examen du 11.' }
    ] },
    { date: '2026-12-31', note: 'Soirée libre.', seances: [
      { moment: 'Matin', examen: 'electromag', min: 150, annale: '2021-22, avec corrigé', avec: [['electromagnetisme', 'fiche']], consigne: 'En temps réel, avec le fascicule fourni à l\'examen, puis correction.' },
      { moment: 'Après-midi', examen: 'metrologie', min: 120, annale: '2022-23, avec corrigé', avec: [['metrologie-circuits-puissance', 'fiche']], consigne: 'En temps réel, puis correction.' }
    ] },
    { date: '2027-01-01', note: 'Matinée libre, journée légère.', seances: [
      { moment: 'Après-midi', examen: 'be-logique', min: 75, avec: [['logique-sequentielle', 'sujet']], consigne: 'Examen blanc d\'une heure, puis correction.' },
      { moment: 'Après-midi', examen: 'be-logique', min: 60, avec: [['fonctions-logiques', [7]]], consigne: 'Refaire seul, sans regarder, l\'afficheur 7 segments et le compteur : équations, puis schéma.' }
    ] },
    { date: '2027-01-02', seances: [
      { moment: 'Matin', examen: 'electromag', min: 150, annale: '2025-26, avec corrigé', avec: [['electromagnetisme', 'fiche']], consigne: 'Sujet récent, en temps réel, puis correction.' },
      { moment: 'Après-midi', examen: 'metrologie', min: 100, annale: '2020-21, avec corrigé', avec: [['metrologie-circuits-puissance', 'fiche']], consigne: 'En temps réel, puis correction.' },
      { moment: 'Soir', examen: 'be-logique', min: 75, avec: [['fonctions-logiques', [7]]], consigne: 'Refaire seul le décompteur et la machine à états du code, si possible sous Quartus.' }
    ] },
    { date: '2027-01-03', note: 'Veille d\'examens : rien de nouveau, coucher tôt.', seances: [
      { moment: 'Matin', examen: 'electromag', min: 90, avec: [['electromagnetisme', [11]]], consigne: 'Refaire sans le corrigé les exercices types cochés et les points ratés aux annales.' },
      { moment: 'Après-midi', examen: 'metrologie', min: 75, avec: [['metrologie-circuits-puissance', [7]]], consigne: 'Refaire les exercices types ratés, puis relire le sujet 2024-25.' },
      { moment: 'Soir', examen: 'electromag', min: 30, avec: [['electromagnetisme', 'fiche'], ['metrologie-circuits-puissance', 'fiche']], consigne: 'Dernière lecture des deux fiches.' }
    ] },
    { date: '2027-01-04', seances: [
      { moment: 'Midi', examen: 'metrologie', min: 15, avec: [['metrologie-circuits-puissance', 'fiche']], consigne: 'Relecture.' },
      { moment: 'Midi', examen: 'electromag', min: 20, avec: [['electromagnetisme', 'fiche']], consigne: 'Relecture.' },
      { moment: 'Soir', examen: 'be-logique', min: 60, avec: [['fonctions-logiques', [7]], ['logique-sequentielle', 'fiche']], consigne: 'Refaire de tête un module complet, puis relire la partie débogage.' }
    ] },
    { date: '2027-01-05', note: 'Soirée de repos.', seances: [
      { moment: 'Midi', examen: 'be-logique', min: 20, avec: [['logique-combinatoire', 'fiche'], ['logique-sequentielle', 'fiche']], consigne: 'Relecture.' }
    ] },
    { date: '2027-01-06', seances: [
      { moment: 'Midi', examen: 'tp', min: 20, avec: [['tp1-courants-forts-monophase', 'fiche']], consigne: 'Juste après la séance : noter les montages et les réglages, à chaud.' },
      { moment: 'Après-midi', examen: 'probas', min: 105, avec: [['probabilites', 'tout']], consigne: 'Tout le livre. S\'attarder sur le changement de variables et les convergences.' },
      { moment: 'Soir', examen: 'lignes', min: 90, avec: [['propagation-lignes', 'tout']], consigne: 'Tout le livre. L\'essentiel : coefficient de réflexion, impédance ramenée, paramètres S.' }
    ] },
    { date: '2027-01-07', note: 'Journée chargée : une seule séance.', seances: [
      { moment: 'Soir', examen: 'be-probas', min: 60, avec: [['be-probabilites-matlab', 'tout']], consigne: 'Tout le carnet : savoir écrire chaque algorithme en pseudo-code et expliquer les résultats.' }
    ] },
    { date: '2027-01-08', note: 'Le livre d\'architecture est le dernier long : ensuite, il ne reste que le petit carnet de TP.', seances: [
      { moment: 'Fin d\'après-midi', examen: 'archi', min: 150, avec: [['architecture-assembleur', 'tout']], consigne: 'Tout le livre. S\'attarder sur le chemin de données, l\'assembleur et le décodage d\'adresse.' }
    ] },
    { date: '2027-01-09', seances: [
      { moment: 'Matin', examen: 'logique', min: 120, annale: '2018-19, avec corrigé', avec: [['fonctions-logiques', 'fiche']], consigne: 'Relire la fiche, puis l\'annale en temps réel et la correction.' },
      { moment: 'Après-midi', examen: 'probas', min: 150, annale: '2024-25, avec corrigé', avec: [['probabilites', 'fiche']], consigne: 'En temps réel, puis correction.' }
    ] },
    { date: '2027-01-10', note: 'Veille d\'examens : rien de nouveau, coucher tôt.', seances: [
      { moment: 'Matin', examen: 'logique', min: 105, annale: 'les deux exemples de sujets', avec: [['fonctions-logiques', [8]]], consigne: 'Les sujets d\'abord, puis les exercices types sur les points ratés.' },
      { moment: 'Après-midi', examen: 'probas', min: 150, annale: '2025-26, avec corrigé', avec: [['probabilites', [5]]], consigne: 'Sujet récent, en temps réel, puis les exercices types sur les points ratés.' }
    ] },
    { date: '2027-01-11', seances: [
      { moment: 'Midi', examen: 'logique', min: 15, avec: [['fonctions-logiques', 'fiche']], consigne: 'Relecture.' },
      { moment: 'Midi', examen: 'probas', min: 15, avec: [['probabilites', 'fiche']], consigne: 'Relecture.' },
      { moment: 'Soir', examen: 'tp', min: 45, avec: [['tp1-courants-forts-monophase', 'tout']], consigne: 'Tout le carnet : sécurité, câblage, appareils, montages.' }
    ] },
    { date: '2027-01-12', seances: [
      { moment: 'Matin', examen: 'tp', min: 60, avec: [['tp1-courants-forts-monophase', 'fiche']], consigne: 'Refaire la prédétermination sans regarder, puis dérouler chaque montage de tête.' },
      { moment: 'Matin', examen: 'archi', min: 90, annale: '2024-25', avec: [['architecture-assembleur', 'fiche']], consigne: 'En temps réel, puis reprendre les points ratés.' },
      { moment: 'Soir', examen: 'tp', min: 25, avec: [['tp1-courants-forts-monophase', 'fiche']], consigne: 'Relecture.' }
    ] },
    { date: '2027-01-13', seances: [
      { moment: 'Après-midi', examen: 'be-probas', min: 90, avec: [['be-probabilites-matlab', [9]]], consigne: 'Rédiger à la main la feuille A4 autorisée : algorithmes, lois, interprétations.' },
      { moment: 'Après-midi', examen: 'lignes', min: 75, annale: 'janvier 2025, avec corrigé', avec: [['propagation-lignes', 'fiche']], consigne: 'En temps réel, puis correction.' },
      { moment: 'Soir', examen: 'archi', min: 45, avec: [['architecture-assembleur', [9]]], consigne: 'Refaire sans le corrigé : nouvelle instruction, mémoire, clavier et afficheur.' }
    ] },
    { date: '2027-01-14', seances: [
      { moment: 'Tôt le matin', examen: 'be-probas', min: 30, avec: [['be-probabilites-matlab', [9]]], consigne: 'Relire la feuille A4 et la glisser dans le sac.' },
      { moment: 'Midi', examen: 'lignes', min: 60, avec: [['propagation-lignes', [5]]], consigne: 'Refaire sans calculatrice les exercices types et les points ratés à l\'annale.' },
      { moment: 'Soir', examen: 'archi', min: 25, avec: [['architecture-assembleur', 'fiche']], consigne: 'Relecture.' },
      { moment: 'Soir', examen: 'lignes', min: 20, avec: [['propagation-lignes', 'fiche']], consigne: 'Dernière lecture.' }
    ] },
    { date: '2027-01-15', seances: [
      { moment: 'Entre les deux', examen: 'archi', min: 30, avec: [['architecture-assembleur', 'fiche']], consigne: 'Relecture.' }
    ] }
  ]
};
