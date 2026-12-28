/* Le Collé — planning de révision : quoi réviser, quand, et avec quel livre */
'use strict';
cadre(null);
const P = window.LC_PLANNING;
const examen = id => P.examens.find(e => e.id === id);
const jourLong = iso => new Date(iso + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
const duree = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''}`;
const NIVEAU = ['', 'abordable', 'moyen', 'difficile'];
const d = new Date();
const auj = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(x => String(x).padStart(2, '0')).join('-');

const seancesDe = id => P.jours.flatMap(j => j.seances).filter(s => s.examen === id);
/* pages des livres au programme de l'examen (chaque livre est lu en entier ; les fiches ne comptent pas) */
function pagesDe(id) {
  const lus = new Set(seancesDe(id).flatMap(s => s.avec).filter(([, quoi]) => quoi !== 'fiche').map(([l]) => l));
  return [...lus].reduce((a, l) => a + livre(l).chapitres.reduce((x, c) => x + c.fin - c.debut + 1, 0), 0);
}
/* liens d'une séance : livre entier ou chapitres dans le lecteur, fiche ou examen blanc en PDF */
function liens([id, quoi]) {
  const l = livre(id);
  const pdf = (href, texte) => `<li><a href="${href}" target="_blank" rel="noopener">${texte}</a></li>`;
  let items;
  if (quoi === 'tout') items = `<li><a href="${urlLecteur(l)}">Livre entier (${l.pages} p.)</a></li>`;
  else if (quoi === 'fiche') items = pdf(l.fiche, 'Fiche de révision');
  else if (quoi === 'sujet') items = sujetsDe(id).map(s => pdf(s.sujet, `${esc(s.titre)} : sujet`) + pdf(s.corrige, `${esc(s.titre)} : corrigé`)).join('');
  else items = quoi.map(n => l.chapitres.find(c => c.n === n)).map(c => `<li><a href="${urlLecteur(l, c)}">Ch. ${c.n} — ${c.titre}</a></li>`).join('');
  return `<div class="pl-livre"><a class="pl-titre" href="${urlMatiere(l.matiere)}#${l.id}">${esc(l.titre)}</a><ul>${items}</ul></div>`;
}
const total = P.jours.flatMap(j => j.seances).reduce((a, s) => a + s.min, 0);

$('#contenu').innerHTML = `
  <h1>Planning de révision</h1>
  <p class="intro">Du ${jourLong(P.jours[0].date)} au ${jourLong(P.jours[P.jours.length - 1].date)} : ${P.examens.length} examens, environ ${Math.round(total / 60)} h de travail.
  Chaque livre se lit en entier, en une seule séance ; le reste du temps sert aux annales et aux exercices.</p>
  <h2>Les examens</h2>
  <div class="tab-wrap"><table class="tab pl-tab"><thead><tr><th>Examen</th><th>Date</th><th>À réviser</th><th>Difficulté</th><th>Temps</th></tr></thead><tbody>
  ${P.examens.map(e => `<tr><td><strong>${esc(e.titre)}</strong><br><span class="muted">${esc(e.format)}</span></td><td>${jourLong(e.date)}, ${esc(e.moment)}</td><td>${pagesDe(e.id)} p.</td><td>${NIVEAU[e.difficulte]}</td><td>${duree(seancesDe(e.id).reduce((a, s) => a + s.min, 0))}</td></tr>`).join('')}
  </tbody></table></div>
  <h2>Jour par jour</h2>
  ${P.jours.map(j => `<section class="pl-jour${j.date === auj ? ' pl-auj' : ''}" id="j-${j.date}">
    <h3>${jourLong(j.date)}${j.date === auj ? ' <span class="tag">aujourd\'hui</span>' : ''}</h3>
    ${P.examens.filter(e => e.date === j.date).map(e => `<p class="pl-exam"><strong>Examen</strong> ${esc(e.titre)}, ${esc(e.moment)}</p>`).join('')}
    ${j.seances.map(s => `<div class="pl-seance"><p class="pl-quand">${esc(s.moment)}<span class="tag">${duree(s.min)}</span></p>
      <div><p><strong>${esc(examen(s.examen).titre)}</strong></p><p class="pl-consigne">${esc(s.consigne)}</p>${s.annale ? `<p class="pl-annale"><strong>Annale</strong> ${esc(s.annale)}</p>` : ''}<div class="formules">${s.avec.map(liens).join('')}</div></div></div>`).join('')}
    ${j.note ? `<p class="muted pl-note">${esc(j.note)}</p>` : ''}
  </section>`).join('')}`;
renderMath($('#contenu'));
if (location.hash) { const c = document.getElementById(location.hash.slice(1)); if (c) c.scrollIntoView(); }
