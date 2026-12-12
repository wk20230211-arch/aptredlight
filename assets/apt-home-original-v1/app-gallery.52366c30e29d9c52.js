(() => {
  const section = document.querySelector('#h13.app-download');
  const viewer = section?.querySelector('.app-viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  const links = [...section.querySelectorAll('.app-screen')];
  const title = viewer.querySelector('h3'), pane = viewer.querySelector('.app-imageview');
  const image = pane.querySelector('img'), original = viewer.querySelector('.app-original');
  const close = viewer.querySelector('.app-close'), zoom = viewer.querySelector('.app-zoom');
  let opener, selected = 0;
  function setZoom(state) {
    pane.classList.toggle('is-zoomed',state);
    zoom.setAttribute('aria-pressed',String(state));
    zoom.textContent = state ? 'Fit to screen' : 'Actual size';
    pane.scrollLeft=0; pane.scrollTop=0;
  }
  function select(i) {
    selected=(i+links.length)%links.length;
    const link=links[selected];
    title.textContent=link.querySelector('.app-screen-label').textContent;
    image.src=link.href;image.alt=link.querySelector('img').alt;original.href=link.href;
    setZoom(false);
  }
  links.forEach((link,i) => link.addEventListener('click',e => {
    if (e.button!==0 || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    e.preventDefault();opener=link;select(i);viewer.showModal();close.focus({preventScroll:true});
  }));
  zoom.addEventListener('click',()=>setZoom(!pane.classList.contains('is-zoomed')));
  viewer.querySelector('.app-other').addEventListener('click',()=>select(selected+1));
  viewer.addEventListener('keydown',e=>{
    if (pane.classList.contains('is-zoomed') || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();select(selected+(e.key==='ArrowRight'?1:-1));
  });
  viewer.addEventListener('click',e=>{if(e.target===viewer) viewer.close();});
  close.addEventListener('click',()=>viewer.close());
  viewer.addEventListener('close',()=>opener?.focus({preventScroll:true}));
})();
