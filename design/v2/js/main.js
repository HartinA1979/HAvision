(function () {
  document.documentElement.classList.add('js');
  const knopf = document.querySelector('.menue-knopf'), menue = document.querySelector('.menue');
  function setze(offen) {
    menue.classList.toggle('offen', offen);
    knopf.setAttribute('aria-expanded', String(offen));
    knopf.setAttribute('aria-label', offen ? 'Menü schließen' : 'Menü öffnen');
  }
  knopf.addEventListener('click', () => setze(knopf.getAttribute('aria-expanded') !== 'true'));
  menue.addEventListener('click', e => { if (e.target.closest('a')) setze(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menue.classList.contains('offen')) { setze(false); knopf.focus(); }
  });

  // Branchen: ohne JavaScript stehen alle Beispiele untereinander
  const liste = document.querySelector('[role="tablist"]'), reiter = [...liste.querySelectorAll('[role="tab"]')];
  function waehle(tab, vomNutzer) {
    reiter.forEach(t => {
      const an = t === tab, feld = document.getElementById(t.getAttribute('aria-controls'));
      t.setAttribute('aria-selected', String(an));
      t.tabIndex = an ? 0 : -1;
      feld.hidden = !an;
      feld.classList.toggle('neu', an && vomNutzer);
    });
    if (vomNutzer) tab.focus();
  }
  document.querySelectorAll('.app ul').forEach(u => [...u.children].forEach((li, n) => li.style.setProperty('--n', n)));
  reiter.forEach((t, i) => {
    t.addEventListener('click', () => waehle(t, true));
    t.addEventListener('keydown', e => {
      const ziel = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: reiter.length - 1 }[e.key];
      if (ziel === undefined) return;
      e.preventDefault();
      waehle(reiter[(ziel + reiter.length) % reiter.length], true);
    });
  });
  liste.hidden = false;
  waehle(reiter[0], false);
})();
