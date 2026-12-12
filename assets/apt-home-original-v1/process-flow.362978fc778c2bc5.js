(() => {
  const section = document.querySelector('#h06.apt-process');
  if (!section) return;
  const diagram = section.querySelector('.process-diagram');
  const steps = [...section.querySelectorAll('.process-step a')];
  const routes = diagram.querySelector('.process-routes');
  const preview = section.querySelector('.process-preview');
  const modal = section.querySelector('.process-modal');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  let hovering = null;
  let expanded = null;
  let leaveTimer;

  // The red S follows the centre of each photo, even as typography and spacing change.
  function drawRoutes() {
    if (!routes.clientWidth) return;
    const origin = diagram.getBoundingClientRect();
    const boxes = steps.map(a => a.querySelector('img').getBoundingClientRect());
    const x = col => (boxes[col].left + boxes[col].right) / 2 - origin.left;
    const y = row => (boxes[row*4].top + boxes[row*4].bottom) / 2 - origin.top;
    const w = origin.width, left = w * .023, right = w * .995;
    const corner = Math.min(65,w * .051);
    const start = Math.max(5,w * .027), end = w * .986;
    let path = 'M '+start+' '+y(0);
    let arrows = '';
    function arrow(cx,cy,dir) {
      const size = Math.max(3,w * .006);
      if (dir === 'down') return 'M '+(cx-size)+' '+(cy-size)+'h '+(2*size)+'l '+(-size)+' '+(2*size)+'z ';
      const d = dir === 'left' ? -1 : 1;
      return 'M '+(cx-d*size)+' '+(cy-size)+'v '+(2*size)+'l '+(d*2*size)+' '+(-size)+'z ';
    }
    for (let row=0;row<3;row++) {
      const cy = y(row);
      for (let col=0;col<3;col++) {
        arrows += arrow((x(col)+x(col+1))/2,cy,row===1?'left':'right');
      }
      if (row === 2) {
        path += ' H '+end;
      } else {
        const next = y(row+1), mid=(cy+next)/2, arcY=(next-cy)/4;
        path += ' H '+(right-corner)+' A '+corner+' '+arcY+' 0 0 1 '+(right-corner)+' '+mid;
        path += ' H '+(left+corner)+' A '+corner+' '+arcY+' 0 0 0 '+(left+corner)+' '+next;
        arrows += arrow(right,cy+arcY,'down') + arrow(left,next-arcY,'down');
      }
    }
    routes.setAttribute('viewBox','0 0 '+w+' '+origin.height);
    routes.querySelector('[data-route]').setAttribute('d',path);
    routes.querySelector('[data-arrows]').setAttribute('d',arrows);
    const dot = routes.querySelector('circle');
    dot.setAttribute('cx',start); dot.setAttribute('cy',y(0));
    const flag = routes.querySelector('[data-flag]');
    flag.setAttribute('transform','translate('+(end-15)+' '+y(2)+')');
  }

  function setPicture(panel,anchor) {
    const from = anchor.querySelector('img');
    const image = panel.querySelector('img');
    image.alt = from.alt;
    image.src = anchor.href;
    panel.querySelector('figcaption').textContent = anchor.dataset.caption;
  }
  function hide() {
    clearTimeout(leaveTimer);
    hovering = null;
    preview.hidden = true;
  }
  function scheduleHide() {
    clearTimeout(leaveTimer);
    leaveTimer = setTimeout(hide,150);
  }
  function position() {
    if (!hovering || preview.hidden) return;
    const anchor = hovering.getBoundingClientRect();
    const box = preview.getBoundingClientRect();
    const vw = document.documentElement.clientWidth, vh = window.innerHeight, g=10;
    const leftRoom = anchor.left - g >= box.width;
    const rightRoom = vw - anchor.right - g >= box.width;
    const topRoom = anchor.top - g >= box.height;
    const bottomRoom = vh - anchor.bottom - g >= box.height;
    let left,top;
    if (rightRoom || leftRoom) {
      left = rightRoom ? anchor.right + g : anchor.left - box.width - g;
      top = anchor.top + (anchor.height - box.height) / 2;
    } else if (topRoom || bottomRoom) {
      left = anchor.left + (anchor.width-box.width)/2;
      top = topRoom ? anchor.top - box.height - g : anchor.bottom + g;
    } else {
      hide(); return;
    }
    preview.style.left = Math.max(g,Math.min(left,vw-box.width-g))+'px';
    preview.style.top = Math.max(g,Math.min(top,vh-box.height-g))+'px';
  }
  function show(anchor) {
    clearTimeout(leaveTimer);
    if (modal.open) return;
    hovering = anchor;
    setPicture(preview,anchor);
    preview.hidden = false;
    position();
  }
  for (const anchor of steps) {
    anchor.addEventListener('pointerenter',e => { if (fine.matches && e.pointerType==='mouse') show(anchor); });
    anchor.addEventListener('pointerleave',scheduleHide);
    anchor.addEventListener('focus',() => { if (anchor.matches(':focus-visible')) show(anchor); });
    anchor.addEventListener('blur',hide);
    if (typeof modal.showModal !== 'function') continue;
    anchor.setAttribute('aria-haspopup','dialog');
    anchor.addEventListener('click',e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      hide(); expanded=anchor;
      setPicture(modal,anchor);
      modal.showModal();
      modal.querySelector('button').focus({preventScroll:true});
    });
  }
  preview.addEventListener('pointerenter',()=>clearTimeout(leaveTimer));
  preview.addEventListener('pointerleave',scheduleHide);
  modal.querySelector('button').addEventListener('click',()=>modal.close());
  modal.addEventListener('click',e => {
    if (e.target!==modal) return;
    const r=modal.getBoundingClientRect();
    if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) modal.close();
  });
  modal.addEventListener('close',()=>{ expanded?.focus({preventScroll:true}); expanded=null; hide(); });
  document.addEventListener('keydown',e=>{if(e.key==='Escape') hide();});
  window.addEventListener('scroll',hide,{passive:true});
  const resize=()=>{drawRoutes();position();};
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(diagram);
  else window.addEventListener('resize',resize);
  drawRoutes();
})();
