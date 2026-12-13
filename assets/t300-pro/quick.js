(()=>{
const get=id=>document.getElementById('aq'+id),box=document.getElementById('aptQuick');
const [stand,sets,color,mix,tier,out,wa]=['Stand','Sets','Color','Mix','Tier','Out','Wa'].map(get);
const pic=box.querySelector('img'),link=box.nextElementSibling;
const setups=['Panel only','Mobile floor base','Manual vertical stand','Manual horizontal stand','Motorized horizontal stand'];
const counts=[1,1,4,2,4],finishes=['White','Black','Silver'];
function refresh(){
 const i=stand.selectedIndex,n=counts[i],qty=n*sets.value;
 const img='/assets/t300-pro/t300-pro-'+['white-front','floor','vertical','horizontal','motorized'][i]+'.webp';
 if(pic.getAttribute('src')!==img)pic.src=img;
 pic.alt=stand.selectedOptions[0].text;
 const spectrum=mix.selectedIndex?'480 / 630 / 660 / 810 / 830 / 850 / 1060 nm':'630 / 660 / 810 / 850 / 940 / 1060 nm';
 get('Nm').textContent=spectrum;
 out.textContent=sets.validity.valid?sets.value+' × '+n+' = '+qty:'—';
 const text=['T300 PRO · '+document.documentElement.lang,finishes[color.selectedIndex]+' · '+spectrum,setups[i]+' · '+sets.value+' × '+n+' = '+qty+' panels',tier.checked?'Please compare 10, 50, 100, 500 and 1,000 panels.':'','Please confirm the setup, stand cost, MOQ and lead time.'].filter(Boolean).join('\n');
 wa.href='https://wa.me/8618823435519?text='+encodeURIComponent(text);
 link.href='/products/t300.html#quick-'+[i,sets.value,color.selectedIndex,mix.selectedIndex,+tier.checked].join('-');
 return {text,qty}
}
box.addEventListener('input',refresh);
box.addEventListener('change',refresh);
for(const a of [link,wa])a.addEventListener('click',e=>{if(!sets.reportValidity())e.preventDefault()});
function request(){
 if(!sets.reportValidity())return;
 const {text,qty}=refresh(),form=document.getElementById('apt-quote-dialog')?.shadowRoot?.querySelector('form');
 wa.hidden=false;
 if(!form||!window.openAptQuoteModal)return;
 const m=form.elements.namedItem('message');
 const prior=m.value.replace(/\[T300 Quick\][\s\S]*?\[\/T300 Quick\]\s*/g,'').trim();
 const next='[T300 Quick]\n'+text+'\n[/T300 Quick]\n'+prior;
 if(next.length>m.maxLength)return;
 window.openAptQuoteModal();
 for(const [key,value] of [['product','T300 PRO'],['quantity',qty],['message',next]]){
  const el=form.elements.namedItem(key);el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}))
 }
}
get('Quote').onclick=request;
refresh();box.hidden=false;
if(location.hash==='#aptQuick')box.scrollIntoView({block:'start'});
})();
