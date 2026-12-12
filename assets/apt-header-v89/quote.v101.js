/* APTREDLIGHT • one enquiry form shared between the homepage and a native dialog. */
(() => {
  'use strict';
  if (window.aptQuoteInstalled || !window.HTMLDialogElement || !window.crypto?.randomUUID ||
      /^\/(?:admin|api|wp-admin|cms\/wp-|media\/|library-assets\/)/i.test(location.pathname)) return;
  window.aptQuoteInstalled = true;
  const endpoint = 'https://aptredlight-wellness.wk20230211.chatgpt.site/api/leads/submit';
  const email = 'hello@aptredlight.com';
  const key = 'apt_quote_popup_closed';
  const day = 86400000;
  const styles = `
    :host {all:initial; display:block; min-width:0; font:400 16px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif; color:#191a20; text-align:left; color-scheme:light}
    * {box-sizing:border-box}
    [hidden]{display:none!important}
    h2,p,fieldset,legend,form {padding:0;margin:0;border:0}
    a {color:inherit;text-underline-offset:3px}
    button,input,textarea {font:inherit;color:inherit}
    button,summary,input[type=checkbox] {cursor:pointer}
    :focus-visible {outline:3px solid #b42b46;outline-offset:3px}
    dialog {position:fixed;inset:0;width:min(922px,calc(100% - 40px));max-width:none;max-height:calc(100vh - 40px);max-height:calc(100dvh - 40px);margin:auto;padding:0;border:none;border-radius:18px;overflow:auto;overscroll-behavior:contain;background:white;color:inherit;box-shadow:0 28px 100px #0c04064d}
    dialog::backdrop {background:rgb(18 15 20 / 61%);backdrop-filter:blur(4px)}
    @media(prefers-reduced-motion:no-preference){dialog[open]{animation:show .18s ease-out}@keyframes show{from{opacity:0;transform:translateY(8px)}}}
    .panel {display:grid;grid-template-columns:34% minmax(0,1fr);isolation:isolate}
    .cover {background:#331317;position:relative;min-height:100%;overflow:hidden;color:#fff;display:flex;flex-direction:column;justify-content:space-between;padding:34px 28px 32px}
    .cover:before {content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(17,8,10,.73) 0%,rgba(35,10,18,.06) 36%,rgba(32,5,10,.01) 54%,rgba(19,10,12,.88) 81%,#170e11),url('https://www.aptredlight.com/assets/apt-home-original-v1/factory-upright-panel-front.2dabd3b439b62584.webp') 35% 50%/cover no-repeat}
    .cover>* {position:relative}
    .wordmark {width:184px;max-width:100%;height:auto;filter:brightness(0) invert(1)}
    .cover .eyebrow {font-size:12px;font-weight:700;color:#f2d4d7;letter-spacing:.12em;text-transform:uppercase}
    .cover .team {font-size:25px;line-height:1.18;letter-spacing:-.025em;font-weight:600;margin:8px 0 19px}
    .cover a {display:flex;align-items:center;gap:9px;font-size:15px;text-decoration:none;min-height:32px}
    .cover a:hover {text-decoration:underline}
    .cover svg {width:17px;height:17px;stroke:currentColor;stroke-width:1.7;fill:none;stroke-linecap:round;stroke-linejoin:round}
    .main {min-width:0;padding:31px 36px 30px;position:relative}
    .close {position:relative;z-index:2;float:right;display:grid;place-items:center;margin:-15px -21px 0 0;width:42px;height:42px;border:0;border-radius:50%;background:white}
    .close:hover {background:#f4f4f5}
    .close svg {width:22px;stroke:#38373c;stroke-width:1.8}
    h2:focus {outline:0}
    h2 {font-size:30px;line-height:1.17;letter-spacing:-.035em;font-weight:675;padding-right:32px}
    .intro {margin:6px 0 20px;color:#5a5b64;font-size:16px}
    .inline {background:white;padding:clamp(19px,2.6vw,36px);border:1px solid #e3dfe0;border-radius:16px;box-shadow:0 10px 36px #2611160a}
    .fields {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px 16px;min-width:0}
    label,legend,summary {font-size:14px;font-weight:600}
    .field {display:grid;gap:5px;min-width:0}
    .req {color:#aa1935}
    input:not([type=checkbox]),textarea {display:block;min-height:44px;border:1px solid #bfc1c7;background:#fff;border-radius:8px;padding:10px 12px;margin:0;min-width:0;width:100%;line-height:1.35;font-size:16px;font-weight:400;box-shadow:none}
    textarea {resize:vertical;min-height:78px}
    input::placeholder,textarea::placeholder {color:#70727c;opacity:1;font-size:15px}
    input:not([type=checkbox]):focus,textarea:focus {outline:0;border-color:#ab213b;box-shadow:0 0 0 3px #f8e3e7}
    .full {grid-column:1/-1}
    fieldset {min-width:0}
    legend {margin-bottom:7px}
    .optional {font-size:13px;color:#666871;font-weight:400;margin-left:6px}
    .types {display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}
    .type {cursor:pointer;position:relative;display:inline-flex;font-size:14px;font-weight:500}
    .type span {width:100%;display:flex;align-items:center;justify-content:center;border:1px solid #d2d3d8;min-height:34px;padding:6px 5px;border-radius:20px;line-height:1.25}
    .type input {appearance:none;position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0}
    .type:hover span {border-color:#aa1935}
    .type input:checked + span {border-color:#aa1935;background:#fbe9ec;color:#88122b;box-shadow:inset 0 0 0 .5px #aa1935}
    .type input:checked + span:before {content:'✓';margin-right:5px;font-size:13px;font-weight:bold}
    .type input:focus-visible + span {outline:2px solid #a61935;outline-offset:2px}
    details {margin-top:-4px}
    summary {display:flex;align-items:center;min-height:36px;gap:8px;color:#86223a;width:fit-content}
    summary::-webkit-details-marker {display:none}
    summary:before {content:'+';font-size:21px;font-weight:400;line-height:1}
    details[open] summary:before {content:'−'}
    details .fields {margin:7px 0 15px}
    .consent {display:flex;gap:10px;align-items:flex-start;font-size:14px;font-weight:400;line-height:1.46;color:#454751;margin:5px 0 16px}
    .consent input {width:18px;height:18px;flex:none;accent-color:#a61935;margin:1px 0}
    .send {width:100%;min-height:48px;border:0;border-radius:9px;background:#aa1935;color:#fff;font-weight:600;font-size:16px;transition:background .15s}
    .send:hover {background:#86102a}
    .send:disabled {background:#86525d;cursor:wait}
    .status:not(:empty){margin-top:12px;color:#991c2a;font-size:15px}
    .fallback {display:none;color:#565861;font-size:14px;text-align:center;margin:14px 0 0}
    .success {padding:40px 0;display:grid;gap:16px;align-content:center;min-height:290px}
    .success strong {font-size:24px;letter-spacing:-.025em}
    .success p {font-size:16px;color:#454751}
    .success button {justify-self:start;background:white;color:#911631;border:1px solid #911631;padding:10px 17px;border-radius:8px}
    @media(max-width:820px){
      .panel {display:block}.cover{display:none}.fallback{display:block}
      dialog {width:min(590px,calc(100% - 28px))}
    }
    @media(min-width:821px) and (max-width:945px){.types{grid-template-columns:repeat(4,minmax(0,1fr))}.type span{padding:6px 4px}}
    @media(max-width:560px){
      dialog{width:calc(100% - 20px);max-height:calc(100dvh - 20px);border-radius:15px}
      .main{padding:24px 19px 22px}.close{margin:-12px -10px 0 0}
      h2{font-size:26px}.intro{font-size:15px;margin:6px 0 16px}
      .fields{grid-template-columns:minmax(0,1fr);gap:12px}
      .type span{min-height:36px;padding:6px 10px}.types{display:flex;flex-wrap:wrap;gap:6px}
      .inline {padding:18px 15px}.consent {font-size:14px}
    }
    @media(min-width:355px) and (max-width:560px) {
      form > .fields {grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
      form > .fields > label:nth-child(-n+2) {grid-column:1/-1}
      .main {padding:20px 18px 16px}
      .intro {margin:4px 0 12px}
      .consent {margin:4px 0 12px}
      .type span {padding:5px 9px}
      .fallback {margin:10px 0 0}
      .field {gap:3px}
    }
    @media(max-height:740px) and (min-width:821px){
      .main{padding:22px 32px}.intro{margin-bottom:12px}.fields{row-gap:10px}.consent{margin-bottom:12px}
    }
  `;
  const field = (name,label,example,max,autocomplete='off',type='text',required=false) =>
    `<label class="field"><span>${label}${required?' <span class="req" aria-hidden="true">*</span>':''}</span><input name="${name}" type="${type}" placeholder="${example}" maxlength="${max}" autocomplete="${autocomplete}" ${required?'required':''}></label>`;
  const interests = ['Brand','Distributor','Online store','Salon','Gym','Spa & sauna','Personal use','Other'];
  const quote = `<form method="post" aria-label="Quote request">
    <fieldset class="fields">
      ${field('name','Name','Full name',100,'name','text',true)}
      ${field('email','Email','you@company.com',254,'email','email',true)}
      ${field('product','Product or model','T300 ULTRA',160)}
      ${field('quantity','Quantity','e.g. 100 units',100)}
      <fieldset class="full"><legend>Who are you buying for?<span class="optional">Optional</span></legend>
        <div class="types">${interests.map(v=>`<label class="type"><input type="checkbox" name="business" aria-label="${v}" value="${v}"><span>${v}</span></label>`).join('')}</div>
      </fieldset>
      <label class="field full"><span>Project details <span class="req" aria-hidden="true">*</span></span>
        <textarea required name="message" maxlength="4000" rows="3" placeholder="Tell us about your market, branding or packaging needs."></textarea>
      </label>
      <details class="full"><summary>Company, country &amp; WhatsApp</summary>
       <div class="fields">
        ${field('company','Company or brand','Company name',200,'organization')}
        ${field('country','Country or region','Delivery destination',100,'country-name')}
        <div class="full">${field('phone','Phone / WhatsApp','Include country code',80,'tel','tel')}</div>
       </div>
      </details>
      <input name="website_confirm" type="text" autocomplete="off" tabindex="-1" hidden>
    </fieldset>
    <label class="consent"><input type="checkbox" name="consent" required><span>APTREDLIGHT may save my enquiry and contact me. <a href="https://aptredlight-wellness.wk20230211.chatgpt.site/privacy.html" target="_blank" rel="noopener">Privacy notice</a></span></label>
    <button class="send" type="submit">Request a quote</button>
    <p class="status" role="alert"></p>
    <p class="fallback">Or email <a href="mailto:${email}">${email}</a></p>
  </form>
  <div class="success" tabindex="-1" role="status" hidden>
    <strong>Thank you for your request.</strong>
    <p>Your enquiry is saved. Our team will follow up by email.</p>
    <button type="button">Start another request</button>
  </div>`;
  function mount() {
    const home = document.querySelector('#h11 form#inquiry.apt-contact-form');
    const host = document.createElement('div');
    host.lang='en';
    const root = host.attachShadow({mode:'open'});
    root.innerHTML = `<style>${styles}</style><dialog aria-labelledby="quote-title" aria-describedby="quote-intro">
      <div class="panel">
        <aside class="cover">
          <img class="wordmark" alt="APTREDLIGHT" src="https://www.aptredlight.com/assets/apt-home-h1-h6/media/aptredlight-logo.png" loading="lazy">
          <div>
            <div class="eyebrow">Shenzhen, China</div>
            <p class="team">Talk to our<br>factory team</p>
            <a href="mailto:${email}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></svg>${email}</a>
            <a href="https://wa.me/8618823435519" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16a10 10 0 1 1 4 4l-6 2z"/><path d="M8 8h.03m3.97 0h.03M8 12h8"/></svg>WhatsApp</a>
          </div>
        </aside>
        <div class="main">
          <button class="close" type="button" aria-label="Close quote form"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M5 19 19 5"/></svg></button>
          <h2 id="quote-title" tabindex="-1" autofocus>Request a quote</h2>
          <p class="intro" id="quote-intro">Ask about samples, bulk pricing or private label options.</p>
          <div class="slot"></div>
        </div>
      </div>
    </dialog>`;
    document.body.appendChild(host);
    const dialog=root.querySelector('dialog');
    const slot=root.querySelector('.slot');
    const content=document.createElement('div');
    content.innerHTML=quote;
    const form=content.querySelector('form');
    const controls=form.elements;
    const get=name=>controls.namedItem(name);
    const success=content.querySelector('.success');
    const send=form.querySelector('.send');
    const consent=get('consent');
    const status=form.querySelector('.status');
    const group=form.querySelector('fieldset');
    const details=form.querySelector('details');
    let inline=null, timer, initiated=false, pending=false, current=null, previousOverflow, priorProduct='';
    let started=new Date().toISOString();
    // Move the same form between the two views, preserving an unfinished draft
    // in memory only. Never displace an active or prefilled legacy form.
    if (home && !home.contains(document.activeElement) && ![...home.querySelectorAll('input,textarea')].some(f=>f.value)) {
      const place=document.createElement('div');
      place.id='inquiry';
      place.lang='en';
      const shadow=place.attachShadow({mode:'open'});
      shadow.innerHTML=`<style>${styles}</style><div class="inline"></div>`;
      inline=shadow.querySelector('.inline');
      inline.appendChild(content);
      home.replaceWith(place);
    } else slot.appendChild(content);
    const suppress=()=>{try{localStorage.setItem(key,String(Date.now()));}catch{}};
    function recent(){
      try{const t=Number(localStorage.getItem(key));return Number.isFinite(t)&&t>0&&Date.now()-t<day;}catch{return false;}
    }
    const linkToQuote=()=>location.hash==='#get-quote';
    const productPage=/\/(?:products|solutions)\/[^/]+\.html$/i.test(location.pathname);
    const pageProduct=productPage ? document.querySelector('main h1')?.textContent.trim().slice(0,160) : '';
    function open(product){
      clearTimeout(timer);
      if(dialog.open)return;
      if (!pending && !form.hidden && (!get('product').value || get('product').value===priorProduct)) {
        priorProduct=String(product||priorProduct||pageProduct||'').slice(0,160);
        get('product').value=priorProduct;
      }
      if(inline)slot.appendChild(content);
      previousOverflow=document.documentElement.style.overflow;
      dialog.showModal();
      document.documentElement.style.overflow='hidden';
      dialog.scrollTop=0;
    }
    window.openAptQuoteModal=()=>open();
    dialog.addEventListener('close',()=>{
      suppress();
      document.documentElement.style.overflow=previousOverflow;
      if (inline) inline.appendChild(content);
      if(linkToQuote()){
        try{history.replaceState(history.state,'',location.pathname+location.search);}catch{}
      }
    });
    root.querySelector('.close').addEventListener('click',()=>dialog.close());
    let backdrop=false;
    dialog.addEventListener('pointerdown',e=>{backdrop=e.target===dialog;});
    dialog.addEventListener('click',e=>{if(backdrop&&e.target===dialog)dialog.close();});
    document.addEventListener('click',e=>{
      if(e.button!==0||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
      const link=e.target.closest?.('a.cat-quote,a.apt-hero-quote,a.apt-cta-btn[data-apt-quote],a[href="#get-quote"],[data-apt-open-quote]');
      if(!link)return;
      e.preventDefault();
      const category=link.closest('.cat-card')?.querySelector('h3')?.textContent.trim();
      open(category);
    },true);
    function measure(name){
      if(window.aptAnalyticsConsent===false||navigator.globalPrivacyControl===true)return;
      try{if(localStorage.getItem('apt-analytics-optout')==='1')return;}catch{}
      try{(window.dataLayer=window.dataLayer||[]).push({event:name,form_version:dialog.open?'quote_dialog':'quote_inline'});}catch{}
    }
    form.addEventListener('input',e=>{
      clearTimeout(timer);
      if(!initiated){initiated=true;measure('quote_start');}
      e.target.setCustomValidity?.('');
      status.textContent='';
    });
    function failure(message){
      const a=document.createElement('a');a.href='mailto:'+email;a.textContent=email;
      status.replaceChildren(message+' Or email ',a,'.');
      status.scrollIntoView({block:'nearest'});
    }
    form.addEventListener('submit',async e=>{
      e.preventDefault();
      if(pending||form.hidden)return;
      for(const name of ['name','email','message']){
        const input=get(name);
        input.value=input.value.trim();
        input.setCustomValidity(input.value?'':'Please complete this field.');
      }
      if(!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(get('email').value))get('email').setCustomValidity('Please enter a valid email address.');
      if(!form.reportValidity()||!consent.checked)return;
      const d=new FormData(form);
      const payload={form_type:'quote',client_started_at:started,consent:true,website:d.get('website_confirm')||'',
        submitted_from:/^\/[A-Za-z0-9_./-]{0,320}$/.test(location.pathname)?location.pathname:'/'};
      for(const field of ['name','email','country','company','phone','product','quantity','message'])payload[field]=String(d.get(field)||'').trim();
      const types=d.getAll('business');
      if(types.length)payload.customization='Buying for: '+types.join(', ');
      const fingerprint=JSON.stringify(payload);
      if(!current||current.fingerprint!==fingerprint)current={fingerprint,id:crypto.randomUUID()};
      payload.request_id=current.id;
      pending=true; group.disabled=consent.disabled=send.disabled=true;
      form.setAttribute('aria-busy','true');send.textContent='Sending…';status.textContent='';
      const controller=new AbortController();
      const deadline=setTimeout(()=>controller.abort(),22000);
      try{
        const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},
          credentials:'omit',cache:'no-store',signal:controller.signal,body:JSON.stringify(payload)});
        const result=await response.json();
        if(![200,201].includes(response.status)||result?.ok!==true||!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(result?.lead_id||'')){
          failure(result?.error?.message||'We couldn’t confirm receipt. Please try again.');
          return;
        }
        measure('apt_quote_form_submit');
        suppress();current=null;initiated=false;
        form.reset();details.open=false;
        form.hidden=true;success.hidden=false;
        success.focus({preventScroll:true});
        success.scrollIntoView({block:'nearest'});
      }catch{failure('We couldn’t confirm receipt. Please try again.');}
      finally{
        clearTimeout(deadline);pending=false;group.disabled=consent.disabled=send.disabled=false;
        form.removeAttribute('aria-busy');send.textContent='Request a quote';
      }
    });
    success.querySelector('button').addEventListener('click',()=>{
      started=new Date().toISOString();form.hidden=false;success.hidden=true;get('name').focus();
    });
    window.addEventListener('hashchange',()=>{if(linkToQuote())open();});
    if(linkToQuote())open();
    else if(!recent()&&!/^\/(?:privacy(?:\.html)?|app-privacy|terms|legal|thank-you|unsubscribe)(?:\/|$)/i.test(location.pathname)){
      timer=setTimeout(()=>{
        if (recent()||initiated||document.hidden||location.hash||dialog.open||
            document.querySelector('dialog[open],[aria-modal="true"]:not([hidden]),#aptSiteHeader [aria-expanded="true"]')||
            document.activeElement?.matches('a,button,input,textarea,select,[contenteditable]')||
            document.querySelector('video:fullscreen') || document.fullscreenElement) return;
        if (inline) {
          const visible=document.getElementById('h11').getBoundingClientRect();
          if(visible.top<innerHeight && visible.bottom>0)return;
        }
        open();
      },3000);
      document.addEventListener('input',()=>clearTimeout(timer),{once:true,capture:true});
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
})();
