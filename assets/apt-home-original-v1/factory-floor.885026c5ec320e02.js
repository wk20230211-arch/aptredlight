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
    frames.addEventListener('mousedown',event=>{ if (event.target.closest('[data-floor-copy]')) event.preventDefault(); });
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
  const animates=typeof Element.prototype.animate==='function';
  let timer;

  const rows = [...frames.querySelectorAll('.apt-gallery-row')].map((view, i) => ({
    view, track: view.firstElementChild, group: view.querySelector('.apt-gallery-group'),
    width: 0, reverse: i === 1, animation: null
  }));
  const fraction = n => ((n % 1) + 1) % 1;

  function pause(row) {
    if (!row.animation) return;
    const phase = row.animation.effect.getComputedTiming().progress ?? 0;
    row.animation.cancel();
    row.animation = null;
    row.view.scrollLeft = row.width * (1 + phase);
  }

  function play(row) {
    if (row.animation || !row.width) return;
    const phase = fraction(row.view.scrollLeft / row.width);
    const duration=32000*row.group.children.length/5;
    row.view.scrollLeft = row.width;
    row.animation = row.track.animate(
      [{ transform: 'translateX(0)' }, { transform: 'translateX(-' + row.width + 'px)' }],
      { duration, iterations: Infinity, direction: row.reverse ? 'reverse' : 'normal', easing: 'linear' }
    );
    row.animation.currentTime = duration * (row.reverse ? 1 - phase : phase);
  }

  function sync() {
    const focused = frames.contains(document.activeElement) && document.activeElement.matches(':focus-visible');
    const run = animates && !modal.open && !stopped && !reduce.matches && visible && !document.hidden && !hovered && !focused && !manual;
    rows.forEach(run ? play : pause);
  }

  function layout() {
    rows.forEach(row => {
      pause(row);
      const phase = row.width ? fraction(row.view.scrollLeft / row.width) : (row.reverse ? .96 : 0);
      row.width = row.group.getBoundingClientRect().width;
      if (!row.width) return;
      // The center group has a full matching group behind it and enough copies ahead
      // to cover the viewport through the seam, even on an ultrawide display.
      const grouped = animates && !reduce.matches;
      const groups = grouped ? 2 + Math.ceil(row.view.clientWidth / row.width) : 1;
      for (const copy of row.track.querySelectorAll('[data-floor-copy]')) copy.remove();
      while (row.track.children.length < groups) {
        const copy = row.group.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        copy.dataset.floorCopy='';
        for (const a of copy.querySelectorAll('a')) a.tabIndex=-1;
        if (row.track.children.length===1) row.track.prepend(copy);
        else row.track.append(copy);
      }
      row.view.scrollLeft = grouped ? row.width * (1 + phase) : 0;
    });
    gallery.toggleAttribute('data-enhanced',animates && !reduce.matches);
    toggle.hidden = !animates || reduce.matches;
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
