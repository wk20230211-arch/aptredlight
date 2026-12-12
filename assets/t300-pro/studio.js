(() => {
 const root = document.getElementById('t3');
 const byId = id => document.getElementById(id);
 const photos = [...root.querySelectorAll('.thumbs button')];
 const main = byId('panelPhoto');
 const options = byId('t3request');
 const field = key => options.elements.namedItem(key);
 function show(index) {
   const image = photos[index].querySelector('img');
   main.src = image.src;
   main.alt = image.alt;
   main.width = image.width;
   main.height = image.height;
   byId('photoNote').textContent = photos[index].title;
   photos.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
 }
 photos.forEach((button,i) => button.addEventListener('click',()=>show(i)));
 field('finish').addEventListener('change',()=>show(field('finish').value==='Black'?0:1));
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
   const picks = name => [...options.querySelectorAll('input[name="'+name+'"]:checked')].map(el=>el.value);
   const kit=picks('kit'), extra=picks('extra');
   byId('kitcount').textContent=kit.length ? kit.length+' selected · '+kit.join(', ') : 'Optional · No accessories selected';
   const spectrum = seven ? 'Request 480 / 630 / 660 / 810 / 830 / 850 / 1060 nm' : custom ? field('custom').value.trim()||'Custom mix to discuss' : '630 / 660 / 810 / 850 / 940 / 1060 nm';
   const brief = ['T300 PRO | '+field('project').value,field('finish').value+' housing | '+spectrum,
    'Brand: '+(field('brand').value.trim()||'To confirm'),field('pack').value,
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
 update();
})();
