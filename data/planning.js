/* Le Collé — planning de révision.
   Fichier maintenu à la main (non régénéré par outils/generer_site.py). Les titres, pages et liens viennent de livres.js.
   examens : difficulte de 1 (abordable) à 3 (difficile), estimation à ajuster ; format = forme de l'épreuve.
   seances : examen = id de l'examen préparé ; min = durée conseillée ; annale = sujet à faire en temps réel (non publié ici) ;
   avec = [livre, chapitres] | [livre, 'fiche'] | [livre, 'sujet']. */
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
    { date: '2026-12-28', seances: [
      { moment: 'Matin', examen: 'electromag', min: 120, avec: [['electromagnetisme', [1, 2, 3]]], consigne: 'Savoir utiliser gradient, divergence, rotationnel et les 4 équations de Maxwell.' },
      { moment: 'Après-midi', examen: 'metrologie', min: 75, avec: [['metrologie-circuits-puissance', [1, 2]]], consigne: 'Refaire un calcul d\'incertitude complet, puis le TD 1.' },
      { moment: 'Soir', examen: 'be-logique', min: 45, avec: [['logique-combinatoire', [1]]], consigne: 'Refaire les tableaux de Karnaugh.' }
    ] },
    { date: '2026-12-29', seances: [
      { moment: 'Matin', examen: 'electromag', min: 120, avec: [['electromagnetisme', [4, 5]]], consigne: 'Gauss, puis Biot et Savart : refaire les exemples sans regarder.' },
      { moment: 'Après-midi', examen: 'metrologie', min: 90, avec: [['metrologie-circuits-puissance', [3, 4]]], consigne: 'Valeurs moyenne et efficace, choix de l\'appareil, puis le TD 2.' },
      { moment: 'Soir', examen: 'be-logique', min: 45, avec: [['logique-sequentielle', [1]]], consigne: 'Du diagramme d\'états aux équations des bascules.' }
    ] },
    { date: '2026-12-30', seances: [
      { moment: 'Matin', examen: 'electromag', min: 135, avec: [['electromagnetisme', [6, 7]]], consigne: 'Théorème d\'Ampère et loi de Faraday, puis TD d\'électrostatique et de magnétostatique.' },
      { moment: 'Après-midi', examen: 'metrologie', min: 90, avec: [['metrologie-circuits-puissance', [5, 6]]], consigne: 'Bilan de Boucherot en monophasé puis en triphasé : les deux sont annoncés à l\'examen.' },
      { moment: 'Soir', examen: 'be-logique', min: 65, avec: [['fonctions-logiques', [3, 4]]], consigne: 'Bascule D et compteurs synchrones.' }
    ] },
    { date: '2026-12-31', note: 'Soirée libre.', seances: [
      { moment: 'Matin', examen: 'electromag', min: 90, avec: [['electromagnetisme', [8, 9]]], consigne: 'Calcul d\'une inductance, équation d\'onde, vecteur de Poynting.' },
      { moment: 'Après-midi', examen: 'be-logique', min: 75, avec: [['fonctions-logiques', [7]]], consigne: 'Refaire seul l\'afficheur 7 segments et le compteur : équations, puis schéma.' },
      { moment: 'Après-midi', examen: 'probas', min: 65, avec: [['probabilites', [1, 2]]], consigne: 'De l\'avance sur la deuxième semaine.' }
    ] },
    { date: '2027-01-01', note: 'Matinée libre, journée légère.', seances: [
      { moment: 'Après-midi', examen: 'electromag', min: 35, avec: [['electromagnetisme', [10]]], consigne: 'Dernier chapitre : le cours est bouclé.' },
      { moment: 'Après-midi', examen: 'be-logique', min: 75, avec: [['logique-sequentielle', 'sujet']], consigne: 'Examen blanc d\'une heure, puis correction.' },
      { moment: 'Soir', examen: 'archi', min: 55, avec: [['architecture-assembleur', [1, 2]]], consigne: 'Lecture facile, de l\'avance sur un module long.' }
    ] },
    { date: '2027-01-02', seances: [
      { moment: 'Matin', examen: 'electromag', min: 150, annale: '2021-22, avec corrigé', avec: [['electromagnetisme', 'fiche']], consigne: 'En temps réel, avec le fascicule fourni à l\'examen, puis correction.' },
      { moment: 'Après-midi', examen: 'metrologie', min: 120, annale: '2022-23, avec corrigé', avec: [['metrologie-circuits-puissance', 'fiche']], consigne: 'En temps réel, puis correction.' },
      { moment: 'Soir', examen: 'be-logique', min: 75, avec: [['fonctions-logiques', [7]]], consigne: 'Refaire seul le décompteur et la machine à états du code, si possible sous Quartus.' }
    ] },
    { date: '2027-01-03', note: 'Veille d\'examens : aucun chapitre nouveau, coucher tôt.', seances: [
      { moment: 'Matin', examen: 'electromag', min: 150, annale: '2025-26, avec corrigé', avec: [['electromagnetisme', 'fiche']], consigne: 'Sujet récent, en temps réel.' },
      { moment: 'Après-midi', examen: 'metrologie', min: 100, annale: '2020-21, avec corrigé', avec: [['metrologie-circuits-puissance', 'fiche']], consigne: 'En temps réel, puis relire le sujet 2024-25.' },
      { moment: 'Soir', examen: 'metrologie', min: 20, avec: [['metrologie-circuits-puissance', 'fiche']], consigne: 'Dernière lecture.' }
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
      { moment: 'Après-midi', examen: 'probas', min: 95, avec: [['probabilites', [3, 4]]], consigne: 'Changement de variables, covariance, fonction caractéristique, convergences.' },
      { moment: 'Après-midi', examen: 'lignes', min: 50, avec: [['propagation-lignes', [1]]], consigne: 'Modèle RLCG, impédance caractéristique, vitesses.' },
      { moment: 'Soir', examen: 'archi', min: 60, avec: [['architecture-assembleur', [3, 4]]], consigne: 'Suivre une instruction dans le chemin de données, modes d\'adressage.' }
    ] },
    { date: '2027-01-07', note: 'Journée chargée : une seule séance.', seances: [
      { moment: 'Soir', examen: 'lignes', min: 45, avec: [['propagation-lignes', [2]]], consigne: 'Coefficient de réflexion et impédance ramenée : le cœur du cours.' }
    ] },
    { date: '2027-01-08', seances: [
      { moment: 'Fin d\'après-midi', examen: 'be-probas', min: 50, avec: [['be-probabilites-matlab', [1, 2, 3, 4]]], consigne: 'Écrire chaque programme en pseudo-code et savoir expliquer les résultats.' },
      { moment: 'Fin d\'après-midi', examen: 'logique', min: 50, avec: [['fonctions-logiques', [1]]], consigne: 'Synthèse d\'une fonction en CMOS.' },
      { moment: 'Soir', examen: 'logique', min: 50, avec: [['fonctions-logiques', [2]]], consigne: 'Multiplexeurs, décodeurs, additionneurs.' }
    ] },
    { date: '2027-01-09', seances: [
      { moment: 'Matin', examen: 'logique', min: 145, annale: '2018-19, avec corrigé', avec: [['fonctions-logiques', [5, 6]]], consigne: 'Mémoires et composants programmables, puis l\'annale en temps réel.' },
      { moment: 'Après-midi', examen: 'probas', min: 150, annale: '2024-25, avec corrigé', avec: [['probabilites', 'fiche']], consigne: 'En temps réel, puis correction.' },
      { moment: 'Soir', examen: 'archi', min: 75, avec: [['architecture-assembleur', [5, 6]]], consigne: 'SI, POUR et TANT QUE en assembleur, décodage d\'adresse.' }
    ] },
    { date: '2027-01-10', note: 'Veille d\'examens : aucun chapitre nouveau, coucher tôt.', seances: [
      { moment: 'Matin', examen: 'logique', min: 105, annale: 'les deux exemples de sujets', avec: [['fonctions-logiques', 'fiche'], ['fonctions-logiques', [3, 4]]], consigne: 'Revoir d\'abord bascules et compteurs.' },
      { moment: 'Après-midi', examen: 'probas', min: 150, annale: '2025-26, avec corrigé', avec: [['probabilites', 'fiche']], consigne: 'Sujet récent, en temps réel.' }
    ] },
    { date: '2027-01-11', seances: [
      { moment: 'Midi', examen: 'logique', min: 15, avec: [['fonctions-logiques', 'fiche']], consigne: 'Relecture.' },
      { moment: 'Midi', examen: 'probas', min: 15, avec: [['probabilites', 'fiche']], consigne: 'Relecture.' },
      { moment: 'Soir', examen: 'tp', min: 30, avec: [['tp1-courants-forts-monophase', [1, 2]]], consigne: 'Séance courte : sécurité, câblage, appareils.' }
    ] },
    { date: '2027-01-12', seances: [
      { moment: 'Matin', examen: 'tp', min: 75, avec: [['tp1-courants-forts-monophase', [3, 4, 5, 6, 7, 8]]], consigne: 'Refaire la prédétermination, puis dérouler chaque montage.' },
      { moment: 'Matin', examen: 'archi', min: 105, avec: [['architecture-assembleur', [7, 8]]], consigne: 'Interfaçage, scrutation et interruptions.' },
      { moment: 'Soir', examen: 'tp', min: 25, avec: [['tp1-courants-forts-monophase', 'fiche']], consigne: 'Relecture.' },
      { moment: 'Soir', examen: 'lignes', min: 35, avec: [['propagation-lignes', [3]]], consigne: 'Paramètres S et réflectométrie.' }
    ] },
    { date: '2027-01-13', seances: [
      { moment: 'Après-midi', examen: 'be-probas', min: 100, avec: [['be-probabilites-matlab', [5, 6, 7, 8]]], consigne: 'Finir le carnet, puis rédiger à la main la feuille A4 autorisée : algorithmes, lois, interprétations.' },
      { moment: 'Après-midi', examen: 'lignes', min: 30, avec: [['propagation-lignes', [4]]], consigne: 'Couplage et diaphonie.' },
      { moment: 'Soir', examen: 'archi', min: 90, annale: '2024-25', avec: [['architecture-assembleur', 'fiche']], consigne: 'En temps réel, puis les exercices d\'entraînement sur les points ratés.' }
    ] },
    { date: '2027-01-14', seances: [
      { moment: 'Tôt le matin', examen: 'be-probas', min: 30, avec: [['be-probabilites-matlab', [4, 5]]], consigne: 'Relire la feuille A4 et la glisser dans le sac.' },
      { moment: 'Midi', examen: 'lignes', min: 75, annale: 'janvier 2025, avec corrigé', avec: [['propagation-lignes', 'fiche']], consigne: 'En temps réel, puis correction.' },
      { moment: 'Soir', examen: 'archi', min: 25, avec: [['architecture-assembleur', 'fiche']], consigne: 'Relecture.' },
      { moment: 'Soir', examen: 'lignes', min: 20, avec: [['propagation-lignes', 'fiche']], consigne: 'Dernière lecture.' }
    ] },
    { date: '2027-01-15', seances: [
      { moment: 'Entre les deux', examen: 'archi', min: 30, avec: [['architecture-assembleur', 'fiche']], consigne: 'Relecture.' }
    ] }
  ]
};
