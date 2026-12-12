(() => {
  const section = document.querySelector('#h04.apt-categories');
  const list = section?.querySelector('.cat-list');
  if (!list || list.hasAttribute('data-ready')) return;
  const previous = section.querySelector('.cat-prev');
  const next = section.querySelector('.cat-next');
  const toggle = section.querySelector('.cat-toggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let inView = !('IntersectionObserver' in window);
  let hovering = false;
  let touching = false;
  let stopped = false;
  let running = false;
  let autoplay;
  let idle;
  let gestureX = 0;
  let gestureY = 0;

  function stride() {
    return list.children[1].offsetLeft - list.children[0].offsetLeft;
  }
  function schedule() {
    clearTimeout(autoplay);
    if (running || touching || stopped || hovering || document.hidden || !inView || reduced.matches ||
        section.contains(document.activeElement)) return;
    autoplay = setTimeout(() => navigate(1), 3500);
  }
  function rotate(count) {
    // Arrows animate the cards. Snap points apply only during a native swipe.
    list.setAttribute('data-shift', '');
    if (count < 0) list.prepend(list.lastElementChild);
    for (let i = 0; i < count; i++) list.append(list.firstElementChild);
    list.scrollLeft = 0;
  }
  function settle() {
    clearTimeout(idle);
    if (touching || running) return;
    if (!list.contains(document.activeElement)) {
      const width = stride();
      if (width) rotate(Math.round(list.scrollLeft / width));
    }
    schedule();
  }
  function navigating() {
    if (running) return;
    clearTimeout(autoplay);
    clearTimeout(idle);
    idle = setTimeout(settle, 150);
  }
  function navigate(direction) {
    clearTimeout(autoplay);
    if (running || touching) return;
    clearTimeout(idle);
    const distance = stride();
    if (!distance) return;
    const offset = Math.round(list.scrollLeft / distance);
    if (offset) rotate(offset);
    const outgoing = direction === 1 ? list.firstElementChild : null;
    rotate(direction);
    if (reduced.matches || !list.firstElementChild.animate) {
      schedule();
      return;
    }
    running = true;
    const count = list.children.length;
    const transitions = [...list.children].map(card => {
      // The first card moves off the left edge while its DOM slot wraps to the tail.
      const from = card === outgoing ? -(count - 1) * distance : direction * distance;
      const to = card === outgoing ? -count * distance : 0;
      return card.animate([{transform: 'translateX(' + from + 'px)'}, {transform: 'translateX(' + to + 'px)'}],
        {duration: 320, easing: 'ease-in-out'}).finished;
    });
    Promise.allSettled(transitions).then(() => {
      running = false;
      schedule();
    });
  }
  let lastSuggestion = '';
  list.addEventListener('click',event=>{
    const quote=event.target.closest('a.cat-quote');
    if (!quote || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const contact=document.getElementById('h11');
    const form=document.getElementById('inquiry');
    const message=form?.elements.namedItem('message');
    if (!contact || !message) return;
    const category=quote.closest('.cat-card').querySelector('h3').textContent.trim();
    form.dataset.inquiryCategory=category;
    if (message.value==='' || message.value===lastSuggestion) {
      lastSuggestion='Please send me an OEM/ODM quote for '+category+'.';
      message.value=lastSuggestion;
      message.dispatchEvent(new Event('input',{bubbles:true}));
    }
    const mobileOpen=contact.querySelector('.aptref-mobile-open');
    if (mobileOpen?.getClientRects().length) requestAnimationFrame(()=>mobileOpen.click());
  });
  previous.addEventListener('click', () => navigate(-1));
  next.addEventListener('click', () => navigate(1));
  toggle.addEventListener('click', () => {
    stopped = !stopped;
    toggle.toggleAttribute('data-paused', stopped);
    const label = stopped ? 'Play product categories' : 'Pause product categories';
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
    schedule();
  });
  list.addEventListener('scroll', navigating, { passive: true });
  list.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const forward = event.key === 'ArrowRight';
    (forward ? next : previous).focus({ preventScroll: true });
    navigate(forward ? 1 : -1);
  });
  list.addEventListener('touchstart', event => {
    touching = true;
    list.removeAttribute('data-shift');
    gestureX = event.touches[0].clientX;
    gestureY = event.touches[0].clientY;
    clearTimeout(autoplay);
  }, { passive: true });
  list.addEventListener('touchend', event => {
    touching = false;
    const dx = event.changedTouches[0].clientX - gestureX;
    const dy = event.changedTouches[0].clientY - gestureY;
    // Native scrolling covers forward swipes. At the left boundary a right swipe
    // explicitly brings the previous original card into view.
    if (dx > 45 && dx > 1.4 * Math.abs(dy) && list.scrollLeft < 2 && !running) navigate(-1);
    else navigating();
  }, { passive: true });
  list.addEventListener('touchcancel', () => { touching = false; navigating(); }, { passive: true });
  section.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hovering = true; schedule(); } });
  section.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { hovering = false; schedule(); } });
  section.addEventListener('focusin', schedule);
  section.addEventListener('focusout', () => requestAnimationFrame(() => {
    if (!section.contains(document.activeElement)) settle();
    else schedule();
  }));
  document.addEventListener('visibilitychange', schedule);
  function preference() { toggle.hidden = reduced.matches; schedule(); }
  reduced.addEventListener('change', preference);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; schedule(); }, {threshold: .15}).observe(list);
  }
  list.setAttribute('data-ready', '');
  list.setAttribute('data-shift', '');
  previous.hidden = next.hidden = false;
  preference();
})();
