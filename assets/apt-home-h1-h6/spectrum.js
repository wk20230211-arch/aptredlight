(()=>{
const $=s=>document.querySelector(s);
const source=$('#wavelength-explorer-data');if(!source)return;
let data;try{data=JSON.parse(source.textContent)}catch{return}
const waves=data.wavelengths;
// The explorer initializes independently. Missing configuration markup must not break wavelength selection.
const required=['mix-options','platform-options','config-product-link','config-control','config-brand','config-market','config-quantity','config-image','config-title','config-summary','config-status','transfer-config','reset-config','interest','inquiry','prepared'];
if(!Array.isArray(waves)||required.some(id=>!document.getElementById(id))||!$('#inquiry textarea[name="message"]')||!$('#inquiry input[name="country"]'))return;
let mix=new Set([660,850]),platform=0;
const platforms=[['Light panel','assets/alibaba-t300-family.webp'],['Full-body panel','assets/t12603.png'],['Mat / full-body wrap','assets/wear.png'],['Targeted wearable','assets/belt6.png'],['3050 ULTRA 3-in-1 Red Light Therapy Blanket','assets/3050-ultra-main.png'],['MASK / Face mask','assets/smart-voice-mask.png'],['Red Light Therapy Bed','assets/red-light-therapy-bed.png'],['Red Light Therapy Cap','assets/red-light-therapy-cap.png']];
$('#mix-options').innerHTML=waves.map(w=>`<label><input type="checkbox" value="${w.nm}"><span>${w.nm} nm</span></label>`).join('');
$('#platform-options').innerHTML=platforms.map((p,i)=>`<button type="button" data-platform="${i}" aria-pressed="false">${p[0]}<span>→</span></button>`).join('');
function values(){return [platforms[platform][0],[...mix].sort((a,b)=>a-b).map(n=>n+' nm').join(' + ')||'To be discussed',$('#config-control').value,$('#config-brand').value,$('#config-market').value,$('#config-quantity').value.trim()||'To be confirmed'];}
function update(){const productLink=$('#config-product-link');productLink.hidden=platform!==5&&platform!==6&&platform!==7;productLink.href=platform===7?'https://www.alibaba.com/product-detail/Red-Light-Therapy-Hat-Infrared-Light_1601588118791.html':platform===6?'https://www.alibaba.com/product-detail/Professional-LED-Light-Therapy-Bed-480_1601964719116.html':'https://www.alibaba.com/product-detail/Newest-Voice-Wake-up-Light-Therapy_1601822747982.html';productLink.textContent=platform===7?'View this cap on Alibaba.com →':platform===6?'View this bed on Alibaba.com →':'View this mask on Alibaba.com →';document.querySelectorAll('[data-platform]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.platform===platform)));document.querySelectorAll('#mix-options input').forEach(c=>c.checked=mix.has(+c.value));$('#config-image').src=platforms[platform][1];$('#config-image').alt=platforms[platform][0]+' product platform';$('#config-title').textContent=platforms[platform][0];const v=values();$('#config-summary').replaceChildren();['Platform','Wavelength request','Controls','Branding','Market','Quantity'].forEach((k,i)=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v[i];$('#config-summary').append(dt,dd)});$('#config-status').textContent='';}
$('#platform-options').onclick=e=>{const b=e.target.closest('[data-platform]');if(b){platform=+b.dataset.platform;update()}};
$('#mix-options').onchange=e=>{e.target.checked?mix.add(+e.target.value):mix.delete(+e.target.value);update()};
['control','brand','market','quantity'].forEach(k=>$('#config-'+k).addEventListener('input',update));
const addWave=$('#add-wave'), waveStatus=$('#wave-added');
if(addWave && waveStatus){
 addWave.hidden=false;
 addWave.onclick=()=>{
  const chosen=$('input[name="apt-nominal-wavelength"]:checked');
  const active=Number(chosen?.value || $('#wavelengths')?.dataset.activeWavelength || data.default_nm);
  if(!waves.some(w=>w.nm===active))return;
  mix.add(active);update();
  waveStatus.textContent=active+' nm added to your configuration below.';
 };
}
$('#transfer-config').onclick=()=>{const v=values();const brief='OEM/ODM development request\n'+['Product platform','Requested wavelengths','Control preference','Branding','Target market','Planned quantity'].map((k,i)=>k+': '+v[i]).join('\n')+'\nPlease confirm feasibility, sample options, quotation and model-specific documentation.';$('#interest').value=platform===7?'Red Light Therapy Cap':platform===6?'Red Light Therapy Bed':platform===5?'Smart AI Voice Red Light Therapy Mask':'OEM/ODM partnership';const area=$('#inquiry textarea[name="message"]');const old=area.value;area.value=brief+(old&&!old.startsWith('OEM/ODM development request')?'\n\nAdditional notes: '+old:'');$('#inquiry input[name="country"]').value=$('#config-market').value==='Other / multiple markets'?'':$('#config-market').value;document.querySelectorAll('#inquiry input[name="wavelength"]').forEach(c=>c.checked=mix.has(parseInt(c.value)));$('#prepared').hidden=true;$('#config-status').textContent='Configuration added to the enquiry. Complete your name and email below.';};
$('#reset-config').onclick=()=>{platform=0;mix=new Set([660,850]);['control','brand','market'].forEach(k=>$('#config-'+k).selectedIndex=0);$('#config-quantity').value='';update()};update();
})();
