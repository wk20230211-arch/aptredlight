(() => {
  'use strict';
  const form = document.querySelector('#h11 form#inquiry');
  if (!form || form.dataset.contactReady) return;
  const submit = form.querySelector('button[type="submit"]');
  const status = form.querySelector('[role="status"]');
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
  form.dataset.contactReady = 'true';
  submit.disabled = false;
})();
