/* RoBoT BoB : programme complet (modes 0 à 3)                         */
/* Boucle de scrutation : 1. lectures  2. algorithme  3. affectations  */
#include "system.h"   /* TO_EXTERNAL_BUS_BRIDGE_0_BASE */

/* ---------- Registres (table d'adressage générale) ---------- */
#define REG(off) ((volatile short *)(TO_EXTERNAL_BUS_BRIDGE_0_BASE + (off)))
#define AFF_1        REG(0)    /* CS0, écriture */
#define AFF_2        REG(2)
#define AFF_3        REG(4)
#define LEDS         REG(8)    /* CS1, écriture */
#define LIGNE        REG(16)   /* CS2, lecture : capteurs de ligne */
#define JOYSTICK     REG(18)   /* CS2, lecture */
#define SWITCHS      REG(24)   /* CS3, lecture */
#define MOT_ASTABLE  REG(32)   /* CS4, écriture */
#define MOT_GAUCHE   REG(34)   /* à vérifier sur le robot (voir livre) */
#define MOT_DROIT    REG(36)
#define MOT_CONTROLE REG(38)
#define US_CENTRE    40        /* CS5 : base du capteur ultrason centre */
#define US_GAUCHE    48        /* CS6 */
#define US_DROIT     56        /* CS7 */

/* ---------- Réglages ---------- */
#define STOP        150   /* 1,5 ms = 150 x 10 us : moteur arrêté   */
#define VITESSE      30   /* écart à STOP (max 50)                   */
#define VIRAGE       15
#define SEUIL_SECU   30   /* cm : obstacle trop proche               */
#define CONSIGNE     50   /* cm : distance de suivi en mode 3        */
#define PERTE        90   /* cm : au-delà, l'obstacle est perdu      */
#define AFFICHE_A   100   /* hors 0..99 : affiche EE (voir livre)    */
#define PROCHE(x)   ((x) > 0 && (x) < SEUIL_SECU)

/* ---------- Tests de bits (masque puis décalage) ---------- */
short TEST_BOUTON(short v)     { return  v & 0x0001; }
short TEST_JOY_DROITE(short v) { return (v & 0x0002) >> 1; }
short TEST_JOY_GAUCHE(short v) { return (v & 0x0004) >> 2; }
short TEST_JOY_BAS(short v)    { return (v & 0x0008) >> 3; }
short TEST_JOY_HAUT(short v)   { return (v & 0x0010) >> 4; }
/* Capteur de ligne : 0 sur la ligne noire, donc on inverse */
short TEST_CAPTEUR_GAUCHE(short v) { return (v & 0x0001) == 0; }
short TEST_CAPTEUR_CENTRE(short v) { return (v & 0x0002) == 0; }
short TEST_CAPTEUR_DROIT(short v)  { return (v & 0x0004) == 0; }

/* ---------- Accès aux périphériques ---------- */
void PILOTAGE_AFFICHEUR_1(short v) { *AFF_1 = v; }
void PILOTAGE_AFFICHEUR_2(short v) { *AFF_2 = v; }
void PILOTAGE_AFFICHEUR_3(short v) { *AFF_3 = v; }
void PILOTAGE_LEDs(short v)        { *LEDS = v; }
short LECTURE_SWs(void)            { return *SWITCHS; }
short LECTURE_DISTANCE(short base) { return *REG(base + 6) & 0x03FF; } /* 10 bits */
void MOTEURS(short g, short d)     { *MOT_GAUCHE = STOP + g; *MOT_DROIT = STOP + d; }

void INIT_ULTRASON(short base)
{
    *REG(base)     = 5000;  /* impulsion */
    *REG(base + 2) = 1;     /* période   */
    *REG(base + 4) = 1000;  /* limite (cm) */
}

void INIT_ROBOT(void)
{
    *MOT_ASTABLE = 1000;    /* 1000 x 10 us = 10 ms */
    MOTEURS(0, 0);
    *MOT_CONTROLE = 7;      /* astable + droit + gauche, en dernier */
    INIT_ULTRASON(US_CENTRE);
    INIT_ULTRASON(US_GAUCHE);
    INIT_ULTRASON(US_DROIT);
}

/* Code 0..9 du joystick, priorité au bouton d'arrêt */
short CODE_JOY(short j)
{
    short h = TEST_JOY_HAUT(j), b = TEST_JOY_BAS(j);
    short g = TEST_JOY_GAUCHE(j), d = TEST_JOY_DROITE(j);
    if (TEST_BOUTON(j)) return 9;
    if (h && d) return 2;
    if (b && d) return 4;
    if (b && g) return 6;
    if (h && g) return 8;
    if (h) return 1;
    if (d) return 3;
    if (b) return 5;
    if (g) return 7;
    return 0;
}

/* Code joystick -> écarts à STOP des moteurs gauche et droit */
void CONSIGNE_JOY(short code, short *g, short *d)
{
    switch (code) {
    case 1: *g =  VITESSE; *d =  VITESSE; break;   /* avant          */
    case 2: *g =  VITESSE; *d =  VIRAGE;  break;   /* avant droite   */
    case 3: *g =  VITESSE; *d = -VITESSE; break;   /* pivot droite   */
    case 4: *g = -VITESSE; *d = -VIRAGE;  break;   /* arrière droite */
    case 5: *g = -VITESSE; *d = -VITESSE; break;   /* arrière        */
    case 6: *g = -VIRAGE;  *d = -VITESSE; break;   /* arrière gauche */
    case 7: *g = -VITESSE; *d =  VITESSE; break;   /* pivot gauche   */
    case 8: *g =  VIRAGE;  *d =  VITESSE; break;   /* avant gauche   */
    default: *g = 0; *d = 0;                       /* 0 et 9 : arrêt */
    }
}

int main(void)
{
    short sw, joy, lig, dG, dC, dD;            /* lectures du tour      */
    short run, mode = 0, affDist, code, memo = 0;
    short g = 0, d = 0, gPrec = 0, dPrec = 0;
    short cG, cC, cD, barres = 0, surBarre = 0, perdu, v, leds;
    short a1, a2, a3;

    INIT_ROBOT();
    while (1) {
        /* ===== 1. LECTURES : les seules de la boucle ===== */
        sw  = LECTURE_SWs();
        joy = *JOYSTICK;
        lig = *LIGNE;
        dG  = LECTURE_DISTANCE(US_GAUCHE);
        dC  = LECTURE_DISTANCE(US_CENTRE);
        dD  = LECTURE_DISTANCE(US_DROIT);

        /* ===== 2. ALGORITHME : aucune lecture de capteur ===== */
        run     = (sw >> 9) & 1;
        affDist =  sw & 1;
        if (!run) mode = (sw >> 7) & 3;   /* le mode ne change qu'à l'arrêt */
        code = CODE_JOY(joy);
        cG = TEST_CAPTEUR_GAUCHE(lig);
        cC = TEST_CAPTEUR_CENTRE(lig);
        cD = TEST_CAPTEUR_DROIT(lig);
        g = 0; d = 0; perdu = 0;

        if (run) {
            switch (mode) {
            case 0:                          /* JOY V0 : on suit le joystick */
                CONSIGNE_JOY(code, &g, &d);
                break;
            case 1:                          /* JOY V1 : ordre mémorisé */
                if (code == 9) memo = 0;
                else if (code != 0) memo = code;
                CONSIGNE_JOY(memo, &g, &d);
                if (code != 9) code = memo;  /* on affiche l'ordre en cours */
                break;
            case 2:                          /* suivi de ligne */
                if (cG && cC && cD) {        /* barre perpendiculaire */
                    if (!surBarre) { barres = (barres + 1) % 100; surBarre = 1; }
                    g = VITESSE; d = VITESSE;
                } else {
                    surBarre = 0;
                    if (cC)      { g = VITESSE; d = VITESSE; }
                    else if (cG) { g = 0;       d = VITESSE; }  /* ligne à gauche */
                    else if (cD) { g = VITESSE; d = 0;       }  /* ligne à droite */
                    else         { g = gPrec;   d = dPrec;   }  /* ligne perdue : on garde le virage */
                }
                break;
            case 3:                          /* esclave : suivi à 50 cm */
                if (dC == 0 || dC > PERTE) { perdu = 1; break; }
                v = dC - CONSIGNE;           /* régulation proportionnelle */
                if (v >  VITESSE) v =  VITESSE;
                if (v < -VITESSE) v = -VITESSE;
                g = v; d = v;
                if (dG > 0 && dG < dC - 10) g = v / 2;   /* obstacle vers la gauche */
                if (dD > 0 && dD < dC - 10) d = v / 2;   /* obstacle vers la droite */
                break;
            }
            /* Sécurité (modes 0 à 2) : obstacle à moins de 30 cm -> marche arrière seule */
            if (mode != 3 && (PROCHE(dG) || PROCHE(dC) || PROCHE(dD)) && !(g < 0 && d < 0)) {
                g = 0; d = 0; memo = 0;
            }
        }
        gPrec = g; dPrec = d;

        leds = (run << 9) | (mode << 7) | (cG << 2) | (cC << 1) | cD;
        if (perdu)        { a1 = AFFICHE_A; a2 = AFFICHE_A; a3 = AFFICHE_A; }
        else if (affDist) { a1 = dG; a2 = dC; a3 = dD; }
        else {
            a1 = 0;                                /* non utilisé */
            a2 = (mode == 2) ? barres : 0;
            a3 = (mode <= 1) ? code : 0;
        }

        /* ===== 3. AFFECTATIONS ===== */
        MOTEURS(g, d);
        PILOTAGE_LEDs(leds);       /* une écriture CS1 par tour : temps de cycle */
        PILOTAGE_AFFICHEUR_1(a1);
        PILOTAGE_AFFICHEUR_2(a2);
        PILOTAGE_AFFICHEUR_3(a3);
    }
    return 0;
}
