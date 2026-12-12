(() => {
  function initContact() {
    const section = document.querySelector('.aptref-home .aptref-h11, .aptref-home #h11');
    if (!section || section.classList.contains('aptref-replaced') || section.querySelector('.aptref-enquiry')) return;

    const css = document.createElement('style');
    css.textContent = `
      .aptref-home .aptref-h11,.aptref-home #h11 {position:relative}
      form.aptref-enquiry.aptref-on-art {position:absolute;inset:0;margin:0;padding:0;border:0;pointer-events:none;container-type:inline-size}
      .aptref-enquiry.aptref-on-art .aptref-field,.aptref-enquiry.aptref-on-art .aptref-submit {position:absolute;box-sizing:border-box;pointer-events:auto;margin:0}
      .aptref-enquiry.aptref-on-art .aptref-field {display:block}
      .aptref-enquiry.aptref-on-art .aptref-field > span {display:none}
      .aptref-enquiry.aptref-on-art .aptref-field > :is(input,textarea) {display:block;box-sizing:border-box;width:100%;height:100%;min-height:0;margin:0;padding:0 .48cqw;border:0;border-radius:0;box-shadow:none;background:transparent;color:#181818;font:normal max(8px,.75cqw)/1.35 Arial,sans-serif;appearance:none;resize:none}
      .aptref-enquiry.aptref-on-art .aptref-field > textarea {padding-top:.44cqw}
      .aptref-enquiry.aptref-on-art .aptref-field > :is(input,textarea):is(:focus,:not(:placeholder-shown)) {background:#f6f6f6}
      .aptref-enquiry.aptref-on-art .aptref-submit,.aptref-home .aptref-mobile-open {border:0;padding:0;background:transparent;box-shadow:none;color:transparent;font-size:0;cursor:pointer}
      .aptref-enquiry.aptref-on-art .aptref-submit {left:50.4167%;top:89.2514%;width:5.0521%;height:5.7582%}
      .aptref-enquiry :is(input,textarea,button):focus-visible,.aptref-home .aptref-mobile-open:focus-visible {outline:2px solid #2955ad;outline-offset:1px}
      .aptref-enquiry .aptref-sender-check {display:none}
      .aptref-enquiry.aptref-on-art .aptref-contact-status {position:absolute;left:56.4%;right:20%;top:87.5%;margin:0;color:#242424;font:normal max(9px,.7cqw)/1.35 Arial,sans-serif}
      .aptref-home .aptref-mobile-open {position:absolute;left:50%;width:29%;top:0;height:96%;display:none}
      dialog.aptref-contact-dialog {position:fixed;inset:0;box-sizing:border-box;margin:auto;width:min(92vw,30rem);height:fit-content;max-height:90dvh;overflow:auto;padding:1.3rem;border:0;border-radius:.6rem;background:#fff;color:#181818;box-shadow:0 12px 44px #0004;font:16px/1.45 Arial,sans-serif;}
      dialog.aptref-contact-dialog:not([open]) {display:none}
      .aptref-contact-dialog::backdrop {background:#1119}
      .aptref-contact-dialog .aptref-dialog-heading {display:flex;align-items:center;justify-content:space-between;margin:0 0 .85rem}
      .aptref-contact-dialog :is(h2,p) {margin:0}
      .aptref-contact-dialog h2 {font:700 1.4rem/1.25 Arial,sans-serif}
      .aptref-contact-dialog button {color:#fff;background:#151515;border:0;border-radius:.35rem;padding:.65rem .85rem;font:inherit;cursor:pointer}
      .aptref-contact-dialog .aptref-field {display:grid;gap:.2rem;margin:0 0 .7rem;position:static}
      .aptref-contact-dialog .aptref-field :is(input,textarea) {box-sizing:border-box;width:100%;padding:.5rem;border-radius:.2rem;color:#111;background:#fff;border:1px solid #a7a7a7;font:16px/1.3 Arial,sans-serif}
      .aptref-contact-dialog textarea {min-height:5em}
      .aptref-contact-dialog .aptref-contact-status {margin-top:.7rem;font-size:.9rem}
      .aptref-contact-dialog .aptref-sender-check {display:none}
      @media(max-width:800px) {
        .aptref-home .aptref-enquiry.aptref-on-art.aptref-mobile-capable {visibility:hidden}
        .aptref-home .aptref-mobile-open {display:block}
      }
    `;
    document.head.append(css);
    const form = document.createElement('form');
    form.id = 'inquiry';
    form.className = 'aptref-enquiry aptref-on-art';
    form.setAttribute('aria-label', 'Contact Us');
    const specs = [
      ['name','Name','text','name',34,29,100],
      ['email','Email','email','email',102,29,254],
      ['phone','Phone','tel','tel',171,29,80],
      ['country','Country','text','country-name',240,29,100],
      ['message','Message','textarea','off',308,124,4000]
    ];
    for (const [key,title,type,autocomplete,top,height,maxLength] of specs) {
      const label = document.createElement('label');
      label.className = 'aptref-field';
      label.style.cssText = `left:50.5208%;width:27.6563%;top:${100*top/521}%;height:${100*height/521}%`;
      const caption = document.createElement('span');
      caption.textContent = title + ' *';
      const field = document.createElement(type === 'textarea' ? 'textarea' : 'input');
      if (type !== 'textarea') field.type = type;
      field.name = key;
      field.autocomplete = autocomplete;
      field.maxLength = maxLength;
      field.required = true;
      field.placeholder = ' ';
      field.setAttribute('aria-label', title);
      label.append(caption, field);
      form.append(label);
    }
    const trap = document.createElement('input');
    trap.name = 'website_confirm';
    trap.className = 'aptref-sender-check';
    trap.autocomplete = 'off';
    trap.tabIndex = -1;
    trap.setAttribute('aria-hidden', 'true');
    const submit = document.createElement('button');
    submit.type = 'submit';
    submit.className = 'aptref-submit';
    submit.textContent = 'SUBMIT';
    const status = document.createElement('p');
    status.className = 'aptref-contact-status';
    status.setAttribute('role','status');
    form.append(trap,submit,status);

    const endpoint = 'https://aptredlight-wellness.wk20230211.chatgpt.site/api/leads/submit';
    const receiptID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    let started = new Date().toISOString();
    let pending = false;
    let savedRequest = null;
    form.addEventListener('reset', () => { delete form.dataset.inquiryCategory; });
    form.addEventListener('input', () => { status.textContent = ''; });
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (pending || !form.reportValidity()) return;
      const values = new FormData(form);
      const payload = {form_type:'home_contact', submitted_from:location.pathname, client_started_at:started,
        name:values.get('name'), email:values.get('email'), phone:values.get('phone'),
        country:values.get('country'), message:values.get('message'), website:values.get('website_confirm')||''};
      if (form.dataset.inquiryCategory) payload.product = form.dataset.inquiryCategory;
      const fingerprint=JSON.stringify(payload);
      if (!savedRequest || savedRequest.fingerprint !== fingerprint) {
        if (!window.confirm('Send these details to APTREDLIGHT and allow its team to contact you about this enquiry?')) return;
        savedRequest = {fingerprint, id:crypto.randomUUID()};
      }
      payload.consent=true;
      payload.request_id=savedRequest.id;
      pending = true;
      submit.disabled = true;
      status.textContent = 'Sending your enquiry…';
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 20000);
      try {
        const response = await fetch(endpoint,{
          method:'POST',credentials:'omit',cache:'no-store',signal:controller.signal,
          headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)
        });
        const result = await response.json();
        if (![200,201].includes(response.status) || result?.ok!==true || !receiptID.test(result.lead_id||'')) {
          status.textContent = result?.error?.message || 'Could not confirm delivery. Please try again.';
          return;
        }
        form.reset();
        savedRequest = null;
        started = new Date().toISOString();
        status.textContent = 'Thank you. Your enquiry has been received.';
      } catch {
        status.textContent = 'Could not confirm delivery. Please try again.';
      } finally {
        window.clearTimeout(timeout);
        pending = false;
        submit.disabled = false;
      }
    });
    section.append(form);

    if (typeof HTMLDialogElement === 'undefined' || typeof HTMLDialogElement.prototype.showModal !== 'function') return;
    form.classList.add('aptref-mobile-capable');
    const open = document.createElement('button');
    open.type = 'button';
    open.className = 'aptref-mobile-open';
    open.textContent = 'Open Contact Us form';
    open.setAttribute('aria-haspopup','dialog');
    const dialog = document.createElement('dialog');
    dialog.className = 'aptref-contact-dialog';
    dialog.setAttribute('aria-label','Contact Us');
    const header = document.createElement('div');
    header.className = 'aptref-dialog-heading';
    const title = document.createElement('h2');
    title.textContent = 'Contact Us';
    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = 'Close';
    header.append(title,close);
    dialog.append(header);
    document.body.append(dialog);
    open.addEventListener('click', () => {
      form.classList.remove('aptref-on-art');
      dialog.append(form);
      dialog.showModal();
      form.elements.namedItem('name').focus();
    });
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => {
      form.classList.add('aptref-on-art');
      section.append(form);
      open.focus();
    });
    section.append(open);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',initContact,{once:true});
  else initContact();
})();
