(() => {
  'use strict';
  const gallery = document.querySelector('#h12.apt-gallery');
  if (!gallery || gallery.hasAttribute('data-enhanced')) return;
  const frames = gallery.querySelector('.apt-gallery-rows');
  const toggle = gallery.querySelector('.apt-gallery-toggle');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  const modal = gallery.querySelector('.floor-viewer');
  const media = modal.querySelector('img');
  const caption = modal.querySelector('figcaption');
  const count = modal.querySelector('.floor-count');
  const anchors = [...gallery.querySelectorAll('.floor-tile')];
  const byKey = new Map(anchors.map((a,i) => [a.dataset.key,i]));
  let index = 0, opener = null;
  let touchStart = null;

  function select(n) {
    index = (n + anchors.length) % anchors.length;
    const tile = anchors[index];
    const thumb = tile.querySelector('img');
    media.alt = thumb.alt;
    media.width = Number(tile.dataset.width);
    media.height = Number(tile.dataset.height);
    media.src = tile.href;
    modal.querySelector(".floor-original").href=tile.href;
    caption.textContent = tile.dataset.title;
    count.textContent = (index+1)+' / '+anchors.length;
  }

  if (typeof modal.showModal === 'function') {
    for (const a of anchors) a.setAttribute('aria-haspopup','dialog');
    frames.addEventListener('click',event => {
      const a = event.target.closest('.floor-tile');
      if (!a || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      opener = a;
      select(byKey.get(a.dataset.key));
      modal.showModal();
      sync();
      modal.querySelector('.floor-close').focus({preventScroll:true});
    });
    modal.querySelector('.floor-prev').addEventListener('click',()=>select(index-1));
    modal.querySelector('.floor-next').addEventListener('click',()=>select(index+1));
    modal.querySelector('.floor-close').addEventListener('click',()=>modal.close());
    modal.addEventListener('keydown',event=>{
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key==='ArrowRight' || event.key==='ArrowLeft') {
        event.preventDefault(); select(index+(event.key==='ArrowRight' ? 1 : -1));
      }
    });
    modal.addEventListener('click',event=>{
      if (event.target!==modal) return;
      const r=modal.getBoundingClientRect();
      if (event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) modal.close();
    });
    modal.addEventListener('close',()=>{
      media.removeAttribute('src');
      if (opener?.isConnected && !opener.closest('[aria-hidden="true"]')) opener.focus({preventScroll:true});
      else if (!toggle.hidden) toggle.focus({preventScroll:true});
      opener=null;
      sync();
    });
    const imageArea=modal.querySelector('.floor-image-area');
    imageArea.addEventListener('touchstart',event=>{
      const t=event.touches[0];
      touchStart=event.touches.length===1 ? [t.clientX,t.clientY] : null;
    },{passive:true});
    imageArea.addEventListener('touchcancel',()=>{touchStart=null;},{passive:true});
    imageArea.addEventListener('touchend',event=>{
      if (!touchStart || event.touches.length) return;
      const t=event.changedTouches[0], dx=t.clientX-touchStart[0], dy=t.clientY-touchStart[1];
      touchStart=null;
      if (Math.abs(dx)>45 && Math.abs(dx)>1.4*Math.abs(dy)) select(index+(dx<0?1:-1));
    },{passive:true});
  }

  const previous = gallery.querySelector('.apt-gallery-prev');
  const next = gallery.querySelector('.apt-gallery-next');
  const rows = [...frames.querySelectorAll('.apt-gallery-row')].map((view, i) => ({
    view,
    cards: [...view.querySelectorAll('.apt-gallery-card')],
    speed: i === 0 ? 33 : -27,
    first: 0,
    position: 0,
    stride: 0
  }));
  let visible = !('IntersectionObserver' in window);
  let hovered = false;
  let stopped = false;
  let interacting = false;
  let pressed = false;
  let settleTimer;
  let step = null;
  let frame = 0;
  let lastTime = null;

  // Recycle a card by changing its flex order exactly when it passes the edge.
  // Each source photo, link, and keyboard tab stop appears only once in the DOM.
  function advance(row, pixels) {
    if (!row.stride) return;
    const { cards, stride } = row;
    row.position += pixels;
    while (row.position >= stride) {
      const last = (row.first + cards.length - 1) % cards.length;
      cards[row.first].style.order = Number(cards[last].style.order) + 1;
      row.first = (row.first + 1) % cards.length;
      row.position -= stride;
    }
    while (row.position < 0) {
      const last = (row.first + cards.length - 1) % cards.length;
      cards[last].style.order = Number(cards[row.first].style.order) - 1;
      row.first = last;
      row.position += stride;
    }
    row.view.scrollLeft = row.position;
  }

  function mayAnimate() {
    if (!visible || document.hidden || modal.open || next.hidden) return false;
    if (step) return true;
    const focus = document.activeElement;
    return !stopped && !reduce.matches && !hovered && !interacting
      && !(gallery.contains(focus) && focus.matches(':focus-visible'));
  }

  function tick(time) {
    const elapsed = lastTime === null ? 0 : Math.min(time - lastTime, 64);
    lastTime = time;
    if (step) {
      step.elapsed += elapsed;
      const t = Math.min(1, step.elapsed / 340);
      const progress = 1 - (1 - t) ** 3;
      rows.forEach((row, i) => advance(row, step.distance[i] * (progress - step.progress)));
      step.progress = progress;
      if (t === 1) step = null;
    } else {
      rows.forEach(row => advance(row, row.speed * elapsed / 1000));
    }
    frame = mayAnimate() ? requestAnimationFrame(tick) : 0;
  }

  function sync() {
    if (mayAnimate()) {
      if (!frame) {
        rows.forEach(row => { row.position = row.view.scrollLeft; });
        lastTime = null;
        frame = requestAnimationFrame(tick);
      }
    } else if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  function nudge(direction) {
    const remaining = rows.map((row, i) => {
      row.position = row.view.scrollLeft;
      const unfinished = step ? step.distance[i] * (1 - step.progress) : 0;
      return unfinished + direction * row.stride;
    });
    if (reduce.matches) {
      rows.forEach((row, i) => advance(row, remaining[i]));
    } else {
      step = {distance: remaining, progress: 0, elapsed: 0};
      lastTime = null;
    }
    sync();
  }

  function layout() {
    step = null;
    rows.forEach(row => {
      const first = row.cards[0];
      const stride = first.getBoundingClientRect().width + parseFloat(getComputedStyle(first.parentElement).columnGap);
      row.stride = stride > 0 && row.view.scrollWidth - row.view.clientWidth >= Math.ceil(stride) ? stride : 0;
      row.position = row.view.scrollLeft;
    });
    const enabled = rows.some(row => row.stride > 0);
    previous.hidden = next.hidden = !enabled;
    toggle.hidden = !enabled || reduce.matches;
    gallery.toggleAttribute('data-enhanced', enabled);
    sync();
  }

  function settle() {
    clearTimeout(settleTimer);
    if (!pressed) settleTimer = setTimeout(() => { interacting = false; sync(); }, 750);
  }
  function interact() {
    step = null;
    interacting = true;
    sync();
    settle();
  }

  previous.addEventListener('click', () => nudge(-1));
  next.addEventListener('click', () => nudge(1));
  gallery.addEventListener('pointerenter', e => {
    if (e.pointerType === 'mouse') { hovered = true; sync(); }
  });
  gallery.addEventListener('pointerleave', e => {
    if (e.pointerType === 'mouse') { hovered = false; sync(); }
  });
  frames.addEventListener('pointerdown', () => { pressed = true; interact(); });
  const release = () => { if (pressed) { pressed = false; settle(); } };
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  frames.addEventListener('scroll', () => { if (interacting) settle(); }, true);
  frames.addEventListener('wheel', e => { if (e.deltaX || e.shiftKey) interact(); }, { passive: true });
  gallery.addEventListener('focusin', event => {
    sync();
    const tile = event.target.closest('.floor-tile');
    if (tile && tile.matches(':focus-visible')) {
      const row = tile.closest('.apt-gallery-row');
      const rect = tile.getBoundingClientRect();
      const bounds = row.getBoundingClientRect();
      if (rect.left < bounds.left) row.scrollLeft += rect.left - bounds.left;
      else if (rect.right > bounds.right) row.scrollLeft += rect.right - bounds.right;
    }
  });
  gallery.addEventListener('focusout', () => requestAnimationFrame(sync));
  toggle.addEventListener('click', () => {
    stopped = !stopped;
    toggle.toggleAttribute('data-paused', stopped);
    const label = stopped ? 'Play factory photo gallery' : 'Pause factory photo gallery';
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  reduce.addEventListener?.('change', layout);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(gallery);
  }
  if ('ResizeObserver' in window) new ResizeObserver(layout).observe(frames);
  else window.addEventListener('resize', layout);
  layout();
})();
