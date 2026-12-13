(()=>{
const id=k=>document.getElementById(k);
function measure(key,extra={}){
 try{
 if(window.aptAnalyticsConsent===false||navigator.globalPrivacyControl||localStorage.getItem('apt-analytics-optout')==='1')return;
 if(typeof window.gtag==='function')window.gtag('event',key,{model:'T300 PRO',content_language:document.documentElement.lang,layout_version:'buyer3',...extra});
 }catch{}
}
let started=false;
function start(){if(!started){started=true;measure('t300_config_start')}}
for(const f of [id('t3request'),id('aptQuick')])if(f)f.addEventListener('input',start);
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;
 if(b.closest('#buyIntent,#quickT')||['useStand','addKit','tierSet'].includes(b.id))start();
 if(b.closest('#buyMedia')&&b.dataset.shot){
 const list=[...id('buyMedia').querySelectorAll('[data-shot]')],i=list.indexOf(b);
 list.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 id('main-product-image').src=b.dataset.src;id('main-product-image').alt='T300 PRO · '+b.getAttribute('aria-label');
 id('mediaLabel').textContent='0'+(i+1)+' / 06　'+b.getAttribute('aria-label');
 measure('t300_image_view',{image_slot:i+1,image_type:b.dataset.shot})
 }
 if(b.id==='pcSave')measure('t300_brief_download');
 if(b.id==='useStand'&&id('setCount').validity.valid)measure('t300_layout_apply');
},true);
document.addEventListener('t300:photo',e=>measure('t300_image_view',e.detail));
let attempts=0;
function attach(){
 const root=id('apt-quote-dialog')?.shadowRoot;
 const modal=root?.querySelector('dialog'),receipt=root?.querySelector('.success');
 if(!modal||!receipt){if(++attempts<60)setTimeout(attach,500);return}
 new MutationObserver(()=>{if(modal.open)measure('t300_quote_open')}).observe(modal,{attributes:true,attributeFilter:['open']});
 new MutationObserver(()=>{if(!receipt.hidden)measure('t300_quote_saved')}).observe(receipt,{attributes:true,attributeFilter:['hidden']})
}
attach();
})();
