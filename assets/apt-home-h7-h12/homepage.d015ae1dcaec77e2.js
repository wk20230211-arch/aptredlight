/* The same RFQ form can be reviewed without writing to the company's live CRM. */
(() => {
  const publicOrigins = [
    'https://www.aptredlight.com',
    'https://aptredlight.com',
    'https://aptredlight-wellness.wk20230211.chatgpt.site'
  ];
  if (publicOrigins.includes(location.origin)) return;
  const form = document.getElementById('inquiry');
  if (!form) return;
  // The lead client honors this single-install flag before registering any listener.
  window.__aptLeadCaptureInstalled = true;
  form.addEventListener('submit', event => {
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);
  form.method = 'dialog';
  form.setAttribute('action', '#rfq-contact');
  const submit = form.querySelector('[type="submit"]');
  if (submit) submit.disabled = true;
  const notice = form.querySelector('#home-rfq-notice');
  if (notice) {
    notice.replaceChildren(document.createTextNode('Preview mode. To send an enquiry, '));
    const official = document.createElement('a');
    official.href = 'https://www.aptredlight.com/#rfq-contact';
    official.textContent = 'open the official enquiry form';
    notice.append(official, document.createTextNode('.'));
  }
})();

;
/* The configuration stays in this page until a buyer submits the separate RFQ. */
(() => {
  'use strict';
  function initStudio() {
    const studio = document.getElementById('configure');
    const form = document.getElementById('inquiry');
    if (!studio || !form || !studio.querySelector('[data-studio-actions]')) return;
    const root = studio.closest('#apt-home') || document.documentElement;
    const platform = studio.querySelector('#config-platform');
    const scope = studio.querySelector('#config-brand');
    const market = studio.querySelector('#config-market');
    const qty = studio.querySelector('#config-quantity');
    const output = studio.querySelector('#config-summary');
    const feedback = studio.querySelector('#config-status');
    const add = document.getElementById('add-wave');
    const waveFeedback = document.getElementById('wave-added');
    const cn = () => (root.lang || document.documentElement.lang).toLowerCase().startsWith('zh');
    const tr = (en, zh) => cn() ? zh : en;
    const checked = name => [...studio.querySelectorAll('input[name="' + name + '"]:checked')];
    function brief(localized) {
      const translated = localized && cn();
      const labels = translated
        ? ['产品平台','意向波长','控制方式','定制深度','目标市场','预计数量']
        : ['Product platform','Requested wavelengths','Controls','Customization','Destination market','Planned quantity'];
      const controlList = checked('studio-control').map(el => translated ? el.parentElement.querySelector('[data-zh]').dataset.zh : el.value);
      const values = [
        translated ? platform.selectedOptions[0].dataset.zh : platform.value,
        checked('studio-wavelength').map(el => el.value + ' nm').join(' + '),
        controlList.join(translated ? '、' : ', '),
        translated ? scope.selectedOptions[0].dataset.zh : scope.value,
        market.value.trim(), qty.value.trim()
      ];
      return labels.map((label, i) => label + (translated ? '：' : ': ') + (values[i] || (translated ? '待确认' : 'To be discussed'))).join('\n');
    }
    function refresh() {
      output.value = brief(true);
      feedback.textContent = '';
    }
    studio.addEventListener('input', refresh);
    studio.addEventListener('change', refresh);
    new MutationObserver(refresh).observe(root, {attributes:true, attributeFilter:['lang']});
    if (add && waveFeedback) {
      add.hidden = false;
      add.addEventListener('click', () => {
        const wave = document.querySelector('input[name="apt-nominal-wavelength"]:checked');
        const target = [...studio.querySelectorAll('input[name="studio-wavelength"]')].find(el => el.value === wave?.value);
        if (!target) return;
        target.checked = true;
        refresh();
        waveFeedback.textContent = target.value + tr(' nm is in your development brief.', ' nm 已加入项目配置。');
      });
    }
    studio.querySelector('#copy-config').addEventListener('click', async () => {
      output.value = brief(true);
      try {
        await navigator.clipboard.writeText(output.value);
        feedback.textContent = tr('Brief copied.', '摘要已复制。');
      } catch {
        output.focus();
        output.select();
        feedback.textContent = tr('Select Copy to copy the highlighted brief.', '请复制已选中的摘要。');
      }
    });
    // A blank Studio input may remove an earlier import, but never a buyer's RFQ edit.
    const lastImported = new Map();
    const countryField = form.elements.namedItem('country');
    const quantityField = form.elements.namedItem('quantity');
    for (const field of [countryField, quantityField]) {
      const markEdited = () => lastImported.delete(field);
      field.addEventListener('input', markEdited);
      field.addEventListener('change', markEdited);
    }
    function transferOptional(field, value) {
      if (!value) {
        if (lastImported.get(field) === field.value) field.value = '';
        lastImported.delete(field);
        return;
      }
      if (field.options && ![...field.options].some(option => option.value === value)) {
        field.add(new Option(value, value));
      }
      field.value = value;
      lastImported.set(field, value);
    }
    studio.querySelector('#transfer-config').addEventListener('click', () => {
      const fields = form.elements;
      fields.namedItem('product').value = platform.value;
      form.dataset.productFamily = platform.selectedOptions[0].dataset.family || 'general';
      transferOptional(countryField, market.value.trim());
      transferOptional(quantityField, qty.value.trim());
      fields.namedItem('customization').value = brief(true);
      form.querySelector('[data-studio-transfer]').hidden = false;
      const message = fields.namedItem('message');
      if (!message.value.trim()) message.value = tr(
        'Please review this configuration and quote sample and production options.',
        '请审核上述配置，并提供样品及量产方案报价。'
      );
      const name = fields.namedItem('name');
      if (name) name.focus({preventScroll:true});
      feedback.textContent = tr('Your brief has been added to the enquiry.', '配置摘要已带入询盘。');
    });
    studio.querySelector('[data-studio-actions]').hidden = false;
    refresh();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',initStudio,{once:true});
  else initStudio();
})();

;
/* Preserve the existing private lead client and its server receipt. Localize
   only output produced by that client, including the returned reference. */
(() => {
  'use strict';
  function initEnquiry() {
    const form = document.getElementById('inquiry');
    if (!form || !form.closest('.apt-rfq')) return;
    const root = form.closest('#apt-home') || document.documentElement;
    const product = form.elements.namedItem('product');
    product.addEventListener('change', () => {
      form.dataset.productFamily = product.selectedOptions[0]?.dataset.family || 'general';
    });
    const phrases = new Map([
      ['Send enquiry →','提交询盘'],
      ['Sending your enquiry securely… Please wait.','正在发送询盘，请稍候。'],
      ['Please complete all required fields with your enquiry details.','请完整填写必填项目。'],
      ['Please consent to storing this enquiry so our team can respond.','请勾选同意保存本次询盘，以便团队回复。'],
      ['We could not accept this request. Please contact our team using the public contact options.','此请求未被接收，请通过 WhatsApp 或阿里国际站联系团队。'],
      ['This form has been open for a long time. Review your details and submit again in a moment.','表单已打开较长时间，请检查资料并稍后重新提交。'],
      ['Please take a moment to review your details, then submit again.','请先核对询盘资料，再次提交。'],
      ['Your enquiry has already been received. You can update the details to send a new request.','此询盘已收到。更新资料后可发送新的询盘。'],
      ['This request changed while being retried. Your details are retained; review them and submit again as a new request.','重试时请求内容发生变化。资料已保留，请核对后作为新询盘提交。'],
      ['Too many attempts. Please wait before retrying, or use the manual contact option below. Delivery is not confirmed.','提交过于频繁。尚未确认送达，请稍后重试或使用下方联系入口。'],
      ['We could not accept these details. Check the required fields and try again. Delivery is not confirmed.','尚未确认送达。请检查必填字段并重试。'],
      ['Delivery could not be confirmed. Your form is retained; retrying unchanged details will use the same request reference.','尚未确认送达，表单内容已保留。相同资料重试将沿用同一请求编号。'],
      ['The website has not confirmed delivery. You may retry the same request, copy your details, or choose WhatsApp. Nothing is sent to WhatsApp automatically.','网站尚未确认送达。可重试、复制资料或手动通过 WhatsApp 发送。'],
      ['Open WhatsApp manually →','打开 WhatsApp 自行发送'],
      ['Copy enquiry details','复制询盘资料'],
      ['Details copied. You still need to send them through your chosen channel.','资料已复制，请通过所选渠道发送。'],
      ['Select and copy the details above. Website delivery is still unconfirmed.','请选择并复制上方资料；网站仍未确认送达。']
    ]);
    const originals = new WeakMap();
    function paint() {
      if (!form.classList.contains('apt-lead-connected')) return;
      const chinese = (root.lang || document.documentElement.lang).toLowerCase().startsWith('zh');
      const nodes = form.querySelectorAll('[type="submit"],#home-rfq-status,.apt-lead-fallback p,.apt-lead-fallback a,.apt-lead-fallback button');
      nodes.forEach(node => {
        const displayed = node.textContent;
        const saved = originals.get(node);
        const english = saved && displayed === saved.rendered ? saved.english : displayed;
        const match = /^Enquiry received\. Reference: ([a-f\d-]+)\. Our team will review it\. This is not an order or a confirmed quotation\.$/i.exec(english);
        const translated = phrases.get(english) || (match ? '询盘已送达。回执编号：' + match[1] + '。团队将评估需求，这份回执仅确认收件。' : null);
        if (!translated) return;
        const rendered = chinese ? translated : english;
        originals.set(node,{english,rendered});
        if (node.textContent !== rendered) node.textContent = rendered;
        node.lang = chinese ? 'zh-CN' : 'en';
      });
    }
    new MutationObserver(paint).observe(form,{subtree:true,childList:true,characterData:true});
    new MutationObserver(paint).observe(root,{attributes:true,attributeFilter:['lang']});
    paint();
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',initEnquiry,{once:true});
  else initEnquiry();
})();

;
(() => {
  'use strict';

  function startPhotoWall() {
    const wall = document.querySelector('.apt-h11');
    if (!wall || wall.hasAttribute('data-wall-ready')) return;

    const controls = wall.querySelector('.apt-h11-controls');
    const toggle = wall.querySelector('.apt-h11-toggle');
    const pauseText = toggle.querySelector('[data-wall-pause]');
    const playText = toggle.querySelector('[data-wall-play]');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const speed = 44; // CSS pixels per second, independent of refresh rate.
    let playing = !motion.matches;
    let nearViewport = !('IntersectionObserver' in window);
    let drag = null;
    let animation = 0;
    let measureFrame = 0;
    let lastTime = null;

    const lanes = [...wall.querySelectorAll('.apt-h11-lane')].map((element, index) => {
      const original = element.querySelector('ul');
      const track = document.createElement('div');
      track.className = 'apt-h11-track';
      original.before(track);
      const copy = original.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.setAttribute('inert', '');
      copy.removeAttribute('id');
      copy.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
      copy.querySelectorAll('a,button,input,select,textarea,[tabindex],[contenteditable]').forEach(node => {
        node.setAttribute('tabindex', '-1');
      });
      track.append(original, copy);
      return {element, track, original, copy, direction:index === 0 ? 1 : -1, width:0, stride:0, position:0};
    });

    function render(lane, position) {
      if (!lane.width) return;
      // The original list and its inaccessible visual copy meet at exactly one period.
      lane.position = (position % lane.width + lane.width) % lane.width;
      lane.track.style.transform = 'translate3d(' + (-lane.position).toFixed(3) + 'px,0,0)';
    }

    function tick(time) {
      const delta = lastTime === null ? 0 : Math.min(time - lastTime, 80);
      lastTime = time;
      for (const lane of lanes) render(lane, lane.position + lane.direction * speed * delta / 1000);
      animation = requestAnimationFrame(tick);
    }

    function syncPlayback() {
      cancelAnimationFrame(animation);
      animation = 0;
      lastTime = null;
      pauseText.hidden = !playing;
      playText.hidden = playing;
      if (playing && !drag && nearViewport && !document.hidden && lanes.every(lane => lane.width > 0)) {
        animation = requestAnimationFrame(tick);
      }
    }

    function measure() {
      measureFrame = 0;
      // Only read geometry on initialization or resize. Frame updates only write transforms.
      const widths = lanes.map(lane => parseFloat(getComputedStyle(lane.original).width)
        + parseFloat(getComputedStyle(lane.track).columnGap));
      for (const [index, lane] of lanes.entries()) {
        const fraction = lane.width ? lane.position / lane.width : 0;
        lane.width = widths[index];
        lane.stride = lane.width / lane.original.children.length;
        render(lane, fraction * lane.width);
      }
      syncPlayback();
    }

    function queueMeasure() {
      if (!measureFrame) measureFrame = requestAnimationFrame(measure);
    }

    function primePhotos() {
      // The wall is below the fold. Warm both rows when they approach the viewport.
      for (const image of wall.querySelectorAll('img[loading="lazy"]')) image.loading = 'eager';
    }

    function stepLane(lane, step) {
      render(lane, lane.position + lane.stride * step);
    }

    toggle.addEventListener('click', () => { playing = !playing; syncPlayback(); });
    controls.querySelectorAll('[data-wall-step]').forEach(button => button.addEventListener('click', () => {
      playing = false;
      syncPlayback();
      lanes.forEach(lane => stepLane(lane, Number(button.dataset.wallStep)));
    }));

    for (const lane of lanes) {
      const element = lane.element;
      element.addEventListener('keydown', event => {
        if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
        event.preventDefault();
        playing = false;
        syncPlayback();
        if (event.key === 'Home') render(lane, 0);
        else if (event.key === 'End') render(lane, lane.width - lane.stride);
        else stepLane(lane, event.key === 'ArrowLeft' ? -1 : 1);
      });
      element.addEventListener('dragstart', event => event.preventDefault());
      element.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button !== 0 || drag) return;
        drag = {element, id:event.pointerId, x:event.clientX, y:event.clientY, position:lane.position, moved:false};
        element.setPointerCapture(event.pointerId);
        syncPlayback();
      });
      element.addEventListener('pointermove', event => {
        if (!drag || drag.element !== element || event.pointerId !== drag.id) return;
        const dx = event.clientX - drag.x;
        if (!drag.moved) {
          if (Math.abs(dx) < 6 || Math.abs(dx) <= Math.abs(event.clientY - drag.y)) return;
          drag.moved = true;
          element.setAttribute('data-wall-dragging', '');
        }
        render(lane, drag.position - dx);
      });
      const finishDrag = event => {
        if (!drag || drag.element !== element || event.pointerId !== drag.id) return;
        drag = null;
        element.removeAttribute('data-wall-dragging');
        syncPlayback();
      };
      for (const type of ['pointerup','pointercancel','lostpointercapture']) element.addEventListener(type, finishDrag);

      // Horizontal trackpad input can browse a clipped row. Vertical wheel gestures still scroll the page.
      element.addEventListener('wheel', event => {
        if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
        event.preventDefault();
        const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? lane.stride : 1;
        render(lane, lane.position + event.deltaX * units);
      }, {passive:false});
    }

    wall.setAttribute('data-wall-ready', 'true');
    controls.hidden = false;
    measure();
    if ('IntersectionObserver' in window) {
      const visibility = new IntersectionObserver(([entry]) => {
        nearViewport = entry.isIntersecting;
        if (nearViewport) primePhotos();
        syncPlayback();
      }, {rootMargin:'200px 0px'});
      visibility.observe(wall);
    } else primePhotos();
    if ('ResizeObserver' in window) {
      const sizes = new ResizeObserver(queueMeasure);
      for (const lane of lanes) { sizes.observe(lane.element); sizes.observe(lane.original); }
    } else window.addEventListener('resize', queueMeasure);
    const onPreference = () => {
      if (motion.matches) { playing = false; syncPlayback(); }
    };
    if (motion.addEventListener) motion.addEventListener('change', onPreference);
    else motion.addListener(onPreference);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && drag) {
        drag.element.removeAttribute('data-wall-dragging');
        drag = null;
      }
      syncPlayback();
    });
    window.addEventListener('pageshow', queueMeasure);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startPhotoWall, {once:true});
  else startPhotoWall();
})();
