(() => {
 const root = document.getElementById('t3');
 const byId = id => document.getElementById(id);
 const photos = [...root.querySelectorAll('.thumbs button')];
 const main = byId('panelPhoto');
 const options = byId('t3request');
 const field = key => options.elements.namedItem(key);
 let current=0,setting='';
 function show(index) {
   current=(index+photos.length)%photos.length;
   index=current;
   byId('positionT').textContent=(index+1)+' / '+photos.length;
   const image = photos[index].querySelector('img');
   main.src = image.src;
   byId('zoomT').href=image.src;
   main.alt = image.alt;
   main.width = image.naturalWidth||Number(image.getAttribute("width"));
   main.height = image.naturalHeight||Number(image.getAttribute('height'));
   const strip=photos[index].parentElement;
   strip.scrollLeft=photos[index].offsetLeft-photos[0].offsetLeft-(strip.clientWidth-photos[index].offsetWidth)/2;
   document.dispatchEvent(new CustomEvent('t300:photo',{detail:{image_slot:index+1,image_type:photos[index].dataset.shot}}));
   byId('photoNote').textContent = photos[index].title;
   photos.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
 }
 photos.forEach((button,i) => button.addEventListener('click',()=>show(i)));
 field('finish').addEventListener('change',()=>show(field('finish').value==='Black'?7:0));

 byId('previousT').onclick=()=>show(current-1);
 byId('nextT').onclick=()=>show(current+1);
 let start;
 main.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
 main.ontouchend=e=>{if(!start)return;const p=e.changedTouches[0],dx=p.clientX-start.clientX;if(Math.abs(dx)>Math.max(45,Math.abs(p.clientY-start.clientY)*1.4))show(current-Math.sign(dx));start=null};
 const scenes=[...root.querySelectorAll('[data-setting]')];
 scenes.forEach((btn,i)=>btn.onclick=()=>{
   setting=setting===btn.dataset.setting?'':btn.dataset.setting;
   scenes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.setting===setting)));
   if(setting)show(i+7);go(1,false);
   update();byId('t3request').scrollIntoView({block:'start'});
 });
 let logoUrl;
 field('artwork').addEventListener('change',()=>{
   const file = field('artwork').files[0];
   const preview = byId('brandPreview');
   if(logoUrl) URL.revokeObjectURL(logoUrl);
   logoUrl = null;
   preview.replaceChildren();
   if(file && ['image/png','image/jpeg'].includes(file.type) && file.size <= 3145728){
     const logo = new Image();
     logo.alt = 'Your logo on a sample start screen';
     logoUrl = URL.createObjectURL(file);
     logo.src = logoUrl;
     logo.onerror = () => {preview.textContent='Choose a valid image';};
     preview.append(logo);
   }else if(file){
     field('artwork').value='';
     preview.textContent='PNG or JPG, up to 3 MB';
   }else update();
 });
 const intentButtons=[...byId('buyIntent').children];
 const intentNotes=['Get sample and production prices together. Stands are quoted separately.','Request a sample price, shipping cost and available test records.','Compare unit prices by volume. Add quantities in Kit & QC.','Share your LED mix, housing and branding needs for engineering review.'];
 const intentLabels=['Request sample & bulk pricing →','Request a sample quote →','Request volume pricing →','Request an OEM quote →'];
 intentButtons.forEach((b,i)=>b.onclick=()=>{field('project').selectedIndex=i;update()});
 function update(){
   const mode=field('project').selectedIndex;
   intentButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(mode===i)));
   byId('intentHelp').textContent=intentNotes[mode];
   options.querySelector('button.cta').textContent=intentLabels[mode];
   const custom = field('spectrum').value==='Custom mix';
   byId('mix').hidden = !custom;
   if(!logoUrl) byId('brandPreview').textContent=field('brand').value.trim()||'YOUR BRAND';
   const seven = field('spectrum').value.startsWith('7');
   byId('seven').hidden = !seven;
   const waves=custom?[]:seven?[480,630,660,810,830,850,1060]:[630,660,810,850,940,1060];
   byId('mixTitle').textContent=custom?'Custom request':seven?'For review':'Reference mix';
   byId('wlList').replaceChildren(...waves.map(n=>{const el=document.createElement('span');el.textContent=n;el.className='wl'+n;return el;}));
   if(custom)byId('wlList').textContent=field('custom').value.trim()||'Enter your preferred mix below.';
   byId('dockSelection').textContent=field('finish').value+' · '+(custom?'Custom mix':waves.length+' wavelengths');
   byId('finishHint').hidden=field('finish').selectedIndex<2;
   for(const b of byId('quickT').children)b.setAttribute('aria-pressed',String(field('units').value===b.textContent));
   const picks = name => [...options.querySelectorAll('input[name="'+name+'"]:checked')].map(el=>el.value);
   const kit=picks('kit'), extra=picks('extra');
   byId('manualInfo').textContent='Manual · '+(field('manual').value||'To confirm');
   byId('standInfo').textContent=byId('appliedSet').textContent=field('stand').selectedIndex?layoutSummary():'';
   byId('kitcount').textContent=kit.length ? kit.length+' selected · '+kit.join(', ') : 'Optional · No accessories selected';
   const spectrum = seven ? 'Request 480 / 630 / 660 / 810 / 830 / 850 / 1060 nm' : custom ? field('custom').value.trim()||'Custom mix to discuss' : '630 / 660 / 810 / 850 / 940 / 1060 nm';
   const specs=[...options.querySelectorAll('[data-spec]')].filter(f=>f.value.trim()).map(f=>f.dataset.spec+': '+f.value.trim());
   if(picks('hardware').length)specs.push('Mounting: '+picks('hardware').join(', '));
   if(picks('qc').length)specs.push('QC: '+picks('qc').join(', '));
   byId('pcRows').replaceChildren(...[['T300 PRO',field('finish').value+' · '+field('spectrum').value],['Project',field('project').value],['Order', (field('units').value||'TBC')+' units · '+(field('market').value||'Market open')],['Stand',layoutSummary()],['Control example',field('screenDemo').value||'None'],['Manual',field('manual').value||'To confirm'],['Packaging',field('pack').value],['Brand',field('brand').value||'To confirm'],['Kit',kit.concat(picks('hardware')).join(', ')||'No extras'],['Test records',picks('qc').join(', ')||'To confirm'],['Price tiers',field('tiers').value||'Request a quote']].map(row=>{const tr=document.createElement('tr');for(const v of row)tr.insertCell().textContent=v;return tr}));
   const brief = ['T300 PRO | '+field('project').value,field('finish').value+' housing | '+spectrum,
    ...specs,...(setting?['Setting: '+setting]:[]),'Brand: '+(field('brand').value.trim()||'To confirm'),field('pack').value,
    ...(kit.length?['Requested kit: '+kit.join(', ')]:[]),
    ...(field('stand').selectedIndex?['Stand: '+layoutSummary()]:[]),
    ...(extra.length?['Options: '+extra.join(', ')]:[]),
    ...(field('more').value.trim()?[field('more').value.trim()]:[]),
    'Quantity: '+(field('units').value||'To confirm'), 'Destination: '+(field('market').value.trim()||'To confirm'),
    'Please quote MOQ, lead time, pricing and available QC records at '+field('distance').value+'.'].join('\n');
   byId('t3brief').textContent=brief;
   byId('t3wa').href='https://wa.me/8618823435519?text='+encodeURIComponent(brief);
   return brief;
 }
 options.addEventListener('input',update);
 options.addEventListener('change',update);
 byId('askQc').onclick=()=>{go(2,false);options.querySelector('[name=qc][value=Irradiance]').checked=true;options.querySelector('[name=qc]').closest('details').open=true;field('distance').value='3, 6, 9 and 12 inches';update();field('distance').focus({preventScroll:true});};
 options.addEventListener('submit',event=>{
   window.pcFields=[...new FormData(options)].filter(([k,v])=>typeof v==='string'&&v).concat([['setting',setting]]);
   event.preventDefault();
   const brief=update();
   const quote=document.getElementById('apt-quote-dialog')?.shadowRoot?.querySelector('form');
   if(!quote||!window.openAptQuoteModal){
     byId('backup').hidden=false;
     byId('t3wa').focus();
     return;
   }
   window.openAptQuoteModal();
   const message=quote.elements.namedItem('message');
   const prior=message.value.replace(/\[T300 PRO\][\s\S]*?\[\/T300 PRO\]\s*/g,'').trim();
   const combined='[T300 PRO]\n'+brief+'\n[/T300 PRO]\n'+prior;
   if(combined.length>message.maxLength){byId('backup').hidden=false;return;}
   message.value=combined;
   quote.elements.namedItem('product').value='T300 PRO';
   quote.elements.namedItem('quantity').value=field('units').value;
   message.dispatchEvent(new Event('input',{bubbles:true}));
 });
window.addEventListener("click",ev=>{if(ev.button===0&&!ev.ctrlKey&&!ev.metaKey&&!ev.shiftKey&&!ev.altKey&&ev.target.closest?.("a.apt-cta-btn[data-apt-quote]")&&window.openAptQuoteModal){ev.preventDefault();ev.stopPropagation();options.requestSubmit()}},true);
const steps=[...byId('buySteps').children],parts=steps.map(b=>byId(b.getAttribute('aria-controls')));
let step=0;
function go(i,move=true){
 step=i;
 parts.forEach((part,n)=>{
   part.hidden=n!==i;
   if(n===i)steps[n].setAttribute('aria-current','step');else steps[n].removeAttribute('aria-current');
 });
 byId('backT').hidden=i===0;
 byId('forwardT').hidden=i===3;
 byId('forwardT').textContent=['Brand & order →','Accessories & testing →','Review configuration →',''][i];
 if(move){steps[i].focus({preventScroll:true});options.scrollIntoView({block:'start'})}
}
steps.forEach((b,i)=>b.onclick=()=>go(i));
byId('backT').onclick=()=>go(step-1);
byId('forwardT').onclick=()=>{if(step===1&&!field('units').reportValidity())return;go(step+1)};
options.addEventListener('invalid',ev=>{const n=parts.findIndex(el=>el.contains(ev.target));if(n!==-1&&n!==step)go(n)},true);
for(const b of byId('quickT').children)b.onclick=()=>{field('units').value=b.textContent;update()};
byId('buySteps').hidden=byId('stepFoot').hidden=false;
go(0,false);
function kitOpen(){go(2,false);byId('accessories').closest('details').open=true}
root.querySelectorAll('a[href="#accessories"]').forEach(a=>a.onclick=kitOpen);
if(location.hash==='#accessories')kitOpen();
byId('specT').querySelector('a[href="#t3request"]').onclick=()=>go(0,false);
byId('unitsT').onclick=function(){
 const inches=this.textContent==='in';
 byId('sizeT').textContent=inches?'35.9 × 11.8 × 2.8 in':'912 × 300 × 70 mm';
 this.textContent=inches?'mm':'in';
 this.setAttribute('aria-label','Show dimensions in '+(inches?'millimetres':'inches'));
};
const viewer=byId('viewerT'),[close,prev,next]=viewer.querySelectorAll('button');
let slides=[],slide=0;
function view(i){
 slide=(i+slides.length)%slides.length;
 const [src,description]=slides[slide];
 byId('viewerPic').src=src;byId('viewerPic').alt=description;
 byId('viewerLabel').textContent=(slide+1)+' / '+slides.length+' · '+description;
 viewer.querySelector('a').href=src;
}
function openSet(ev,items,i){
 if(!viewer.showModal||ev.ctrlKey||ev.metaKey||ev.shiftKey)return;
 ev.preventDefault();slides=items;view(i);viewer.showModal()
}
byId('zoomT').onclick=ev=>openSet(ev,photos.map(b=>[b.querySelector('img').src,b.title]),current);
for(const css of ['.proof a','.t3cards a']){
 const links=[...root.querySelectorAll(css)];
 links.forEach((a,i)=>a.onclick=ev=>openSet(ev,links.map(link=>[link.href,link.querySelector('img').alt]),i))
}
prev.onclick=()=>view(slide-1);next.onclick=()=>view(slide+1);close.onclick=()=>viewer.close();
viewer.onkeydown=ev=>{if(ev.key==='ArrowLeft')prev.click();if(ev.key==='ArrowRight')next.click()};
viewer.onclick=ev=>{if(ev.target===viewer)viewer.close()};


byId('tierSet').onclick=()=>{field('tiers').value='10, 50, 100, 500, 1000';update();field('tiers').focus()};
function layoutSummary(){
 const n=Number(field('perStand').value),q=Number(field('units').value);
 return field('stand').value+(n?' · '+n+' per stand · '+(q>0&&q%n===0?q/n+' stands':'confirm stand quantity'):'')
}
const cards=[...byId('standCards').children],count=byId('setCount');
let chosen=0;
function renderSet(i){
 chosen=i;
 const b=cards[i],img=b.querySelector('img'),n=+b.dataset.count;
 cards.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 byId('roomScene').src=img.src;byId('roomScene').alt=img.alt;
 byId('roomNote').textContent=b.querySelector('em').textContent;
 byId('setSum').textContent=count.value&&count.validity.valid?count.value+' × '+n+' = '+count.value*n+' panel'+(count.value*n===1?'':'s')+' total':'Enter 1 to 9,999 whole setups.';
}
cards.forEach((b,i)=>b.onclick=()=>renderSet(i));
count.required=true;count.oninput=()=>renderSet(chosen);
renderSet(0);
byId('useStand').onclick=()=>{
 if(!count.reportValidity())return;
 field('stand').selectedIndex=chosen+1;
 field('perStand').value=cards[chosen].dataset.count;
 field('units').value=count.value*field('perStand').value;
 update();go(1)
};
field('stand').oninput=()=>{field('perStand').value=''};
byId('addKit').onclick=()=>{
 [...options.querySelectorAll('[name=kit]')].slice(0,5).forEach(b=>b.checked=true);
 if(!field('manual').value)field('manual').value='Neutral';
 update()
};
const [minutes,red,nir,pulse,play,send]=['timerT','redT','nirT','pulseT','playT','sendDemo'].map(byId);
let left=1200,tick=null,endTime;
function refreshScreen(){
 byId('clockT').textContent=[Math.floor(left/60),left%60].map(n=>String(n).padStart(2,'0')).join(':');
 const text='Red '+red.value+'% · NIR '+nir.value+'% · Pulse '+pulse.value;
 byId('levelsT').textContent=text;
 play.textContent=tick?'Pause':left?'Start':'Restart';
 if(send.checked)field('screenDemo').value=minutes.value+' min · '+text
}
function pauseT(){clearInterval(tick);tick=null;refreshScreen()}
play.onclick=()=>{
 if(tick)return pauseT();
 if(!left)left=minutes.value*60;
 endTime=Date.now()+left*1000;
 tick=setInterval(()=>{left=Math.max(0,Math.ceil((endTime-Date.now())/1000));if(!left)pauseT();else refreshScreen()},500);refreshScreen()
};
for(const el of [minutes,red,nir,pulse,send])el.oninput=()=>{
 if(el===minutes){left=minutes.value*60;pauseT()}
 if(!send.checked)field('screenDemo').value='';
 refreshScreen();update()
};
function save(text,name){
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000)
}
byId('pcSave').onclick=()=>save('APTREDLIGHT · Configuration request\n'+update()+'\nSubject to engineering review.','T300-PRO-configuration.txt');
try{
 const fields=JSON.parse(sessionStorage.getItem('t300-copy')||'[]');sessionStorage.removeItem('t300-copy');
 for(const [key,value] of fields){
  if(key==='setting'){setting=value;continue}
  for(const el of Array.from(options.elements).filter(el=>el.name===key&&el.type!=='file')){
   if(el.type==='checkbox'){if(el.value===value)el.checked=true}else el.value=value;
  }
 }
 if(fields.length){field('finish').dispatchEvent(new Event('change'));go(3,false)}
}catch{}
const prevDemo=field('screenDemo').value.match(/^(\d+) min · Red (\d+)% · NIR (\d+)% · Pulse (.+)$/);
if(prevDemo){[minutes,red,nir,pulse].forEach((v,i)=>v.value=prevDemo[i+1]);left=minutes.value*60;send.checked=true}
refreshScreen();


const angle=byId('angleT'),orbit=byId('orbitT'),spin=byId('autoT'),ink=byId('inkT'),art=field('artwork'),brand=field('brand');
let rotation=null,drag=null;
function turn(deg){
 angle.value=deg;byId('degreesT').textContent=angle.value+'°';
 byId('rotorT').style.transform='rotateY(-'+angle.value+'deg)';
 for(const b of byId('anglesT').querySelectorAll('[data-angle]'))b.setAttribute('aria-pressed',String(Number(b.dataset.angle)===Number(angle.value)%360))
}
function halt(){clearInterval(rotation);rotation=null;spin.textContent='Spin'}
angle.oninput=()=>{halt();turn(angle.value)};
for(const b of byId('anglesT').querySelectorAll('[data-angle]'))b.onclick=()=>{halt();turn(b.dataset.angle)};
spin.onclick=()=>{if(rotation)return halt();spin.textContent='Stop';rotation=setInterval(()=>turn((+angle.value+1)%360),40)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)halt()});
orbit.onpointerdown=e=>{halt();orbit.setPointerCapture(e.pointerId);drag=[e.clientX,+angle.value]};
orbit.onpointermove=e=>{if(drag)turn(((drag[1]+(drag[0]-e.clientX)*360/orbit.clientWidth)%360+360)%360)};
orbit.onpointercancel=orbit.onpointerup=()=>{drag=null};
byId('glowT').oninput=e=>orbit.style.setProperty('--bloom',e.target.value/100);
byId('brandLink').onclick=()=>{go(1,false);brand.closest('details').open=true};
function paintBrand(){
 byId('textT').value=brand.value;
 byId('clearT').hidden=!logoUrl;
 ink.replaceChildren();
 if(logoUrl){
  const pic=new Image();pic.alt='Brand artwork';pic.draggable=false;pic.src=logoUrl;
  pic.onerror=()=>{byId('fileNote').textContent='Choose a valid PNG or JPG.'};
  ink.append(pic)
 }else{
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 160 60');
  const txt=document.createElementNS(svg.namespaceURI,'text');txt.textContent=brand.value.trim()||'YOUR BRAND';
  txt.setAttribute('x','80');txt.setAttribute('y','39');txt.setAttribute('text-anchor','middle');txt.setAttribute('style','font:bold 26px Arial;fill:#242424');
  svg.append(txt);ink.append(svg);
  if(txt.getComputedTextLength()>154){txt.setAttribute('textLength','154');txt.setAttribute('lengthAdjust','spacingAndGlyphs')}
 }
}
byId('textT').oninput=e=>{halt();turn(90);brand.value=e.target.value;update();paintBrand()};
brand.addEventListener('input',paintBrand);
byId('uploadT').onclick=()=>art.click();
art.addEventListener('change',()=>{halt();turn(90);paintBrand();byId('fileNote').textContent=logoUrl?'Preview only. Send artwork separately for production.':'Select a PNG or JPG up to 3 MB.'});
byId('clearT').onclick=()=>{art.value='';art.dispatchEvent(new Event('change',{bubbles:true}))};
paintBrand();turn(55);
const incoming=location.hash.match(/^#quick-([0-4])-([1-9]\d{0,3})-([0-2])-([01])-([01])$/);
if(incoming){
 const [,idx,num,finish,wl,tiers]=incoming.map(Number);
 field('finish').selectedIndex=finish;
 field('spectrum').selectedIndex=wl;
 if(idx){
  count.value=num;renderSet(idx-1);
  field('stand').selectedIndex=idx;
  field('perStand').value=cards[idx-1].dataset.count;
 }
 field('units').value=num*(Number(field('perStand').value)||1);
 field('tiers').value=tiers?'10, 50, 100, 500, 1000':'';
 field('finish').dispatchEvent(new Event('change',{bubbles:true}));
 go(3);
}




window.t300Claim=async(success,id,request)=>{
 const secret=Array.from(crypto.getRandomValues(new Uint8Array(24)),v=>v.toString(16).padStart(2,'0')).join('');
 const box=document.createElement('div'),code=id+'.'+secret,fields=window.pcFields||[];
 box.className='pcAccess';box.style.cssText='min-width:0;background:#faeeef;padding:16px;border-radius:12px;line-height:1.55';
 success.append(box);
 async function claim(){
 box.textContent='Creating your private project…';
 try{
 const res=await fetch('https://aptredlight-wellness.wk20230211.chatgpt.site/api/t300-project',{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'create',id,request,secret,fields}),signal:AbortSignal.timeout(18000)});
 if(!res.ok||!(await res.json()).project)throw Error();
 box.innerHTML='<b>Save your My Project code now</b><br>Keep it private. Anyone with this code can approve versions.<input readonly aria-label="Private project code" style="width:100%;font:14px monospace;margin:10px 0"><button type="button">Copy code</button> <button type="button">Save code</button><br><a href="/my-project.html" target="_blank" rel="noreferrer">Open My Project ↗</a>';
 const input=box.querySelector('input');input.value=code;input.onclick=()=>input.select();
 const [copy,download]=box.querySelectorAll('button');
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(code);copy.textContent='Copied'}catch{input.select()}};
 download.onclick=()=>save('https://www.aptredlight.com/my-project.html\n'+code+'\nKeep this approval code private.','T300-private-'+id.slice(0,8)+'.txt');
 }catch{box.innerHTML='Your quote is saved. Project access could not be created. <button type="button">Retry project setup</button>';box.querySelector('button').onclick=claim}
 }
 await claim()
};

 update();
})();
