function transform(markup, relative, headerTemplate) {
  if (typeof markup !== 'string' || typeof relative !== 'string' || typeof headerTemplate !== 'string') {
    throw new TypeError('Expected HTML, a dist-relative page path, and the shared header HTML');
  }
  const path = relative.replace(/^\/+/, '');
  const template = headerTemplate.trim();
  if (!template) throw new Error('Missing shared header template');
  const excluded = /^(?:(?:admin|cms|server)\/|(?:de|es|fr|zh-CN)\/index\.html$|(?:catalog|quality-process|rfq)\.html$|products\/(?:t300-ultra|a13-pro|mask|mat)\.html$)/;
  if (excluded.test(path)) return markup;
  const assets = '/assets/apt-header-v89/';
  const resources = '<link rel="stylesheet" href="' + assets + 'header.css"><script defer src="' + assets + 'header.js"></script>';
  const homeAnchors = '<span id="h01" aria-hidden="true"></span><span id="apt-home" aria-hidden="true"></span>';
  const voidElements = new Set('area base br col embed hr img input link meta param source track wbr'.split(' '));
  const rawElements = new Set(['script', 'style', 'textarea', 'title', 'xmp', 'iframe', 'noembed', 'noframes']);
  const stack = [];
  const edits = [];
  let pos = 0, headClose = null, bodyOpen = null, afterSkip = null, seenMain = false;
  function closeFrame(frame, end) {
    if (!frame.role) return;
    if (frame.role === 'skip') { afterSkip = end; return; }
    let replacement = '';
    if (frame.role === 'home') replacement = homeAnchors;
    if (frame.role === 'privacy') {
      const nav = markup.slice(frame.start, end).match(/<nav\b[^>]*>[\s\S]*?<\/nav\s*>/i);
      if (!nav) throw new Error(path + ': missing app privacy language selector');
      replacement = nav[0].replace(/^<nav/i, '<nav aria-label="Policy language" style="max-width:820px;margin:0 auto;padding:16px 24px 0"');
    }
    edits.push([frame.start, end, replacement]);
  }
  // Match complete tags, including literal ">" inside quoted attributes.
  const tag = /<(\/?)([A-Za-z][\w:.-]*)(?=[\s/>])(?:[^"'<>]|"[^"]*"|'[^']*')*>/y;
  const attr = /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  while (pos < markup.length) {
    const parent = stack[stack.length - 1];
    if (parent && rawElements.has(parent.tag)) {
      const closeTag = new RegExp('</' + parent.tag + '(?=[\\s>])', 'ig');
      closeTag.lastIndex = pos;
      const closeMatch = closeTag.exec(markup);
      if (!closeMatch) break;
      pos = closeMatch.index;
    }
    const start = markup.indexOf('<', pos);
    if (start === -1) break;
    if (markup.startsWith('<!--', start)) {
      const end = markup.indexOf('-->', start + 4);
      pos = end === -1 ? markup.length : end + 3;
      continue;
    }
    if (markup.startsWith('<![CDATA[', start)) {
      const end = markup.indexOf(']]>', start + 9);
      pos = end === -1 ? markup.length : end + 3;
      continue;
    }
    if (markup.startsWith('<!', start) || markup.startsWith('<?', start)) {
      const end = markup.indexOf('>', start + 2);
      pos = end === -1 ? markup.length : end + 1;
      continue;
    }
    tag.lastIndex = start;
    const match = tag.exec(markup);
    if (!match) { pos = start + 1; continue; }
    const name = match[2].toLowerCase();
    pos = tag.lastIndex;
    if (match[1]) {
      if (name === 'head') headClose = start;
      if (voidElements.has(name)) continue;
      let n = stack.length - 1;
      while (n >= 0 && stack[n].tag !== name) n--;
      if (n >= 0) { closeFrame(stack[n], pos); stack.length = n; }
      continue;
    }
    const a = Object.create(null);
    const raw = match[0].slice(1 + match[2].length, -1).replace(/\/\s*$/, '');
    attr.lastIndex = 0;
    let item;
    while ((item = attr.exec(raw))) a[item[1].toLowerCase()] = item[2] ?? item[3] ?? item[4] ?? '';
    if (name === 'meta' && (a['http-equiv'] || '').toLowerCase() === 'refresh') return markup;
    if (name === 'body') bodyOpen = pos;
    if (name === 'main') seenMain = true;
    const directBody = parent && parent.tag === 'body';
    const classes = (a.class || '').split(/\s+/);
    let role;
    if ((name === 'link' && a.href === assets + 'header.css') ||
        (name === 'script' && a.src === assets + 'header.js')) role = 'remove';
    else if (name === 'a' && directBody && (classes.includes('skip') || classes.includes('skip-link'))) role = 'skip';
    else if (name === 'div' && directBody && (a.id === 'apt-global-header' || classes.includes('global-bar'))) role = 'remove';
    else if (name === 'header' && directBody && !seenMain) role = path === 'app-privacy/index.html' ? 'privacy' : 'remove';
    else if (name === 'header' && path === 'oem-project-studio.html' && Object.hasOwn(a, 'data-header')) role = 'remove';
    else if (name === 'figure' && path === 'index.html' && a.id === 'h01' && classes.includes('aptref-h01')) role = 'home';
    const frame = { tag: name, start, role };
    if (voidElements.has(name) || /\/\s*>$/.test(match[0])) closeFrame(frame, pos);
    else stack.push(frame);
  }
  if (headClose == null || bodyOpen == null) throw new Error(path + ': missing complete head/body');
  edits.push([headClose, headClose, resources]);
  const slotStart = afterSkip ?? bodyOpen;
  edits.push([slotStart, slotStart, '<div id="apt-global-header">' + template + '</div>']);
  edits.sort((a, b) => b[0] - a[0] || b[1] - a[1]);
  for (const [start, end, replacement] of edits) {
    markup = markup.slice(0, start) + replacement + markup.slice(end);
  }
  return markup;
}

if (typeof module !== 'undefined' && module.exports) module.exports = transform;
