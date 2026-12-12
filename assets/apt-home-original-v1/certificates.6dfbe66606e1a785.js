(() => {
  const section = document.getElementById('h08');
  const list = section?.querySelector('.cert-list');
  if (!list || section.classList.contains('cert-js')) return;
  const items = [...list.children], links = items.map(item => item.querySelector('a'));
  const controls = section.querySelector('.cert-actions'), dots = controls.querySelector('.cert-dots');
  const auto = controls.querySelector('.cert-auto'), motion = matchMedia('(prefers-reduced-motion: reduce)');
  const dialog = section.querySelector('.cert-dialog');
  let index = 0, last = 0, selected = 0, opener, timer = 0, raf = 0, visible = false;
  let hovering = false, focused = false, manualPause = false;
  const offset = i => items[i].offsetLeft - items[0].offsetLeft;
  const pause = () => {clearTimeout(timer); timer = 0;};
  function nextTimer() {
    pause();
    if (last && visible && !document.hidden && !motion.matches && !manualPause && !hovering && !focused && !dialog.open) {
      timer = setTimeout(() => change(index+1), 5400);
    }
  }
  function mark() {
    const maxLeft = list.scrollWidth - list.clientWidth;
    if (maxLeft - list.scrollLeft <= 2) index = last;
    else {
      index = 0;
      for (let i = 1; i <= last; i++) if (Math.abs(offset(i) - list.scrollLeft) < Math.abs(offset(index) - list.scrollLeft)) index = i;
    }
    [...dots.children].forEach((d,i) => d.setAttribute('aria-current', String(index===i)));
  }
  function change(i) {
    const dest = (i + last + 1) % (last + 1);
    list.scrollTo({left:offset(dest),behavior:motion.matches ? 'instant' : 'smooth'});
    nextTimer();
  }
  function layout() {
    const columns = Math.max(1,parseInt(getComputedStyle(section).getPropertyValue('--cert-cols'),10) || 1);
    last = Math.max(0,items.length-columns);
    if (dots.children.length !== last+1) {
      const group = document.createDocumentFragment();
      for(let i=0;i<=last;i++) {
        const b=document.createElement('button'); b.type='button'; b.className='cert-dot';
        b.setAttribute('aria-label','Show documents '+(i+1)+(columns>1?'–'+(i+columns):'')+' of '+items.length);
        b.addEventListener('click',()=>change(i)); group.append(b);
      }
      dots.replaceChildren(group);
    }
    controls.hidden = !last;
    auto.hidden = motion.matches;
    mark(); nextTimer();
  }
  section.classList.add('cert-js');
  list.addEventListener('scroll',() => {cancelAnimationFrame(raf); raf=requestAnimationFrame(mark);}, {passive:true});
  controls.querySelector('.cert-prev').addEventListener('click',()=>change(index-1));
  controls.querySelector('.cert-next').addEventListener('click',()=>change(index+1));
  auto.addEventListener('click',()=>{
    manualPause=!manualPause;
    auto.textContent = manualPause?'Play':'Pause';
    auto.setAttribute('aria-label',manualPause?'Start automatic certificate rotation':'Pause automatic certificate rotation');
    nextTimer();
  });
  section.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovering=true;pause();}});
  section.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hovering=false;nextTimer();}});
  section.addEventListener('focusin',()=>{focused=true;pause();});
  section.addEventListener('focusout',e=>{focused=section.contains(e.relatedTarget);nextTimer();});
  list.addEventListener('keydown',e=>{
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();change(index+(e.key==='ArrowRight'?1:-1));
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;nextTimer();}).observe(section);
  } else visible = true;
  if ('ResizeObserver' in window) new ResizeObserver(layout).observe(list);
  else window.addEventListener('resize',layout);
  document.addEventListener('visibilitychange',nextTimer);
  motion.addEventListener?.('change',layout);
  layout();

  if (typeof dialog.showModal !== 'function') return;
  const preview = dialog.querySelector('.cert-preview img'), title = dialog.querySelector('h3');
  const scope = dialog.querySelector('.cert-modal-scope'), original = dialog.querySelector('.cert-original');
  const position = dialog.querySelector('.cert-position');
  const close = dialog.querySelector('.cert-close');
  function select(i) {
    selected = (i+links.length)%links.length;
    const link = links[selected], img = link.querySelector('img');
    title.textContent = link.querySelector('.cert-label').textContent;
    scope.textContent = link.querySelector('.cert-scope').textContent;
    preview.alt = img.alt; preview.src = link.href;
    original.href = link.href; position.textContent = (selected+1)+' / '+links.length;
  }
  links.forEach((link,i) => link.addEventListener('click',e=>{
    if (e.button!==0 || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    e.preventDefault(); opener=link; select(i); dialog.showModal(); close.focus({preventScroll:true}); pause();
  }));
  dialog.querySelector('.cert-modal-prev').addEventListener('click',()=>select(selected-1));
  dialog.querySelector('.cert-modal-next').addEventListener('click',()=>select(selected+1));
  dialog.addEventListener('keydown',e=>{
    if (!['ArrowRight','ArrowLeft'].includes(e.key)) return;
    e.preventDefault();select(selected+(e.key==='ArrowRight'?1:-1));
  });
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog) dialog.close();});
  dialog.addEventListener('close',()=>{opener?.focus({preventScroll:true});nextTimer();});
})();
