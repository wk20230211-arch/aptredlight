/* APTREDLIGHT homepage | progressively enhanced, independent of WordPress plugins. */
(() => {
  'use strict';

  function start() {
    const root = document.getElementById('apt-home');
    if (!root || root.classList.contains('apt-js')) return;

    const header = root.querySelector('[data-header]');
    const menu = root.querySelector('#apt-nav');
    const menuButton = root.querySelector('#apt-menu-toggle');
    const languages = root.querySelector('[data-languages]');
    const languageLabel = root.querySelector('[data-current-lang]');
    const narrow = window.matchMedia('(max-width: 940px)');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = navigator.connection;
    const hero = root.querySelector('[data-hero-video]');
    const heroButton = root.querySelector('[data-hero-toggle]');
    const heroLabel = heroButton?.querySelector('[data-hero-label]');
    const filmDialog = root.querySelector('[data-film-dialog]');
    const film = filmDialog?.querySelector('[data-factory-video]');
    const filmError = filmDialog?.querySelector('[data-film-error]');
    let language = 'en';
    let filmOpener = null;
    let heroPausedByUser = false;
    let heroIsPlaying = false;
    let resumeHeroAfterFilm = false;

    function syncHeroButton() {
      if (!heroButton) return;
      const chinese = language === 'zh-CN';
      heroButton.dataset.playing = String(heroIsPlaying);
      heroButton.setAttribute('aria-label', heroIsPlaying
        ? (chinese ? '暂停背景视频' : 'Pause background film')
        : (chinese ? '播放背景视频' : 'Play background film'));
      if (heroLabel) {
        heroLabel.textContent = heroIsPlaying ? (chinese ? '暂停' : 'Pause') : (chinese ? '播放' : 'Play');
      }
    }

    // Translate leaf text and attributes only, preserving links, SVG and formatting.
    const localized = [];
    for (const [selector, attribute, key] of [
      ['[data-zh]', null, 'zh'],
      ['[data-zh-label]', 'aria-label', 'zhLabel'],
      ['[data-zh-alt]', 'alt', 'zhAlt']
    ]) {
      root.querySelectorAll(selector).forEach(node => {
        localized.push({ node, attribute, english: attribute ? node.getAttribute(attribute) : node.textContent, chinese: node.dataset[key] });
      });
    }

    function setLanguage(value) {
      language = value === 'zh-CN' ? 'zh-CN' : 'en';
      root.lang = language;
      if (document.documentElement.hasAttribute('data-apt-document')) document.documentElement.lang = language;
      for (const { node, attribute, english, chinese } of localized) {
        const value = language === 'en' ? english : chinese;
        if (!attribute) node.textContent = value;
        else if (value === null) node.removeAttribute(attribute);
        else node.setAttribute(attribute, value);
      }
      if (languageLabel) languageLabel.textContent = language === 'en' ? 'EN' : '简中';
      languages?.querySelectorAll('[data-set-lang]').forEach(option => {
        option.setAttribute('aria-pressed', String(option.dataset.setLang === language));
      });
      syncHeroButton();
    }

    function closeLanguages(returnFocus = false) {
      if (!languages?.open) return;
      languages.open = false;
      if (returnFocus) languages.querySelector('summary')?.focus();
    }

    function setMenu(open, returnFocus = false) {
      root.classList.toggle('apt-nav-open', open);
      menuButton?.setAttribute('aria-expanded', String(open));
      if (!open && returnFocus) menuButton?.focus();
    }

    menuButton?.addEventListener('click', () => {
      closeLanguages();
      setMenu(!root.classList.contains('apt-nav-open'));
    });
    menu?.addEventListener('click', event => {
      if (event.target.closest('a[href]')) setMenu(false);
    });
    languages?.addEventListener('click', event => {
      const option = event.target.closest('[data-set-lang]');
      if (!option) return;
      setLanguage(option.dataset.setLang);
      try { localStorage.setItem('aptredlight.home.language', language); } catch { /* Storage can be disabled. */ }
      closeLanguages(true);
    });
    languages?.addEventListener('toggle', () => {
      if (languages.open && !menu?.contains(languages)) setMenu(false);
    });
    function outsideHeader(event) {
      if (languages?.open && !languages.contains(event.target)) closeLanguages();
      if (root.classList.contains('apt-nav-open') && !header?.contains(event.target)) setMenu(false);
    }
    document.addEventListener('click', outsideHeader);
    document.addEventListener('focusin', outsideHeader);
    root.addEventListener('keydown', event => {
      if (event.defaultPrevented || event.key !== 'Escape' || filmDialog?.open) return;
      if (languages?.open) closeLanguages(true);
      else if (root.classList.contains('apt-nav-open')) setMenu(false, true);
      else return;
      event.preventDefault();
    });

    function watchQuery(query, listener) {
      if (query.addEventListener) query.addEventListener('change', listener);
      else query.addListener(listener);
    }
    watchQuery(narrow, () => {
      closeLanguages(languages?.contains(document.activeElement));
      setMenu(false, narrow.matches && menu?.contains(document.activeElement));
    });

    function preferStatic() {
      return reduceMotion.matches || connection?.saveData === true;
    }
    function playHero() {
      if (!hero || filmDialog?.open) return;
      if (!hero.getAttribute('src') || hero.error) {
        const mobile = window.matchMedia('(max-width: 640px)').matches;
        const source = (mobile && hero.dataset.mobileSrc) || hero.dataset.src;
        if (!source) return;
        hero.src = source;
      }
      // Browser autoplay policies can decline even muted video. The poster and Play button remain.
      const playback = hero.play();
      playback?.catch(() => {
        if (hero.paused) {
          heroIsPlaying = false;
          syncHeroButton();
        }
      });
    }
    if (hero && heroButton) {
      hero.muted = true;
      hero.addEventListener('playing', () => {
        heroIsPlaying = true;
        hero.dataset.ready = 'true';
        syncHeroButton();
      });
      for (const type of ['pause', 'ended', 'error', 'emptied']) {
        hero.addEventListener(type, () => {
          if (type === 'error' || type === 'emptied') delete hero.dataset.ready;
          heroIsPlaying = false;
          syncHeroButton();
        });
      }
      heroButton.addEventListener('click', () => {
        if (heroIsPlaying) {
          heroPausedByUser = true;
          hero.pause();
        } else {
          heroPausedByUser = false;
          playHero();
        }
      });
      const respectPreference = () => {
        if (preferStatic()) {
          hero.pause();
          if (hero.hasAttribute('src')) {
            hero.removeAttribute('src');
            hero.load();
          }
        } else if (!heroPausedByUser && !document.hidden) {
          playHero();
        }
      };
      watchQuery(reduceMotion, respectPreference);
      connection?.addEventListener?.('change', respectPreference);
      // The HTML has no video source. Reduced-motion and data-saving visitors only fetch the poster.
      if (!preferStatic()) playHero();
    }

    if (film && filmDialog && typeof filmDialog.showModal === 'function') {
      root.querySelectorAll('[data-watch-film]').forEach(link => {
        link.addEventListener('click', event => {
          if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          if (filmDialog.open) return;
          event.preventDefault();
          filmOpener = link;
          resumeHeroAfterFilm = Boolean(hero && !hero.paused && !heroPausedByUser);
          if (filmError) filmError.hidden = true;
          filmDialog.showModal();
          hero?.pause();
          if (film.dataset.cover) film.poster = film.dataset.cover;
          film.querySelectorAll('track[data-track-src]').forEach(track => {
            if (!track.getAttribute('src')) track.src = track.dataset.trackSrc;
            track.track.mode = track.srclang === language ? 'showing' : 'disabled';
          });
          film.src = link.href;
          const playback = film.play();
          playback?.catch(() => { /* Native controls and the direct film link stay available. */ });
        });
      });
      filmDialog.querySelector('[data-close-film]')?.addEventListener('click', () => filmDialog.close());
      filmDialog.addEventListener('click', event => {
        if (event.target !== filmDialog) return;
        const bounds = filmDialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) filmDialog.close();
      });
      film.addEventListener('error', () => {
        if (filmDialog.open && filmError) filmError.hidden = false;
      });
      filmDialog.addEventListener('close', () => {
        if (filmDialog.open) return;
        film.pause();
        film.removeAttribute('src');
        film.load();
        filmOpener?.focus({ preventScroll: true });
        if (resumeHeroAfterFilm && !heroPausedByUser && !preferStatic() && !document.hidden) playHero();
        resumeHeroAfterFilm = false;
      });
    }

    let savedLanguage = 'en';
    try { savedLanguage = localStorage.getItem('aptredlight.home.language') || 'en'; } catch { /* Optional preference. */ }
    setLanguage(root.hasAttribute('data-production-home') ? 'en' : savedLanguage);
    setMenu(false);
    root.classList.add('apt-js');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();


/* H3 */
/* Product filters and a two-platform comparison. All products and table
   columns are available when scripting is disabled. */
(() => {
  'use strict';
  function startCatalog() {
    const section = document.querySelector('#apt-home #product-platforms');
    if (!section) return;
    const filters = section.querySelector('.h3-filters');
    const buttons = [...filters.querySelectorAll('button')];
    const cards = [...section.querySelectorAll('[data-h3-groups]')];
    const status = section.querySelector('[data-h3-status]');
    const left = section.querySelector('[data-h3-pick="left"]');
    const right = section.querySelector('[data-h3-pick="right"]');
    const rows = [...section.querySelectorAll('table tr')];

    function selectCategory(button, announce) {
      const filter = button.dataset.h3Filter;
      let count = 0;
      cards.forEach(card => {
        const show = filter === 'all' || card.dataset.h3Groups.split(' ').includes(filter);
        card.hidden = !show;
        if (show) count++;
      });
      buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
      if (announce) {
        const chinese = section.closest('[lang]')?.lang.toLowerCase().startsWith('zh');
        status.textContent = chinese ? '已显示 ' + count + ' 个平台' : count + (count === 1 ? ' platform shown' : ' platforms shown');
      }
    }
    function updateComparison() {
      for (const [select, other] of [[left, right], [right, left]]) {
        for (const option of select.options) option.disabled = option.value === other.value;
      }
      for (const row of rows) {
        const cells = [...row.querySelectorAll('[data-h3-id]')];
        cells.forEach(cell => {
          cell.hidden = cell.dataset.h3Id !== left.value && cell.dataset.h3Id !== right.value;
        });
        for (const id of [left.value, right.value]) {
          const cell = cells.find(item => item.dataset.h3Id === id);
          if (cell) row.append(cell);
        }
      }
    }

    buttons.forEach(button => button.addEventListener('click', () => selectCategory(button, true)));
    left.addEventListener('change', updateComparison);
    right.addEventListener('change', updateComparison);
    selectCategory(buttons[0], false);
    updateComparison();
    filters.hidden = false;
    section.querySelector('.h3-selects').hidden = false;
    section.classList.add('h3-enhanced');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startCatalog, {once: true});
  else startCatalog();
})();



/* H4 */
/* Native radio controls expose every selection even without JavaScript. Announce
   the engineering check on a change without moving keyboard focus to the detail. */
(() => {
  'use strict';

  function initWavelengths() {
    const explorer = document.querySelector('#apt-home #wavelength-explorer');
    if (!explorer) return;
    const announcement = explorer.querySelector('[data-wave-announcement]');
    explorer.addEventListener('change', event => {
      const input = event.target;
      if (!input.matches('.apt-wave-radio:checked')) return;
      const record = explorer.querySelector('[data-wave-value="' + input.value + '"]');
      if (!record || !announcement) return;
      const verification = record.querySelector('.apt-wave-detail > div:last-child');
      announcement.textContent = verification.querySelector('dt').textContent + '. ' +
        verification.querySelector('dd').textContent;
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initWavelengths, { once: true });
  else initWavelengths();
})();



/* H6 */
(() => {
  'use strict';
  function initScenes() {
    const region = document.querySelector('#apt-home #industry-application-planning');
    if (!region || region.dataset.sceneReady) return;
    const list = region.querySelector('.apt-scene-list');
    const cards = Array.from(list.children);
    const prev = region.querySelector('[data-scene-prev]');
    const next = region.querySelector('[data-scene-next]');
    const auto = region.querySelector('[data-scene-auto]');
    const counter = region.querySelector('[data-scene-counter]');
    const announce = region.querySelector('[data-scene-announce]');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let playing = false;
    let onScreen = !('IntersectionObserver' in window);
    let timer;
    let settle;
    let desiredIndex = null;

    function layout() {
      const columns = Math.min(cards.length, Number(getComputedStyle(list).getPropertyValue('--scene-columns')) || 1);
      const step = cards.length > 1 ? cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left : 1;
      const last = cards.length - columns;
      const first = Math.max(0, Math.min(last, Math.round(list.scrollLeft / (step || 1))));
      return { columns, step, last, first };
    }

    function update(announceNow = false) {
      const {first, columns, last} = layout();
      const range = columns === 1 ? String(first + 1) : (first + 1) + '–' + (first + columns);
      counter.textContent = range + ' / ' + cards.length;
      prev.setAttribute('aria-disabled', String(first === 0));
      next.setAttribute('aria-disabled', String(first === last));
      if (announceNow && !playing) {
        const zh = region.closest('#apt-home').lang.startsWith('zh');
        announce.textContent = zh ? '显示第 ' + range + ' 项，共 ' + cards.length + ' 项。'
          : 'Showing ' + range + ' of ' + cards.length + ' applications.';
      }
    }

    function scrollToCard(index, instant = false) {
      const { last, step } = layout();
      desiredIndex = Math.max(0, Math.min(last, index));
      list.scrollTo({ left: desiredIndex * step, behavior: instant || reduce.matches ? 'auto' : 'smooth' });
    }

    function schedule() {
      window.clearTimeout(timer);
      if (!playing || !onScreen || document.hidden) return;
      timer = window.setTimeout(() => {
        const {first, last} = layout();
        scrollToCard(first === last ? 0 : first + 1, first === last);
        schedule();
      }, 7000);
    }

    function setPlaying(enabled) {
      playing = enabled;
      auto.querySelector('[data-scene-play]').hidden = enabled;
      auto.querySelector('[data-scene-pause]').hidden = !enabled;
      schedule();
    }

    function move(delta) {
      setPlaying(false);
      const {first} = layout();
      scrollToCard((desiredIndex ?? first) + delta);
    }
    prev.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    auto.addEventListener('click', () => setPlaying(!playing));
    // A deliberate swipe or keyboard exploration takes precedence over rotation.
    list.addEventListener('pointerdown', () => setPlaying(false), { passive: true });
    list.addEventListener('wheel', () => setPlaying(false), { passive: true });
    list.addEventListener('focusin', () => setPlaying(false));
    list.addEventListener('keydown', event => {
      if (event.target !== list) return;
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        move(event.key === 'ArrowRight' ? 1 : -1);
      } else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        setPlaying(false);
        scrollToCard(event.key === 'Home' ? 0 : layout().last);
      }
    });
    list.addEventListener('scroll', () => {
      window.clearTimeout(settle);
      settle = window.setTimeout(() => { desiredIndex = null; update(true); }, 120);
    }, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(() => { desiredIndex = null; update(); }).observe(list);
    else window.addEventListener('resize', () => { desiredIndex = null; update(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; schedule(); }).observe(list);
    }
    document.addEventListener('visibilitychange', schedule);
    const onPreferenceChange = () => { if (reduce.matches) setPlaying(false); };
    if (reduce.addEventListener) reduce.addEventListener('change', onPreferenceChange);
    else reduce.addListener(onPreferenceChange);
    region.querySelector('[data-scene-controls]').hidden = false;
    region.dataset.sceneReady = 'true';
    update();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initScenes, {once:true});
  else initScenes();
})();


/* Keep visit attribution and the corresponding module when changing to a full site language. */
(() => {
  const menu=document.querySelector('[data-production-home] [data-languages]');
  if(!menu)return;
  const controls=[...menu.querySelectorAll('a[hreflang]')].map(link=>[link,link.getAttribute('href')]);
  const known=new Set(['technology','wavelengths','products','configure','process','factory','faq','rfq-contact']);
  const aliases={'apt-hero-video':'','apt-home':'','apt-main':'','product-platforms':'products','collection':'products','catalog':'products','wavelength-explorer':'wavelengths','project-workflow':'process','oem-project-flow':'process','about-aptredlight':'factory','factory-video-library':'factory','contact':'rfq-contact'};
  function update(){
    for(const [link,path] of controls){
      const dest=new URL(path,location.origin);
      dest.search=location.search;
      const id=location.hash.slice(1);
      dest.hash=link.hreflang==='en'?location.hash:((aliases[id] || (known.has(id)?id:'')));
      link.href=dest.pathname+dest.search+dest.hash;
    }
  }
  update();
  window.addEventListener('hashchange',update);
  window.addEventListener('popstate',update);
})();
