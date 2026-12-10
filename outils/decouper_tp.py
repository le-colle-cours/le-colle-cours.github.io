#!/usr/bin/env python3
"""Sépare le carnet « TP de circuits (courants faibles) » en trois livres, un par TP.

Les sources LaTeX du carnet n'étant pas disponibles, chaque livre est assemblé à partir des pages du PDF
du carnet : couverture et sommaire neufs (pdflatex), pages des chapitres reprises telles quelles,
numéros de page du pied renumérotés, signets refaits, liens internes recalés.
Les chapitres gardent leur numéro d'origine (renvois du texte inchangés).

Usage : python outils/decouper_tp.py <ancien> <dossier de travail>
  <ancien> contient les fichiers de l'ancien carnet, retirés du dépôt le 10/12/2026 ; les extraire du commit
  qui précède la séparation (git log -- docs/tp-courants-faibles.pdf), par exemple pour <c> = ce commit :
    git show <c>:docs/tp-courants-faibles.pdf > <ancien>/tp-courants-faibles.pdf
    git show <c>:docs/tp-courants-faibles/fiche-revision.pdf > <ancien>/fiche-revision.pdf
    git show <c>:docs/tp-courants-faibles/bilan-rc-bode.pdf > <ancien>/bilan-rc-bode.pdf
    git show <c>:data/livres.js > <ancien>/livres.js
Écrit docs/<livre>.pdf, docs/<livre>/chapitre-NN.pdf, la fiche et l'annexe, puis remplace dans data/livres.js
l'entrée « tp-courants-faibles » (ou les trois entrées tp1/tp2/tp3 si le script a déjà tourné).
"""
import copy, json, re, shutil, subprocess, sys
from pathlib import Path
import pypdf
from pypdf.generic import ArrayObject, NameObject, NumberObject, DictionaryObject

SITE = Path(__file__).resolve().parent.parent
ANCIEN = 'tp-courants-faibles'

LIVRES_TP = [
    dict(id='tp1-simulation-rlc', chapitres=[1, 2, 3, 4, 8],
         titre="TP1 de circuits (courants faibles) : simulation du RLC sous PLECS et PSpice",
         court="TP1 — Simulation du RLC sous PLECS et PSpice",
         ligne1="Matériel de la salle · PLECS · PSpice",
         ligne2="RLC série en filtre et en impédance · sonde compensée · second ordre",
         description="Consignes de la salle de TP et mode d'emploi des appareils (GBF, oscilloscope, multimètre), prise en main de PLECS et PSpice, puis le TP1 : ce qu'il faut préparer, le RLC série en filtre passe-bas (PLECS) et en impédance résonante (PSpice), l'impédance d'entrée d'un oscilloscope et la sonde compensée. Annexe sur les fonctions de transfert du second ordre."),
    dict(id='tp2-instrumentation-rc', chapitres=[1, 3, 5, 6],
         titre="TP2 de circuits (courants faibles) : instrumentation et circuits RC d'ordre 1",
         court="TP2 — Instrumentation et circuits RC d'ordre 1",
         ligne1="Matériel de la salle · PSpice",
         ligne2="Bode et réponse indicielle d'un RC · compte rendu de séance · bilan PSpice",
         description="Consignes de la salle de TP et mode d'emploi des appareils, rappels PSpice, puis le TP2 : ce qu'il faut préparer, la théorie utile, les réglages et les résultats attendus chiffrés (Bode, constante de temps, FFT). Compte rendu de la séance mesure, signaux et filtre RC, avec son bilan PSpice."),
    dict(id='tp3-bobine-reelle', chapitres=[1, 7, 8],
         titre="TP3 de circuits (courants faibles) : caractérisation d'une bobine réelle",
         court="TP3 — Caractérisation d'une bobine réelle",
         ligne1="Matériel de la salle",
         ligne2="Mesure de R_L, L et C_L · filtre passe-haut · second ordre",
         description="Consignes de la salle de TP et mode d'emploi des appareils, puis le TP3 : ce qu'il faut préparer, la mesure de la résistance, de l'inductance et de la capacité parasite d'une bobine réelle, son effet sur un filtre passe-haut et ce qui est évalué. Annexe sur les fonctions de transfert du second ordre."),
]
# renvois vers un autre livre, à préciser dans les prérequis affichés sur le site
PREREQUIS = {
    ('tp3-bobine-reelle', 7): "TP1 (résonance, second ordre) et TP2 (Bode, temps de montée) : chapitre 4 du livre TP1 et chapitre 5 du livre TP2.",
}

PREAMBULE = r"""\documentclass[11pt]{article}
\usepackage[T1]{fontenc}\usepackage[utf8]{inputenc}\usepackage[french]{babel}
\usepackage{mathpazo}\usepackage[scaled=0.92]{helvet}
\usepackage[a4paper,left=25mm,right=25mm,top=25mm,bottom=25mm]{geometry}
\usepackage{xcolor,tikz}
\definecolor{Bleu}{HTML}{1F3A5F}\definecolor{BleuClair}{HTML}{9DB2C9}\definecolor{Ocre}{HTML}{B07A26}
\definecolor{Gris}{HTML}{5E6672}\definecolor{Filet}{HTML}{C5CCD6}\definecolor{Ink}{HTML}{1C2533}
\usepackage[hidelinks,pdfauthor={},pdfcreator={},pdftitle={}]{hyperref}
\pagestyle{empty}\setlength{\parindent}{0pt}
"""


def tex_esc(s):
    s = re.sub(r'\$([^$]*)\$', lambda m: '\x00' + m.group(1) + '\x01', s)
    s = s.replace('&', r'\&').replace('%', r'\%').replace('#', r'\#')
    s = re.sub(r'\b([RCL])_L\b', r'$\1_L$', s)
    return s.replace('\x00', '$').replace('\x01', '$')


def html_txt(s):
    return re.sub(r'<[^>]+>', '', s)


def front_tex(b, chaps, debut_imp):
    """Couverture + sommaire. debut_imp[n] / sections : numéros de page imprimés (1 = 1re page du 1er chapitre)."""
    t = [PREAMBULE, r'\begin{document}']
    t.append(r"""\begin{tikzpicture}[remember picture,overlay]
\fill[Bleu] (current page.north west) rectangle ([yshift=-0.53\paperheight]current page.north east);
\node[anchor=north west,text=BleuClair,font=\sffamily\scriptsize] at ([xshift=27mm,yshift=-28mm]current page.north west)
  {\addfontfeature{}T\,R\,A\,V\,A\,U\,X\quad P\,R\,A\,T\,I\,Q\,U\,E\,S\quad·\quad C\,O\,U\,R\,A\,N\,T\,S\quad F\,A\,I\,B\,L\,E\,S};
\node[anchor=north west,text=white,font=\fontsize{44}{48}\selectfont\scshape] at ([xshift=25.5mm,yshift=-38mm]current page.north west) {Le Collé};
\draw[BleuClair,line width=0.5pt] ([xshift=27mm,yshift=-65mm]current page.north west) -- ++(38mm,0);
\node[anchor=north west,text=white,font=\sffamily\bfseries\large,text width=150mm,align=left] at ([xshift=27mm,yshift=-72mm]current page.north west) {%s};
\node[anchor=north west,text=white,font=\sffamily\small,text width=150mm,align=left] at ([xshift=27mm,yshift=-82mm]current page.north west) {%s\\[2pt]%s};
\node[anchor=north west,text=Bleu,font=\sffamily\bfseries\small] at ([xshift=27mm,yshift=-0.53\paperheight-14mm]current page.north west) {Carnet de travaux pratiques};
\node[anchor=north west,text=Gris,font=\sffamily\small,text width=120mm,align=left] at ([xshift=27mm,yshift=-0.53\paperheight-22mm]current page.north west)
  {Les consignes de la salle de TP, les logiciels utiles et, pour ce TP : ce qu'il faut préparer, la théorie utile, les réglages et les résultats attendus, chiffrés.};
\end{tikzpicture}\null\newpage
""".replace(r'\addfontfeature{}', '') % (tex_esc(b['court']), tex_esc(b['ligne1']), tex_esc(b['ligne2'])))
    t.append(r'{\sffamily\bfseries\fontsize{24}{28}\selectfont\color{Ink} Sommaire\par}\vspace{6mm}{\color{Ocre}\rule{30mm}{0.6pt}}\par\vspace{9mm}')
    for c in chaps:
        t.append(r'{\sffamily\bfseries\small\color{Bleu} Chapitre %d — %s\hfill %d\par}\vspace{2mm}' % (c['n'], tex_esc(html_txt(c['titre'])), debut_imp[c['n']]))
        for i, s in enumerate(c['sections'], 1):
            t.append(r'{\small\hspace*{6mm}\makebox[9mm][l]{\color{Gris}%d.%d}%s\dotfill\,%d\par}\vspace{1mm}' % (c['n'], i, tex_esc(html_txt(s['titre'])), s['imp']))
        t.append(r'\vspace{4mm}')
    t.append(r'\vfill{\sffamily\footnotesize\color{Gris} Les chapitres gardent leur numéro du carnet complet de TP : les renvois du texte restent valables.\par}')
    t.append(r'\end{document}')
    return '\n'.join(t)


def numeros_tex(nums):
    """Une page par numéro : cache l'ancien numéro du pied et écrit le nouveau au même endroit."""
    t = [r'\documentclass{article}\usepackage[T1]{fontenc}\usepackage[a4paper,margin=0pt]{geometry}\usepackage{xcolor,tikz}',
         r'\definecolor{Ink}{HTML}{1C2533}\pagestyle{empty}\begin{document}']
    for n in nums:
        t.append(r'\begin{tikzpicture}[remember picture,overlay]'
                 r'\fill[white] ([xshift=-16pt,yshift=30pt]current page.south) rectangle ([xshift=16pt,yshift=45pt]current page.south);'
                 r'\node[anchor=base,inner sep=0pt,text=Ink,font=\fontfamily{phv}\fontsize{8.8}{10}\selectfont] at ([xshift=0.36pt,yshift=34.4pt]current page.south) {%d};'
                 r'\end{tikzpicture}\null\newpage' % n)
    t.append(r'\end{document}')
    return '\n'.join(t)


def pdflatex(tex, nom, travail):
    (travail / f'{nom}.tex').write_text(tex, encoding='utf-8')
    for _ in range(2):
        r = subprocess.run(['pdflatex', '-interaction=nonstopmode', '-halt-on-error', f'{nom}.tex'], cwd=travail,
                           capture_output=True, text=True, encoding='utf-8', errors='replace')
        if r.returncode:
            sys.exit(f'pdflatex {nom} : échec\n' + r.stdout[-2000:])
    return pypdf.PdfReader(str(travail / f'{nom}.pdf'))


def charger_livres(js):
    s = Path(js).read_text(encoding='utf-8')
    i = s.index('{')
    return s[:i], json.loads(s[i:s.rstrip().rstrip(';').rindex('}') + 1])


def main(ancien_dir, travail):
    ancien_dir = Path(ancien_dir)
    travail = Path(travail); travail.mkdir(parents=True, exist_ok=True)
    src = pypdf.PdfReader(str(ancien_dir / f'{ANCIEN}.pdf'))
    _, data = charger_livres(ancien_dir / 'livres.js')
    ancien = next(l for l in data['livres'] if l['id'] == ANCIEN)
    par_n = {c['n']: c for c in ancien['chapitres']}
    page_sommaire_orig = {2, 3}  # index 0 des pages « Sommaire » du carnet (liens « sommaire » des pieds de page)
    nouveaux = []
    for b in LIVRES_TP:
        chaps = [copy.deepcopy(par_n[n]) for n in b['chapitres']]
        # numéros imprimés provisoires (indépendants de la longueur des pages liminaires)
        imp, debut_imp, k = {}, {}, 1
        for c in chaps:
            debut_imp[c['n']] = k
            for p in range(c['debut'], c['fin'] + 1):
                imp[p] = k; k += 1
        for c in chaps:
            for s in c['sections'] + c['methodes']:
                s['imp'] = imp[s['page']]
        front = pdflatex(front_tex(b, chaps, debut_imp), b['id'] + '-front', travail)
        nf = len(front.pages)
        orig_vers_new = {p: nf + imp[p] for p in imp}  # page d'origine (1-based) -> page physique (1-based)
        nums = pdflatex(numeros_tex(sorted(set(imp.values()))), b['id'] + '-num', travail)

        w = pypdf.PdfWriter()
        for pg in front.pages:
            w.add_page(pg)
        for c in chaps:
            for p in range(c['debut'], c['fin'] + 1):
                pg = w.add_page(src.pages[p - 1])
                pg.merge_page(nums.pages[imp[p] - 1])
        # liens internes : vers une page reprise -> recalés ; vers le sommaire -> nouveau sommaire ; sinon supprimés
        ref_orig = {src.pages[i].indirect_reference.idnum: i for i in range(len(src.pages))}
        for pg in w.pages[nf:]:
            annots = pg.get('/Annots')
            if not annots:
                continue
            garde = ArrayObject()
            for a in annots:
                ao = a.get_object()
                if ao.get('/Subtype') != '/Link':
                    garde.append(a); continue
                if '/A' in ao and '/URI' in ao['/A']:  # lien web vers un fichier de l'ancien carnet -> nouveau dossier
                    ao['/A'][NameObject('/URI')] = pypdf.generic.TextStringObject(
                        str(ao['/A']['/URI']).replace(f'docs/{ANCIEN}/', f"docs/{b['id']}/"))
                    garde.append(a); continue
                dest = ao.get('/Dest')
                if dest is None and '/A' in ao and ao['/A'].get('/S') == '/GoTo':
                    dest = ao['/A'].get('/D')
                cible = None
                if isinstance(dest, (str, bytes)) or hasattr(dest, 'decode') or (dest is not None and not isinstance(dest, list)):
                    try:
                        nd = src.named_destinations.get(str(dest))
                        cible = src.get_destination_page_number(nd) if nd else None
                    except Exception:
                        cible = None
                elif isinstance(dest, list) and dest:
                    cible = ref_orig.get(dest[0].idnum) if hasattr(dest[0], 'idnum') else None
                if cible is None:
                    if '/URI' in str(ao.get('/A', {})):
                        garde.append(a)
                    continue
                if cible in page_sommaire_orig:
                    np_ = 1  # page « Sommaire » (index 1 : après la couverture)
                elif (cible + 1) in orig_vers_new:
                    np_ = orig_vers_new[cible + 1] - 1
                else:
                    continue
                ao.pop('/A', None)
                ao[NameObject('/Dest')] = ArrayObject([w.pages[np_].indirect_reference, NameObject('/XYZ'),
                                                       pypdf.generic.NullObject(), pypdf.generic.NullObject(), NumberObject(0)])
                garde.append(a)
            pg[NameObject('/Annots')] = garde
        # signets
        w.add_outline_item(title='Sommaire', page_number=1)
        for c in chaps:
            parent = w.add_outline_item(title=html_txt(c['titre']), page_number=orig_vers_new[c['debut']] - 1)
            for s in c['sections']:
                w.add_outline_item(title=html_txt(s['titre']), page_number=orig_vers_new[s['page']] - 1, parent=parent)
        w.set_page_label(0, nf - 1, '/r')
        w.set_page_label(nf, len(w.pages) - 1, '/D', start=1)
        w.add_metadata({'/Title': 'Le Collé — ' + b['titre'], '/Author': '', '/Creator': '', '/Producer': ''})
        w.page_mode = '/UseOutlines'
        for pg in w.pages:
            pg.compress_content_streams()
        w.compress_identical_objects(remove_duplicates=True, remove_unreferenced=True)

        d = SITE / 'docs' / b['id']
        d.mkdir(parents=True, exist_ok=True)
        with open(SITE / 'docs' / f"{b['id']}.pdf", 'wb') as f:
            w.write(f)
        livre_pdf = pypdf.PdfReader(str(SITE / 'docs' / f"{b['id']}.pdf"))
        shutil.copy(ancien_dir / 'fiche-revision.pdf', d / 'fiche-revision.pdf')

        # données du site : pages physiques du nouveau livre
        for c in chaps:
            c['debut'], c['fin'] = orig_vers_new[c['debut']], orig_vers_new[c['fin']]
            for s in c['sections'] + c['methodes']:
                s['page'] = orig_vers_new[s['page']]; del s['imp']
            cw = pypdf.PdfWriter()
            for i in range(c['debut'] - 1, c['fin']):
                cw.add_page(livre_pdf.pages[i])
            # liens internes : recalés s'ils visent une page du chapitre, supprimés sinon
            ref_livre = {pg.indirect_reference.idnum: k for k, pg in enumerate(livre_pdf.pages)}
            for pg in cw.pages:
                garde = ArrayObject()
                for a in pg.get('/Annots') or []:
                    dest = a.get_object().get('/Dest')
                    if dest is None:
                        garde.append(a); continue
                    k = ref_livre.get(dest[0].idnum) if hasattr(dest[0], 'idnum') else None
                    if k is not None and c['debut'] - 1 <= k < c['fin']:
                        dest[0] = cw.pages[k - c['debut'] + 1].indirect_reference
                        garde.append(a)
                if '/Annots' in pg:
                    pg[NameObject('/Annots')] = garde
            cw.add_metadata({'/Title': 'Le Collé — ' + html_txt(c['titre']), '/Author': ''})
            cw.compress_identical_objects(remove_duplicates=True, remove_unreferenced=True)
            nom = f"chapitre-{c['n']:02d}.pdf"
            with open(d / nom, 'wb') as f:
                cw.write(f)
            c['pdf'] = f"docs/{b['id']}/{nom}"
            if (b['id'], c['n']) in PREREQUIS:
                c['prerequis'] = PREREQUIS[(b['id'], c['n'])]
            if 'annexes' in c:
                for a in c['annexes']:
                    fich = Path(a['pdf']).name
                    shutil.copy(ancien_dir / fich, d / fich)
                    a['pdf'] = f"docs/{b['id']}/{fich}"
            c['intro'] = c['intro'].replace(f'docs/{ANCIEN}/', f"docs/{b['id']}/")
        nouveaux.append({'id': b['id'], 'matiere': ancien['matiere'], 'titre': b['titre'], 'description': b['description'],
                         'pages': len(livre_pdf.pages), 'pdf': f"docs/{b['id']}.pdf",
                         'fiche': f"docs/{b['id']}/fiche-revision.pdf", 'chapitres': chaps})
        print(f"{b['id']} : {len(livre_pdf.pages)} p. ({nf} liminaires), chapitres {b['chapitres']}")

    # remplace l'ancienne entrée dans data/livres.js (même place dans l'ordre d'affichage)
    cible = SITE / 'data' / 'livres.js'
    tete, cur = charger_livres(cible)
    ids = {ANCIEN} | {b['id'] for b in LIVRES_TP}
    pos = [k for k, l in enumerate(cur['livres']) if l['id'] in ids]
    cur['livres'][pos[0]:pos[-1] + 1] = nouveaux
    cible.write_text(tete + json.dumps(cur, ensure_ascii=False, indent=1) + ';\n', encoding='utf-8', newline='\n')


if __name__ == '__main__':
    main(*sys.argv[1:3])
