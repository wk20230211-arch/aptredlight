(() => {
  'use strict';
  if (!('IntersectionObserver' in window) || !window.matchMedia) return;

  const targets = [
    'main :is(h1,h2,h3,.wp-block-heading)', '.entry-content > :is(h1,h2,h3,p)', '.apt-fade-item',
    'main :is(.apt-about-copy,.cat-header,.apt-industry-intro,.app-copy,.section-heading,.geo-reading,.detail-copy) > p',
    'main :is(.acq-intro,.acq-lead,.geo-lead,.apbn-excerpt)', 'main .asl-split > div > p',
    'main :is(.acq-index-card,.acq-card,.acq-buyer-grid > article,.apbn-card)'
  ].join(',');
  const excluded = [
    'nav','footer','form','dialog','[role="dialog"]','[role="status"]','[aria-live]',
    '[hidden]','[aria-hidden="true"]','[inert]','details:not([open])',
    '.screen-reader-text','.sr-only','.aptref-sr','#apt-global-header','#aptFloatingContact',
    '.cat-list','.apt-industry-list','.reviews-window','.apt-blog-track','.apt-gallery-rows',
    '.cert-track','.process-track','.app-gallery-track','[aria-roledescription="slide"]'
  ].join(',');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const shown = new WeakSet();
  const pending = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || !pending.has(entry.target)) continue;
      pending.delete(entry.target);
      shown.add(entry.target);
      observer.unobserve(entry.target);
      entry.target.dataset.aptReveal = 'visible';
    }
  }, {rootMargin: '0px 0px -8% 0px', threshold: .08});

  function skipAnimation(el) {
    pending.delete(el);
    shown.add(el);
    observer.unobserve(el);
    el.removeAttribute('data-apt-reveal');
  }

  function showDestination(target) {
    if (!target) return;
    // A fragment can point at a parent section or at a link inside a card.
    for (const el of pending) {
      if (el.contains(target) || target.contains(el)) skipAnimation(el);
    }
  }

  function showFragment() {
    if (!location.hash) return;
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); }
    catch { return; }
    showDestination(document.getElementById(id));
  }

  function setup() {
    observer.disconnect();
    // Clear a pending/active effect before re-evaluating motion preferences.
    for (const el of document.querySelectorAll('[data-apt-reveal]')) el.removeAttribute('data-apt-reveal');
    pending.clear();
    if (reduced.matches) return;

    const height = document.documentElement.clientHeight;
    const edge = document.documentElement.clientWidth * .08; // IO margin percentages use root width.
    const viewport = height - edge;
    if (viewport <= 20) return;
    const pageHeight = document.documentElement.scrollHeight;
    const scrollTop = window.scrollY;
    const cards = [...document.querySelectorAll(targets)].filter(el => !el.closest(excluded));
    const candidates = new Set(cards);
    // Batch geometry reads before applying styles. Never hide anything already in view.
    for (const el of cards) {
      if (shown.has(el)) continue;
      let parent = el.parentElement;
      while (parent && !candidates.has(parent)) parent = parent.parentElement;
      if (parent) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) continue;
      if (rect.top < height || rect.height > viewport ||
          rect.top + scrollTop + 20 + rect.height * .08 >= pageHeight - edge) {
        shown.add(el);
        continue;
      }
      pending.add(el);
    }
    for (const el of pending) {
      observer.observe(el);
      el.dataset.aptReveal = 'pending';
    }
    showFragment();
    showDestination(document.activeElement === document.body ? null : document.activeElement);
  }

  // Revealing focus destinations immediately also covers keyboard and assistive navigation.
  document.addEventListener('focusin', event => showDestination(event.target));
  document.addEventListener('beforematch', event => showDestination(event.target));
  window.addEventListener('hashchange', showFragment);
  window.addEventListener('pageshow', event => { if (event.persisted) setup(); });
  if (reduced.addEventListener) reduced.addEventListener('change', setup);
  else reduced.addListener(setup);
  setup();
})();
