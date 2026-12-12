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
   main.width = image.width;
   main.height = image.height;
   byId('photoNote').textContent = photos[index].title;
   photos.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
 }
 photos.forEach((button,i) => button.addEventListener('click',()=>show(i)));
 field('finish').addEventListener('change',()=>show(field('finish').value==='Black'?2:0));

 byId('previousT').onclick=()=>show(current-1);
 byId('nextT').onclick=()=>show(current+1);
 let start;
 main.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
 main.ontouchend=e=>{if(!start)return;const p=e.changedTouches[0],dx=p.clientX-start.clientX;if(Math.abs(dx)>Math.max(45,Math.abs(p.clientY-start.clientY)*1.4))show(current-Math.sign(dx));start=null};
 const scenes=[...root.querySelectorAll('[data-setting]')];
 scenes.forEach((btn,i)=>btn.onclick=()=>{
   setting=setting===btn.dataset.setting?'':btn.dataset.setting;
   scenes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.setting===setting)));
   if(setting)show(i+2);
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
 function update(){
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
   const picks = name => [...options.querySelectorAll('input[name="'+name+'"]:checked')].map(el=>el.value);
   const kit=picks('kit'), extra=picks('extra');
   byId('kitcount').textContent=kit.length ? kit.length+' selected · '+kit.join(', ') : 'Optional · No accessories selected';
   const spectrum = seven ? 'Request 480 / 630 / 660 / 810 / 830 / 850 / 1060 nm' : custom ? field('custom').value.trim()||'Custom mix to discuss' : '630 / 660 / 810 / 850 / 940 / 1060 nm';
   const specs=[...options.querySelectorAll('[data-spec]')].filter(f=>f.value.trim()).map(f=>f.dataset.spec+': '+f.value.trim());
   if(picks('hardware').length)specs.push('Mounting: '+picks('hardware').join(', '));
   if(picks('qc').length)specs.push('QC: '+picks('qc').join(', '));
   byId('pcRows').replaceChildren(...[['T300 PRO',field('finish').value+' · '+field('spectrum').value],['Order', (field('units').value||'TBC')+' units · '+(field('market').value||'Market open')],['Packaging',field('pack').value],['Price tiers',field('tiers').value||'Request a quote']].map(row=>{const tr=document.createElement('tr');for(const v of row)tr.insertCell().textContent=v;return tr}));
   const brief = ['T300 PRO | '+field('project').value,field('finish').value+' housing | '+spectrum,
    ...specs,...(setting?['Setting: '+setting]:[]),'Brand: '+(field('brand').value.trim()||'To confirm'),field('pack').value,
    ...(kit.length?['Quote separately: '+kit.join(', ')]:[]),
    ...(field('stand').selectedIndex?['Stand: '+field('stand').value]:[]),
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
 byId('askQc').onclick=()=>{field('distance').value='3, 6, 9 and 12 inches';update();field('distance').focus({preventScroll:true});};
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
   if(field('units').value) quote.elements.namedItem('quantity').value=field('units').value;
   message.dispatchEvent(new Event('input',{bubbles:true}));
 });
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
 if(fields.length)field('finish').dispatchEvent(new Event('change'));
}catch{}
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
