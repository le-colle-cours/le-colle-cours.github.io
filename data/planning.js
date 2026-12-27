/* Le Collé — planning de révision.
   Fichier maintenu à la main (non régénéré par outils/generer_site.py). Les titres, pages et liens viennent de livres.js.
   examens : difficulte de 1 (abordable) à 3 (difficile), estimation à ajuster.
   seances : examen = id de l'examen préparé ; min = durée conseillée ;
   avec = [livre, chapitres] | [livre, 'fiche'] | [livre, 'sujet']. */
window.LC_PLANNING = {
  examens: [
    { id: 'metrologie', titre: 'Métrologie et circuits', date: '2027-01-04', moment: 'après-midi (1er)', difficulte: 2 },
    { id: 'electromag', titre: 'Électromagnétisme', date: '2027-01-04', moment: 'après-midi (2e)', difficulte: 3 },
    { id: 'be-logique', titre: 'BE Fonctions logiques', date: '2027-01-05', moment: 'après-midi', difficulte: 2 },
    { id: 'logique', titre: 'Fonctions logiques', date: '2027-01-11', moment: 'après-midi (1er)', difficulte: 2 },
    { id: 'probas', titre: 'Probabilités', date: '2027-01-11', moment: 'après-midi (2e)', difficulte: 3 },
    { id: 'tp', titre: 'TP Circuits', date: '2027-01-13', moment: 'matin', difficulte: 2 },
    { id: 'be-probas', titre: 'BE Probabilités', date: '2027-01-14', moment: 'matin', difficulte: 2 },
    { id: 'lignes', titre: 'Propagation des lignes', date: '2027-01-15', moment: 'matin (1er)', difficulte: 3 },
    { id: 'archi', titre: 'Architecture et programmation', date: '2027-01-15', moment: 'matin (2e)', difficulte: 2 }
  ],
  jours: [
    { date: '2026-12-28', seances: [
      { moment: 'Matin', examen: 'electromag', min: 120, avec: [['electromagnetisme', [1, 2, 3]]], consigne: 'Savoir écrire gradient, divergence, rotationnel et les 4 équations de Maxwell.' },
      { moment: 'Après-midi', examen: 'metrologie', min: 75, avec: [['metrologie-circuits-puissance', [1, 2]]], consigne: 'Refaire un calcul d\'incertitude complet.' },
      { moment: 'Soir', examen: 'be-logique', min: 45, avec: [['logique-combinatoire', [1]]], consigne: 'Refaire les tableaux de Karnaugh.' }
    ] },
    { date: '2026-12-29', seances: [
      { moment: 'Matin', examen: 'electromag', min: 120, avec: [['electromagnetisme', [4, 5]]], consigne: 'Gauss, puis Biot et Savart : refaire les exemples sans regarder.' },
      { moment: 'Après-midi', examen: 'metrologie', min: 105, avec: [['metrologie-circuits-puissance', [3, 4]]], consigne: 'Valeurs moyenne et efficace, choix de l\'appareil.' },
      { moment: 'Soir', examen: 'be-logique', min: 45, avec: [['logique-sequentielle', [1]]], consigne: 'Du diagramme d\'états aux équations des bascules.' }
    ] },
    { date: '2026-12-30', seances: [
      { moment: 'Matin', examen: 'electromag', min: 75, avec: [['electromagnetisme', [6, 7]]], consigne: 'Théorème d\'Ampère, puis loi de Faraday.' },
      { moment: 'Après-midi', examen: 'metrologie', min: 75, avec: [['metrologie-circuits-puissance', [5, 6]]], consigne: 'Bilan de Boucherot en monophasé puis en triphasé.' },
      { moment: 'Soir', examen: 'be-logique', min: 65, avec: [['fonctions-logiques', [3, 4]]], consigne: 'Bascule D et compteurs synchrones.' }
    ] },
    { date: '2026-12-31', note: 'Soirée libre.', seances: [
      { moment: 'Matin', examen: 'electromag', min: 90, avec: [['electromagnetisme', [8, 9]]], consigne: 'Calcul d\'une inductance, équation d\'onde, vecteur de Poynting.' },
      { moment: 'Après-midi', examen: 'be-logique', min: 45, avec: [['fonctions-logiques', [7]]], consigne: 'Le chapitre du BE : modules, décompteur, débogage.' },
      { moment: 'Après-midi', examen: 'probas', min: 65, avec: [['probabilites', [1, 2]]], consigne: 'De l\'avance sur la deuxième semaine.' }
    ] },
    { date: '2027-01-01', note: 'Matinée libre, journée légère.', seances: [
      { moment: 'Après-midi', examen: 'electromag', min: 35, avec: [['electromagnetisme', [10]]], consigne: 'Dernier chapitre : le cours est bouclé.' },
      { moment: 'Après-midi', examen: 'archi', min: 55, avec: [['architecture-assembleur', [1, 2]]], consigne: 'Lecture facile, de l\'avance sur le module le plus long de la deuxième semaine.' }
    ] },
    { date: '2027-01-02', seances: [
      { moment: 'Matin', examen: 'electromag', min: 120, avec: [['electromagnetisme', 'fiche'], ['electromagnetisme', [4, 6, 7, 8]]], consigne: 'Entraînement : refaire les méthodes de ces chapitres sans regarder.' },
      { moment: 'Après-midi', examen: 'be-logique', min: 165, avec: [['logique-combinatoire', 'sujet'], ['logique-sequentielle', 'sujet']], consigne: 'Deux examens blancs d\'une heure, en temps réel, puis correction.' },
      { moment: 'Soir', examen: 'archi', min: 40, avec: [['architecture-assembleur', [3]]], consigne: 'Suivre une instruction dans le chemin de données.' }
    ] },
    { date: '2027-01-03', note: 'Veille d\'examens : rien de nouveau, coucher tôt.', seances: [
      { moment: 'Matin', examen: 'metrologie', min: 90, avec: [['metrologie-circuits-puissance', 'fiche'], ['metrologie-circuits-puissance', [2, 4, 5, 6]]], consigne: 'Entraînement : refaire les méthodes.' },
      { moment: 'Après-midi', examen: 'electromag', min: 90, avec: [['electromagnetisme', 'fiche'], ['electromagnetisme', [1, 3]]], consigne: 'Reprendre ce qui a bloqué la veille.' },
      { moment: 'Soir', examen: 'metrologie', min: 20, avec: [['metrologie-circuits-puissance', 'fiche']], consigne: 'Dernière lecture.' }
    ] },
    { date: '2027-01-04', seances: [
      { moment: 'Midi', examen: 'metrologie', min: 15, avec: [['metrologie-circuits-puissance', 'fiche']], consigne: 'Relecture.' },
      { moment: 'Midi', examen: 'electromag', min: 20, avec: [['electromagnetisme', 'fiche']], consigne: 'Relecture.' },
      { moment: 'Soir', examen: 'be-logique', min: 60, avec: [['fonctions-logiques', [7]], ['logique-sequentielle', 'fiche']], consigne: 'Relire le chapitre du BE, puis la fiche.' }
    ] },
    { date: '2027-01-05', note: 'Soirée de repos.', seances: [
      { moment: 'Midi', examen: 'be-logique', min: 20, avec: [['logique-combinatoire', 'fiche'], ['logique-sequentielle', 'fiche']], consigne: 'Relecture.' }
    ] },
    { date: '2027-01-06', seances: [
      { moment: 'Après-midi', examen: 'probas', min: 95, avec: [['probabilites', [3, 4]]], consigne: 'Covariance, vecteurs gaussiens, théorème central limite.' },
      { moment: 'Après-midi', examen: 'lignes', min: 50, avec: [['propagation-lignes', [1]]], consigne: 'Modèle RLCG, impédance caractéristique, vitesses.' },
      { moment: 'Soir', examen: 'archi', min: 55, avec: [['architecture-assembleur', [4, 5]]], consigne: 'Traduire SI, POUR et TANT QUE en assembleur.' }
    ] },
    { date: '2027-01-07', note: 'Journée chargée : une seule séance.', seances: [
      { moment: 'Soir', examen: 'lignes', min: 45, avec: [['propagation-lignes', [2]]], consigne: 'Coefficient de réflexion et impédance ramenée.' }
    ] },
    { date: '2027-01-08', seances: [
      { moment: 'Fin d\'après-midi', examen: 'logique', min: 45, avec: [['fonctions-logiques', [1]]], consigne: 'Synthèse d\'une fonction en CMOS.' },
      { moment: 'Soir', examen: 'logique', min: 45, avec: [['fonctions-logiques', [2]]], consigne: 'Multiplexeurs, décodeurs, additionneurs.' }
    ] },
    { date: '2027-01-09', seances: [
      { moment: 'Matin', examen: 'logique', min: 90, avec: [['fonctions-logiques', [5, 6]], ['logique-combinatoire', [2]]], consigne: 'Mémoires, composants programmables, codage.' },
      { moment: 'Après-midi', examen: 'probas', min: 120, avec: [['probabilites', 'fiche'], ['probabilites', [2, 3, 4]]], consigne: 'Entraînement : refaire les méthodes et les exemples.' },
      { moment: 'Soir', examen: 'archi', min: 40, avec: [['architecture-assembleur', [6]]], consigne: 'Refaire un décodage d\'adresse.' }
    ] },
    { date: '2027-01-10', note: 'Veille d\'examens : rien de nouveau, coucher tôt.', seances: [
      { moment: 'Matin', examen: 'logique', min: 120, avec: [['fonctions-logiques', 'fiche'], ['fonctions-logiques', [1, 2, 3, 4]]], consigne: 'Entraînement : refaire les méthodes, puis les questions ratées des deux examens blancs.' },
      { moment: 'Après-midi', examen: 'probas', min: 90, avec: [['probabilites', 'fiche'], ['probabilites', [3]]], consigne: 'Deuxième passage sur le chapitre le plus dense.' }
    ] },
    { date: '2027-01-11', seances: [
      { moment: 'Midi', examen: 'logique', min: 15, avec: [['fonctions-logiques', 'fiche']], consigne: 'Relecture.' },
      { moment: 'Midi', examen: 'probas', min: 15, avec: [['probabilites', 'fiche']], consigne: 'Relecture.' },
      { moment: 'Soir', examen: 'tp', min: 30, avec: [['tp1-courants-forts-monophase', [1, 2]]], consigne: 'Séance courte : sécurité, câblage, appareils.' }
    ] },
    { date: '2027-01-12', seances: [
      { moment: 'Matin', examen: 'tp', min: 75, avec: [['tp1-courants-forts-monophase', [3, 4, 5, 6, 7, 8]]], consigne: 'Refaire la prédétermination, puis dérouler chaque montage.' },
      { moment: 'Matin', examen: 'archi', min: 105, avec: [['architecture-assembleur', [7, 8]]], consigne: 'Interfaçage, scrutation et interruptions.' },
      { moment: 'Soir', examen: 'tp', min: 45, avec: [['tp1-courants-forts-monophase', 'fiche'], ['tp1-simulation-rlc', 'fiche'], ['tp2-instrumentation-rc', 'fiche'], ['tp3-bobine-reelle', 'fiche']], consigne: 'Fiche des courants forts d\'abord, courants faibles ensuite.' }
    ] },
    { date: '2027-01-13', seances: [
      { moment: 'Après-midi', examen: 'be-probas', min: 105, avec: [['be-probabilites-matlab', [1, 2, 3, 4, 5, 6, 7, 8]]], consigne: 'Réécrire chaque programme soi-même.' },
      { moment: 'Après-midi', examen: 'lignes', min: 65, avec: [['propagation-lignes', [3, 4]]], consigne: 'Paramètres S, réflectométrie, diaphonie.' },
      { moment: 'Soir', examen: 'archi', min: 60, avec: [['architecture-assembleur', 'fiche'], ['architecture-assembleur', [3, 4, 6]]], consigne: 'Entraînement : refaire les méthodes.' }
    ] },
    { date: '2027-01-14', seances: [
      { moment: 'Tôt le matin', examen: 'be-probas', min: 30, avec: [['be-probabilites-matlab', [4, 5]]], consigne: 'Relecture des simulations de lois.' },
      { moment: 'Midi', examen: 'lignes', min: 75, avec: [['propagation-lignes', 'fiche'], ['propagation-lignes', [2, 3]]], consigne: 'Entraînement : refaire les calculs de réflexion.' },
      { moment: 'Soir', examen: 'archi', min: 25, avec: [['architecture-assembleur', 'fiche']], consigne: 'Relecture.' },
      { moment: 'Soir', examen: 'lignes', min: 20, avec: [['propagation-lignes', 'fiche']], consigne: 'Dernière lecture.' }
    ] },
    { date: '2027-01-15', seances: [
      { moment: 'Entre les deux', examen: 'archi', min: 30, avec: [['architecture-assembleur', 'fiche']], consigne: 'Relecture.' }
    ] }
  ]
};
