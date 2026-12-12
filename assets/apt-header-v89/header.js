(() => {
  "use strict";

  const origin = "https://www.aptredlight.com";
  const logo = "/assets/apt-home-h1-h6/media/aptredlight-logo.png";
  const quote = "/#rfq-contact";
  const languages = [["en", "English", "/"], ["zh-CN", "简体中文", "/zh-CN/"], ["de", "Deutsch", "/de/"], ["fr", "Français", "/fr/"], ["es", "Español", "/es/"], ["pt", "Português", "/pt/"], ["it", "Italiano", "/it/"], ["ru", "Русский", "/ru/"], ["ko", "한국어", "/ko/"], ["ar", "العربية", "/ar/"], ["ja", "日本語", "/ja/"], ["sv", "Svenska", "/sv/"], ["pl", "Polski", "/pl/"], ["hu", "Magyar", "/hu/"], ["cs", "Čeština", "/cs/"], ["da", "Dansk", "/da/"], ["zh-TW", "繁體中文", "/zh-TW/"], ["nl", "Nederlands", "/nl/"], ["fi", "Suomi", "/fi/"], ["ga", "Gaeilge", "/ga/"]];
  const menus = [
    ["Products", [
      ["Product categories", "/#product-categories"], ["Product library", "/product-library.html"],
      ["Red Light Therapy Panels", "/solutions/red-light-panels-oem.html"],
      ["Wearable & Flexible Devices", "/solutions/flexible-mat-oem.html"],
      ["LED Beauty Masks", "/solutions/led-mask-oem.html"], ["Red Therapy Beds", "/products/red-light-therapy-bed.html"]
    ]],
    ["Customized", [
      ["OEM / ODM Manufacturing", "/oem-odm.html"], ["Custom Wavelengths & Spectrum", "/oem-project-studio.html#wavelength-explorer"],
      ["Industrial Design & Configuration", "/oem-project-studio.html#configure"], ["One-stop Service", "/#h06"]
    ]],
    ["Solution", [
      ["All Solutions", "/solutions/"], ["Sports & Athletic Training", "/cms/solution/athletic-team-training/"],
      ["Beauty & Skin Care", "/cms/solution/beauty-skin-care/"], ["Wellness, Sauna & Spa", "/cms/solution/spa-sauna/"]
    ]],
    ["About Us", [
      ["About APTREDLIGHT", "/company.html"], ["Factory & Manufacturing", "/#h03"],
      ["Testing & Certifications", "/certificates.html"], ["Quality Control", "/quality-verification.html"]
    ]],
    ["Blog", [
      ["Blog", "/blog/"], ["Engineering & Testing", "/blog/factory-irradiance-testing/"],
      ["OEM / ODM Buyer Guides", "/guides/"]
    ]]
  ];
  const shapes = {
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.72l.46 2.84a2 2 0 0 1-.57 1.77L8.6 10.72a16 16 0 0 0 4.67 4.67l1.39-1.39a2 2 0 0 1 1.77-.57l3.83.68A2 2 0 0 1 22 16.92z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>',
    globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>'
  };
  const icon = (name, size = "sm") => '<svg class="apt-icon-' + size + '" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + shapes[name] + "</svg>";
  const caret = '<span class="apt-caret" aria-hidden="true">▾</span>';
  const label = value => value.replaceAll("&", "&amp;");
  const link = ([title, url]) => '<a href="' + url + '">' + label(title) + "</a>";
  function group([name, items]) {
    const id = "apt-header-" + name.toLowerCase().replaceAll(" ", "-");
    return '<li class="apt-nav-item has-dropdown" data-apt-group><button type="button" class="apt-nav-link" data-apt-disclosure aria-expanded="false" aria-controls="' + id + '">' +
      name.toUpperCase() + " " + caret + '</button><div class="apt-dropdown" id="' + id + '" hidden>' + items.map(link).join("") + "</div></li>";
  }
  function renderHeader() {
    const languageItems = languages.map(([code, name, path]) => '<a data-apt-language="' + code + '" lang="' + code + '" href="' + path + '">' + name + "</a>").join("");
    return `<header class="apt-header" id="aptSiteHeader" lang="en">
      <div class="apt-topbar"><div class="apt-topbar-inner">
        <div class="apt-topbar-left">Red Light Therapy OEM/ODM Manufacturer</div>
        <div class="apt-topbar-center"><span>Official Site Only:</span> <a href="${origin}/" class="apt-topbar-domain">www.aptredlight.com</a> <span class="apt-topbar-sep" aria-hidden="true">|</span> <span class="apt-topbar-warning">Beware of Counterfeits</span></div>
        <div class="apt-topbar-right">
          <a href="tel:+8618823435519" class="apt-topbar-link" aria-label="Phone +86 188 2343 5519">${icon("phone")}<span>+86 188 2343 5519</span></a>
          <a href="mailto:hello@aptredlight.com" class="apt-topbar-link" aria-label="Email hello@aptredlight.com">${icon("mail")}<span>hello@aptredlight.com</span></a>
        </div>
      </div></div>
      <div class="apt-mainbar"><div class="apt-mainbar-inner">
        <a href="/" class="apt-brand" aria-label="APTREDLIGHT Home"><img src="${logo}" width="1272" height="193" class="apt-brand-logo" alt="APTREDLIGHT"></a>
        <nav class="apt-nav" id="aptMainNav" aria-label="Primary navigation"><ul class="apt-nav-list">
          <li class="apt-nav-item"><a href="/" class="apt-nav-link" data-apt-home>HOME</a></li>
          ${menus.map(group).join("")}
          <li class="apt-nav-item"><a href="${quote}" class="apt-nav-link" data-apt-quote>CONTACT US</a></li>
        </ul></nav>
        <div class="apt-actions">
          <div class="apt-lang-switch" data-apt-group>
            <button type="button" class="apt-lang-btn" id="aptLangBtn" aria-label="Choose language" data-apt-disclosure aria-expanded="false" aria-controls="aptLangMenu"><span class="apt-lang-flag" aria-hidden="true">${icon("globe")}</span><span data-apt-lang-label>English</span> ${caret}</button>
            <div class="apt-lang-menu" id="aptLangMenu" hidden>${languageItems}</div>
          </div>
          <button type="button" class="apt-icon-btn" id="aptSearchBtn" aria-label="Search site" aria-expanded="false" aria-controls="aptSearchDrawer">${icon("search", "md")}</button>
          <a href="${quote}" class="apt-cta-btn" data-apt-quote>GET A QUOTE</a>
          <button type="button" class="apt-mobile-toggle" id="aptMobileToggle" aria-label="Open navigation" aria-expanded="false" aria-controls="aptMainNav"><span></span><span></span><span></span></button>
        </div>
      </div>
      <div class="apt-search-drawer" id="aptSearchDrawer" hidden><form class="apt-search-form" role="search" action="${origin}/cms/" method="get">
        <input type="search" name="s" required class="apt-search-input" maxlength="180" placeholder="Search products, wavelengths or OEM/ODM…" aria-label="Search APTREDLIGHT">
        <button type="submit" class="apt-search-submit">Search</button>
      </form></div></div>
      <noscript><nav aria-label="Site links"><a href="/">Home</a> · <a href="/product-library.html">Products</a> · <a href="/oem-odm.html">Customized</a> · <a href="/solutions/">Solutions</a> · <a href="/company.html">About</a> · <a href="/blog/">Blog</a> · <a href="${quote}">Contact</a></nav></noscript>
    </header>`;
  }

  // The release script can pre-render the same markup for static and WordPress pages.
  if (typeof document === "undefined") {
    if (typeof module !== "undefined") module.exports = {renderHeader};
    return;
  }
  const init = () => {
    const slot = document.getElementById("apt-global-header");
    if (!slot || slot.dataset.aptHeaderReady) return;
    if (!slot.querySelector("#aptSiteHeader")) slot.innerHTML = renderHeader();
    const header = slot.querySelector("#aptSiteHeader");
    const nav = header.querySelector("#aptMainNav");
    const mobileButton = header.querySelector("#aptMobileToggle");
    const searchButton = header.querySelector("#aptSearchBtn");
    const searchDrawer = header.querySelector("#aptSearchDrawer");
    const mobile = matchMedia("(max-width: 1180px)");
    const hover = matchMedia("(hover: hover) and (pointer: fine)");
    let disclosure = null;
    let openedByHover = false;
    let leaveTimer;

    const panelFor = button => header.querySelector("#" + button.getAttribute("aria-controls"));
    function closeDisclosure(restore = false) {
      clearTimeout(leaveTimer);
      if (!disclosure) return;
      const trigger = disclosure;
      disclosure = null;
      openedByHover = false;
      trigger.setAttribute("aria-expanded", "false");
      trigger.closest("[data-apt-group]").classList.remove("is-open");
      const panel = panelFor(trigger);
      panel.classList.remove("is-open");
      panel.hidden = true;
      if (restore) trigger.focus();
    }
    function setSearch(open, restore = false) {
      searchDrawer.hidden = !open;
      searchDrawer.classList.toggle("is-open", open);
      searchButton.setAttribute("aria-expanded", String(open));
      if (open) searchDrawer.querySelector("input").focus();
      else if (restore) searchButton.focus();
    }
    function setMobile(open, restore = false) {
      // The CSS breakpoint controls visibility; only the open state is interactive.
      nav.classList.toggle("is-open", open);
      mobileButton.classList.toggle("is-open", open);
      mobileButton.setAttribute("aria-expanded", String(open));
      mobileButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      if (restore) mobileButton.focus();
    }
    function show(trigger, fromHover = false) {
      clearTimeout(leaveTimer);
      if (disclosure === trigger) return;
      closeDisclosure();
      setSearch(false);
      if (!nav.contains(trigger) && mobile.matches) setMobile(false);
      disclosure = trigger;
      openedByHover = fromHover;
      trigger.setAttribute("aria-expanded", "true");
      trigger.closest("[data-apt-group]").classList.add("is-open");
      const panel = panelFor(trigger);
      panel.hidden = false;
      panel.classList.add("is-open");
    }
    for (const trigger of header.querySelectorAll("[data-apt-disclosure]")) {
      const group = trigger.closest("[data-apt-group]");
      trigger.addEventListener("click", event => {
        // A pointer-entered desktop menu is already open; its first click should keep it usable.
        if (disclosure === trigger && event.detail > 0 && openedByHover) openedByHover = false;
        else if (disclosure === trigger) closeDisclosure();
        else show(trigger);
      });
      group.addEventListener("pointerenter", event => {
        if (event.pointerType === "mouse" && hover.matches && !mobile.matches) show(trigger, true);
      });
      group.addEventListener("pointerleave", () => {
        if (hover.matches && !mobile.matches) {
          clearTimeout(leaveTimer);
          leaveTimer = setTimeout(() => {
            if (disclosure === trigger && !group.contains(document.activeElement)) closeDisclosure();
          }, 160);
        }
      });
      group.addEventListener("focusout", event => {
        if (disclosure === trigger && event.relatedTarget && !group.contains(event.relatedTarget)) closeDisclosure();
      });
      group.addEventListener("keydown", event => {
        if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
        if ((event.key === "Home" || event.key === "End") && disclosure !== trigger) return;
        event.preventDefault();
        show(trigger);
        const items = [...panelFor(trigger).querySelectorAll("a[href]")];
        const index = items.indexOf(document.activeElement);
        const last = items.length - 1;
        let next = 0;
        if (event.key === "End" || (index < 0 && event.key === "ArrowUp")) next = last;
        else if (index >= 0 && event.key === "ArrowUp") next = (index + last) % items.length;
        else if (index >= 0 && event.key === "ArrowDown") next = (index + 1) % items.length;
        items[next].focus();
      });
    }
    mobileButton.addEventListener("click", () => {
      const open = mobileButton.getAttribute("aria-expanded") !== "true";
      closeDisclosure();
      setSearch(false);
      setMobile(open);
      if (open) nav.querySelector("a[href]").focus({preventScroll:true});
    });
    searchButton.addEventListener("click", () => {
      const open = searchDrawer.hidden;
      closeDisclosure();
      setMobile(false);
      setSearch(open);
    });
    const reset = () => { closeDisclosure(); setSearch(false); setMobile(false); };
    if (mobile.addEventListener) mobile.addEventListener("change", reset);
    else mobile.addListener(reset);
    reset();

    document.addEventListener("pointerdown", event => {
      if (!header.contains(event.target)) reset();
      else if (disclosure && !disclosure.closest("[data-apt-group]").contains(event.target)) closeDisclosure();
    });
    document.addEventListener("focusin", event => { if (!header.contains(event.target)) reset(); });
    header.addEventListener("keydown", event => {
      if (event.key !== "Escape") return;
      if (disclosure) closeDisclosure(true);
      else if (!searchDrawer.hidden) setSearch(false, true);
      else if (nav.classList.contains("is-open")) setMobile(false, true);
      else return;
      event.preventDefault();
    });

    const home = !!document.querySelector(".aptref-home, .apt-international");
    const languageButton = header.querySelector('#aptLangBtn');
    const languageMenu = header.querySelector('#aptLangMenu');
    const pageLocale = document.documentElement.lang.toLowerCase();
    const activeLanguage = languages.find(([tag]) => tag.toLowerCase()===pageLocale)?.[0]
      || languages.find(([tag]) => tag===pageLocale.split('-')[0])?.[0] || 'en';
    const routes = new Map();
    for (const [code,name,base] of languages) {
      // WordPress can still render an older header. Upgrade it without duplicating entries.
      let choice=languageMenu.querySelector('[data-apt-language="'+code+'"]');
      if(!choice){
        choice=document.createElement('a');choice.lang=code;choice.dataset.aptLanguage=code;
        choice.textContent=name;languageMenu.append(choice);
      }
      choice.hreflang=code;
      choice.dir='auto';
      choice.removeAttribute('aria-current');
      const alternate=document.head.querySelector('link[rel~="alternate"][hreflang="'+code+'" i]');
      let route=base;
      if(/^\/cms\//.test(location.pathname) && ["/cms/about-us/","/cms/certificate/","/cms/company-history/","/cms/customized/distribution/","/cms/customized/jdm/","/cms/customized/odm/","/cms/customized/oem/","/cms/customized/private-label/","/cms/customized/technology-customization/","/cms/customized/","/cms/exhibition/","/cms/factory/","/cms/homepage-factory-video-library/","/cms/product-center/apt-3050-ultra/","/cms/product-center/apt-a13/","/cms/product-center/apt-masks/","/cms/product-center/apt-t1260/","/cms/product-center/apt-t300/","/cms/solution/athletic-team-training/","/cms/solution/beauty-skin-care/","/cms/solution/commercial-leisure/","/cms/solution/gyms-fitness/","/cms/solution/pet-hospitals-clinics-grooming/","/cms/solution/physiotherapy-rehabilitation/","/cms/solution/spa-sauna/","/cms/solution/wellness-centers/","/cms/solution/yoga-pilates/","/cms/solution/","/cms/video/"].includes(location.pathname))route=base+location.pathname.slice(1);
      const prior=choice.getAttribute('href')||'';
      if(/^\/(?:[a-z]{2}(?:-[A-Z]{2})?\/)?products\/[a-z0-9-]+\.html$/.test(prior))route=prior;
      if(alternate){
        const u=new URL(alternate.href,location.href);
        if([origin,location.origin].includes(u.origin)&&!u.pathname.startsWith('//'))route=u.pathname;
      }
      routes.set(choice,route);
      if(code===activeLanguage){
        choice.setAttribute('aria-current','true');
        header.querySelector('[data-apt-lang-label]').textContent=name;
        languageButton.dataset.short=code==='zh-CN'?'简':code==='zh-TW'?'繁':code.toUpperCase();
        languageButton.setAttribute('aria-label',languageButton.getAttribute('aria-label')+' · '+name);
      }
    }
    const refreshChoices=()=>{
      for(const [choice,route] of routes){
        const fragment=location.hash;
        const related=route.includes('/products/') || home || !!document.head.querySelector('link[hreflang="x-default"]') || location.pathname.startsWith("/cms/");
        const product=location.pathname.match(/\/products\/(3050-ultra|t300|a13|smart-voice-mask)\.html$/)?.[1];
        const hash=product && !related ? '#'+product : related || ['#get-quote','#rfq-contact','#product-categories','#h03'].includes(fragment)?fragment:'';
        choice.setAttribute('href',route+location.search+hash);
      }
    };
    refreshChoices();
    window.addEventListener('hashchange',refreshChoices);
    window.addEventListener('popstate',refreshChoices);
    languageMenu.addEventListener('click',event=>{
      const tag=event.target.closest('[data-apt-language]')?.dataset.aptLanguage;
      if(!tag || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return;
      try{localStorage.setItem('apt_quote_locale_v1',tag);}catch{}
    });
    window.openAptLangMenu=()=>{show(languageButton);languageMenu.querySelector('[aria-current]')?.focus({preventScroll:true});};
    if (home || location.pathname === "/") {
      const homeLink = header.querySelector("[data-apt-home]");
      homeLink.classList.add("is-active");
      homeLink.setAttribute("aria-current", "page");
    } else {
      for (const a of nav.querySelectorAll(".apt-dropdown a[href]")) {
        if (new URL(a.href).pathname === location.pathname && !new URL(a.href).hash) {
          a.setAttribute("aria-current", "page");
          a.closest("[data-apt-group]").querySelector("button").classList.add("is-active");
        }
      }
    }
    function openMobileInquiry() {
      if (home && location.hash === "#rfq-contact" && matchMedia("(max-width: 800px)").matches) {
        const opener = document.querySelector("#h11 .aptref-mobile-open");
        if (opener && !document.querySelector(".aptref-contact-dialog[open]")) opener.click();
      }
    }
    header.addEventListener("click", event => {
      const a = event.target.closest("a");
      if (!a || !header.contains(a) || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      reset();
      if (home && a.hasAttribute("data-apt-quote")) requestAnimationFrame(openMobileInquiry);
    });
    // Cross-page RFQs arrive by anchor; the existing form manages its own mobile dialog and lead submission.
    window.addEventListener("hashchange", openMobileInquiry);
    if (home) window.addEventListener("load", openMobileInquiry, {once:true});
    slot.dataset.aptHeaderReady = "true";
    document.documentElement.classList.add("apt-global-header-ready");
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, {once: true});
  else init();
})();

// Shared quote form on public pages, including the CMS header. The original
// inline form and its anchors remain available if this script cannot load.
(() => {
  if (typeof document==='undefined' || !document.currentScript?.src || window.aptQuoteInstalled || document.querySelector('script[data-apt-quote-loader]')) return;
  const script=document.createElement('script');
  script.dataset.aptQuoteLoader='1';
  script.src=new URL('quote.v107.js',document.currentScript.src).href;if(location.pathname==='/products/t300.html')script.src+='?pc=2';
  document.head.appendChild(script);
})();
