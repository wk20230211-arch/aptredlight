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

  let visible = !('IntersectionObserver' in window);
  let hovered = false;
  let manual = false;
  let pressed = false;
  let stopped = false;
  let timer;

  const rows = [...frames.querySelectorAll('.apt-gallery-row')].map((view, index) => ({
    view,
    cards: [...view.querySelectorAll('.apt-gallery-card')],
    first: 0,
    direction: index === 0 ? 1 : -1,
    position: 0,
    stride: 0
  }));
  let frame = 0;
  let lastTime = null;

  // Rotate the visual order of existing cards. Links retain a stable DOM and tab
  // order, and each thumbnail stays mounted only once as it crosses the seam.
  function advance(row, elapsed) {
    if (!row.stride) return;
    const { cards, stride } = row;
    row.position += row.direction * elapsed * stride / 6400;
    while (row.position >= stride) {
      const first = cards[row.first];
      const last = cards[(row.first + cards.length - 1) % cards.length];
      first.style.order = Number(last.style.order) + 1;
      row.first = (row.first + 1) % cards.length;
      row.position -= stride;
    }
    if (row.position < 0) {
      const lastIndex = (row.first + cards.length - 1) % cards.length;
      cards[lastIndex].style.order = Number(cards[row.first].style.order) - 1;
      row.first = lastIndex;
      row.position += stride;
    }
    row.view.scrollLeft = row.position;
  }

  function tick(time) {
    const elapsed = lastTime === null ? 0 : Math.min(time - lastTime, 64);
    lastTime = time;
    rows.forEach(row => advance(row, elapsed));
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    const focused = frames.contains(document.activeElement) && document.activeElement.matches(':focus-visible');
    const run = !toggle.hidden && !modal.open && !stopped && visible && !document.hidden && !hovered && !focused && !manual;
    if (run && !frame) {
      rows.forEach(row => { row.position = row.view.scrollLeft; });
      lastTime = null;
      frame = requestAnimationFrame(tick);
    } else if (!run && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  function layout() {
    rows.forEach(row => {
      const width = row.cards[0].getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(row.cards[0].parentElement).columnGap) || 0;
      const stride = width + gap;
      // A row that already fits the screen needs no movement. A full spare
      // card is required to recycle it outside the viewport without a gap.
      row.stride = stride > 0 && row.view.scrollWidth - row.view.clientWidth >= Math.ceil(stride) ? stride : 0;
      row.position = row.view.scrollLeft;
    });
    toggle.hidden = reduce.matches || !rows.some(row => row.stride > 0);
    gallery.toggleAttribute('data-enhanced', !toggle.hidden);
    sync();
  }

  function settle() {
    clearTimeout(timer);
    if (!pressed) timer = setTimeout(() => { manual = false; sync(); }, 750);
  }
  function interaction() {
    manual = true;
    sync();
    settle();
  }
  frames.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hovered = true; sync(); } });
  frames.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { hovered = false; sync(); } });
  frames.addEventListener('pointerdown', () => { pressed = true; interaction(); });
  const release = () => { if (pressed) { pressed = false; settle(); } };
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  frames.addEventListener('scroll', () => { if (manual) settle(); }, true);
  frames.addEventListener('wheel', e => { if (e.deltaX || e.shiftKey) interaction(); }, { passive: true });
  frames.addEventListener('focusin',event=>{
    sync();
    const a=event.target.closest('.floor-tile');
    if (a && a.matches(':focus-visible')) {
      const view=a.closest('.apt-gallery-row'), r=a.getBoundingClientRect(), box=view.getBoundingClientRect();
      if (r.left<box.left) view.scrollLeft+=r.left-box.left;
      else if (r.right>box.right) view.scrollLeft+=r.right-box.right;
    }
  });
  frames.addEventListener('focusout', () => requestAnimationFrame(sync));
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
