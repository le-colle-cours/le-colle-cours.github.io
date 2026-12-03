/* Le Collé — mode clair / sombre.
   Chargé sans defer dans <head> : le thème choisi s'applique avant l'affichage (pas de flash).
   Sans choix enregistré, le site suit le réglage du système. */
(function () {
  'use strict';
  const CLE = 'lc-theme';
  const racine = document.documentElement;
  const systeme = window.matchMedia('(prefers-color-scheme: dark)');
  let choix = null;
  try { choix = localStorage.getItem(CLE); } catch (e) { /* stockage indisponible */ }
  if (choix === 'clair' || choix === 'sombre') racine.dataset.theme = choix === 'sombre' ? 'dark' : 'light';

  const sombre = () => racine.dataset.theme ? racine.dataset.theme === 'dark' : systeme.matches;

  function majBouton() {
    const s = sombre();
    document.querySelectorAll('.theme-btn').forEach(b => {
      b.textContent = s ? '☀' : '☾';
      b.setAttribute('aria-label', s ? 'Passer en mode clair' : 'Passer en mode sombre');
      b.title = b.getAttribute('aria-label');
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = s ? '#15181c' : '#1f3a5f';
  }

  function basculer() {
    const nouveau = sombre() ? 'clair' : 'sombre';
    racine.dataset.theme = nouveau === 'sombre' ? 'dark' : 'light';
    try { localStorage.setItem(CLE, nouveau); } catch (e) { /* tant pis : le choix vaut pour cette page */ }
    majBouton();
  }

  function placer() {
    const cible = document.querySelector('.site-head .wrap') || document.querySelector('.rd-bar');
    if (!cible || cible.querySelector('.theme-btn')) return majBouton();
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'theme-btn';
    b.addEventListener('click', basculer);
    cible.append(b);
    majBouton();
  }

  systeme.addEventListener('change', majBouton);
  /* l'en-tête est construit par les scripts différés : on attend la fin du chargement */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', placer);
  else placer();
})();
