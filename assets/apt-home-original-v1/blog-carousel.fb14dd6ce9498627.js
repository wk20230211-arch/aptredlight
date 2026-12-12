(() => {
  const track = document.querySelector('#h10 #apt-blog-posts');
  if (!track) return;

  const section = track.closest('#h10');
  const viewport = track.parentElement;
  const controls = viewport.querySelector('.apt-blog-controls');
  const rotation = section.querySelector('.apt-blog-rotation');
  const cards = Array.from(track.children);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const interval = 7200;
  let inView = !('IntersectionObserver' in window);
  let hovering = false;
  let touching = false;
  let paused = false;
  let timer;
  let requestedLeft = null;

  function advance(direction) {
    const end = track.scrollWidth - track.clientWidth;
    if (end < 2 || cards.length < 2) return;
    const first = cards[0].getBoundingClientRect().left;
    const stops = cards.map(card => Math.min(end, card.getBoundingClientRect().left - first));
    const current = requestedLeft ?? track.scrollLeft;
    const target = direction > 0
      ? stops.find(stop => stop > current + 2) ?? 0
      : stops.reverse().find(stop => stop < current - 2) ?? end;
    requestedLeft = target;
    const wraps = direction > 0 ? target < current : target > current;
    track.scrollTo({left: target, behavior: reduced.matches || wraps ? 'instant' : 'smooth'});
  }

  function schedule() {
    clearTimeout(timer);
    if (!inView || paused || touching || hovering || document.hidden || reduced.matches ||
        controls.hidden || section.contains(document.activeElement)) return;
    timer = setTimeout(() => { advance(1); schedule(); }, interval);
  }

  function refresh() {
    requestedLeft = null;
    controls.hidden = track.scrollWidth - track.clientWidth < 2;
    rotation.hidden = controls.hidden || reduced.matches;
    schedule();
  }

  for (const button of controls.querySelectorAll('[data-step]')) {
    button.addEventListener('click', () => { advance(Number(button.dataset.step)); schedule(); });
  }
  rotation.addEventListener('click', () => {
    paused = !paused;
    const label = paused ? 'Resume article rotation' : 'Pause article rotation';
    rotation.setAttribute('aria-label', label);
    rotation.setAttribute('title', label);
    rotation.toggleAttribute('data-paused', paused);
    schedule();
  });
  track.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    advance(event.key === 'ArrowRight' ? 1 : -1);
    schedule();
  });
  section.addEventListener('focusin', schedule);
  section.addEventListener('focusout', () => setTimeout(schedule, 0));
  section.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
    hovering = true; schedule();
  });
  section.addEventListener('pointerleave', () => { hovering = false; schedule(); });
  track.addEventListener('pointerdown', () => { touching = true; requestedLeft = null; schedule(); }, {passive:true});
  function release() {
    if (!touching) return;
    touching = false; schedule();
  }
  window.addEventListener('pointerup', release, {passive:true});
  window.addEventListener('pointercancel', release, {passive:true});
  window.addEventListener('blur', release);
  track.addEventListener('wheel', () => { requestedLeft = null; schedule(); }, {passive:true});
  track.addEventListener('scrollend', () => { requestedLeft = null; schedule(); }, {passive:true});
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener?.('change', refresh);
  if ('ResizeObserver' in window) new ResizeObserver(refresh).observe(track);
  else window.addEventListener('resize', refresh);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting; schedule();
    }, {threshold:0.15}).observe(viewport);
  }
  viewport.classList.add('is-ready');
  refresh();
})();
