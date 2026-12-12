(()=>{
'use strict';
const {prefix,pages,words,model}=window.aptLocal;
const local=href=>{
  if(!href || /^(?:#|mailto:|tel:|javascript:)/i.test(href))return href;
  let url;
  try{url=new URL(href,location.href)}catch{return href}
  if(!['https://www.aptredlight.com','https://aptredlight.com',location.origin,'https://aptredlight-wellness.wk20230211.chatgpt.site'].includes(url.origin))return href;
  if(Object.hasOwn(pages,url.pathname))return prefix+url.pathname+url.search+url.hash;
  return href;
};
const trans=x=>Object.hasOwn(words,x)?words[x]:x;
const clean=t=>t.trim().replace(/\s+/g,' ');
function mount(){
 const slot=document.querySelector('#apt-global-header');
 const f=slot?.querySelector('form.apt-search-form');
 if(f){
  const box=document.createElement('div');box.className='apt-results';box.setAttribute('aria-live','polite');f.after(box);
  const input=f.querySelector('input');
  const fold=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase();
  function search(){
   const keys=fold(input.value).trim().split(/\s+/).filter(Boolean);
   box.replaceChildren();if(!keys.length)return;
   let results=Object.entries(pages).filter(([p,t])=>keys.every(k=>fold(t+' '+p).includes(k))).sort((a,b)=>Number(b[0].startsWith('/products/'))-Number(a[0].startsWith('/products/')));
   if(!results.length)results=[['/product-library.html',pages['/product-library.html']],['/guides/',pages['/guides/']]];
   for(const [p,name] of results.slice(0,12)){const a=document.createElement('a');a.href=prefix+p;a.textContent=name;box.append(a)}
  }
  input.addEventListener('input',search);f.addEventListener('submit',e=>{e.preventDefault();search();box.firstElementChild?.focus()});
 }
 if(!prefix)return;
 const adapt=a=>{
  if(a.closest('#aptLangMenu,[hreflang],noscript')||a.hasAttribute('download'))return;
  let ref=a.getAttribute('href');if(!ref)return;
  const path=local(ref);if(path!==ref)a.setAttribute('href',path);
  if((/[?&]product=/.test(path)&&/#(?:rfq-contact|contact)$/.test(path))||a.matches('.apt-cta-btn,.apt-hero-quote,[data-apt-quote]')){
   a.setAttribute('data-apt-open-quote','');if(model)a.dataset.model=model;
  }
 };
 function update(x){
  if(x.nodeType===3){
   const v=clean(x.data);if(!v||!x.parentElement||x.parentElement.closest('script,style,textarea,option,input,[contenteditable],#aptLangMenu,[data-apt-lang-label]'))return;
   const t=trans(v);if(v!==t)x.data=x.data.replace(x.data.trim(),t);return
  }
  if(x.nodeType!==1||x.matches('script,style,textarea,input,[contenteditable],#aptLangMenu'))return;
  if(x.matches('a[href]'))adapt(x);
  for(const n of x.childNodes)update(n)
 }
 document.querySelectorAll('a[href]').forEach(adapt);
 const observer=new MutationObserver(list=>{observer.disconnect();for(const change of list){
   if(change.type==='attributes'){adapt(change.target);continue}
   for(const node of change.addedNodes)update(node)
 }watch()});
 const watch=()=>observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['href']});
 document.querySelectorAll('.library-page,#product-resources,.apt-wave,.apt-studio').forEach(update);watch();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
