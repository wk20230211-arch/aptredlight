(() => {
  'use strict';
  function init() {
    const rail = document.getElementById('aptFloatingContact');
    if (!rail || document.getElementById('apt-scroll-toggle')) return;

    const labels = {
      en: {down: 'Go to bottom', up: 'Back to top'},
      de: {down: 'Zum Seitenende', up: 'Zurück zum Seitenanfang'},
      es: {down: 'Ir al final de la página', up: 'Volver al principio'},
      fr: {down: 'Aller en bas de page', up: 'Retour en haut de page'},
      zh: {down: '直达底部', up: '返回顶部'}
    };
    const language = document.documentElement.lang.toLowerCase().split('-')[0];
    const copy = labels[language] || labels.en;
    const button = document.createElement('button');
    button.type = 'button';
    button.id = 'apt-scroll-toggle';
    button.className = 'apt-floating-btn';
    button.lang = labels[language] ? language : 'en';
    button.hidden = true;
    button.innerHTML = '<svg id="apt-scroll-icon" viewBox="0 0 24 24" width="21" height="21" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5m-7 7 7-7 7 7"/></svg>';
    rail.append(button);

    const scroller = document.scrollingElement || document.documentElement;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let direction;
    let frame = 0;

    function sync() {
      const end = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
      const top = scroller.scrollTop;
      const next = top > 300 || (end > 1 && top >= end - 1) ? 'up' : 'down';
      button.hidden = end <= 1;
      rail.classList.toggle('apt-scroll-enabled', !button.hidden);
      if (next !== direction) {
        direction = next;
        button.title = copy[next];
        button.setAttribute('aria-label', copy[next]);
        button.classList.toggle('go-down', next === 'down');
      }
      return end;
    }

    function schedule() {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        sync();
      });
    }

    button.addEventListener('click', () => {
      const end = sync();
      if (button.hidden) return;
      window.scrollTo({
        top: direction === 'down' ? end : 0,
        behavior: reducedMotion.matches ? 'instant' : 'smooth'
      });
    });

    sync();
    window.addEventListener('scroll', schedule, {passive: true});
    window.addEventListener('resize', schedule);
    window.addEventListener('pageshow', schedule);
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(schedule);
      observer.observe(document.documentElement);
      observer.observe(document.body);
    } else {
      window.addEventListener('load', schedule);
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, {once: true});
  } else {
    init();
  }
})();
