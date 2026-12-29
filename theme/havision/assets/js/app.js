/* assets/js/app.js */
(function(){
  // ===== Helpers =====
  function onReady(fn){
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn, { once: true });
    } else {
      fn();
    }
  }

  // ===== Navigation (Burger-Menü unter 900px) =====
  function initNav(){
    const header = document.querySelector('.site-header');
    const siteNav = document.querySelector('.site-nav');
    const menuToggle = document.querySelector('.menu-toggle');
    if (!header || !siteNav || !menuToggle) return;

    const mq = window.matchMedia('(max-width: 56.25em)');

    function setOpen(open){
      siteNav.classList.toggle('is-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    }
    function isOpen(){ return siteNav.classList.contains('is-open'); }

    menuToggle.addEventListener('click', function(){
      setOpen(!isOpen());
    });

    // Menü nach Klick auf einen Link schließen (mobil)
    siteNav.addEventListener('click', function(e){
      if (e.target.closest('a') && mq.matches) setOpen(false);
    });

    // Außerhalb tippen oder Escape schließt das Menü
    document.addEventListener('pointerdown', function(e){
      if (isOpen() && !e.target.closest('.site-header')) setOpen(false);
    }, { passive: true });
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && isOpen()) {
        setOpen(false);
        menuToggle.focus();
      }
    });

    // Beim Wechsel auf Desktop-Breite zurücksetzen
    function onBreakpoint(){ if (!mq.matches) setOpen(false); }
    if (mq.addEventListener) mq.addEventListener('change', onBreakpoint);
    else if (mq.addListener) mq.addListener(onBreakpoint);

    // Anchor smooth + Header-Offset (delegiert)
    document.addEventListener('click', function(e){
      const a = e.target.closest('a[href*="#"]');
      if (!a) return;
      const hash = a.hash;
      if (!hash || hash === '#') return;
      // nur Links auf die aktuelle Seite behandeln
      if (a.pathname.replace(/\/$/, '') !== window.location.pathname.replace(/\/$/, '') || a.host !== window.location.host) return;
      let target = null;
      try { target = document.querySelector(hash); } catch (err) { return; }
      if (!target) return;
      e.preventDefault();
      const headerH = header.getBoundingClientRect().height || 70;
      const top = target.id === 'top' ? 0 : target.getBoundingClientRect().top + window.pageYOffset - headerH;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    });
  }

  // ===== Back-to-top =====
  function initBackToTop(){
    const backTop = document.getElementById('back-to-top');
    if (!backTop) return;
    const threshold = 200;
    function toggle(){
      backTop.classList.toggle('show', window.scrollY > threshold);
    }
    toggle();
    window.addEventListener('scroll', toggle, { passive: true });

    // Im Footer ausblenden, damit der Button den Footer-Link nicht verdeckt
    const footer = document.querySelector('.site-footer');
    if (footer && 'IntersectionObserver' in window) {
      new IntersectionObserver(function(entries){
        backTop.classList.toggle('is-covered', entries[0].isIntersecting);
      }).observe(footer);
    }
    backTop.addEventListener('click', function(e){
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== Eigene Apps nach Status filtern =====
  function initFilter(){
    document.querySelectorAll('[data-filter]').forEach(function(group){
      const target = document.getElementById(group.dataset.filter);
      if (!target) return;
      group.hidden = false; // ohne JavaScript bleibt der Filter ausgeblendet
      group.addEventListener('click', function(e){
        const btn = e.target.closest('button');
        if (!btn) return;
        group.querySelectorAll('button').forEach(function(b){ b.setAttribute('aria-pressed', String(b === btn)); });
        const value = btn.dataset.value;
        target.querySelectorAll('[data-status]').forEach(function(card){
          card.hidden = value !== 'all' && card.dataset.status !== value;
        });
      });
    });
  }

  // ===== Reiter (Branchen auf der Startseite) =====
  function initTabs(){
    document.querySelectorAll('[data-tabs]').forEach(function(root){
      const list = root.querySelector('[role="tablist"]');
      const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
      if (!list || !tabs.length) return;

      function select(tab, focus){
        tabs.forEach(function(t){
          const on = t === tab;
          t.setAttribute('aria-selected', String(on));
          t.tabIndex = on ? 0 : -1;
          document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
        });
        if (focus) tab.focus();
      }

      tabs.forEach(function(tab, i){
        const panel = document.getElementById(tab.getAttribute('aria-controls'));
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', tab.id);
        tab.addEventListener('click', function(){ select(tab); });
        tab.addEventListener('keydown', function(e){
          const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
          if (to === undefined) return;
          e.preventDefault();
          select(tabs[(to + tabs.length) % tabs.length], true);
        });
      });
      list.hidden = false; // ohne JavaScript bleiben alle Bereiche sichtbar
      root.classList.add('is-ready');
      select(tabs[0]);
    });
  }

  onReady(function(){
    initTabs();
    initFilter();
    initNav();
    initBackToTop();
  });
})();
