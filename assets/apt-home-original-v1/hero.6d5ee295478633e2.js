(() => {
  'use strict';
  const stage = document.querySelector('#apt-hero-video');
  const video = stage?.querySelector('video[data-src]');
  if (!video) return;

  const control = stage.querySelector('.apt-hero-toggle');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 767px)');
  const connection = navigator.connection;
  let inView = !('IntersectionObserver' in window);
  let userPaused = false;
  let unavailable = false;
  let attempt = 0;
  let deadline;

  function prefersPoster() {
    return reduceMotion.matches || connection?.saveData ||
      ['slow-2g', '2g'].includes(connection?.effectiveType) ||
      (narrow.matches && connection?.effectiveType === '3g');
  }

  function showPoster() {
    clearTimeout(deadline);
    attempt++;
    stage.classList.remove('has-video');
    control.hidden = true;
    video.pause();
    if (video.hasAttribute('src')) {
      video.removeAttribute('src');
      video.load();
    }
  }

  function fallback() {
    unavailable = true;
    showPoster();
  }

  function startDeadline() {
    clearTimeout(deadline);
    deadline = setTimeout(fallback, narrow.matches ? 4000 : 10000);
  }

  function sync() {
    if (unavailable || prefersPoster()) {
      showPoster();
      return;
    }
    if (!inView || document.hidden || userPaused) {
      attempt++;
      clearTimeout(deadline);
      video.pause();
      return;
    }
    if (!video.hasAttribute('src')) {
      video.muted = true;
      video.src = video.dataset.src;
    }
    if (!video.paused && video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) return;
    const thisAttempt = ++attempt;
    startDeadline();
    const playRequest = video.play();
    playRequest?.catch(() => {
      if (thisAttempt === attempt) fallback();
    });
  }

  video.addEventListener('playing', () => {
    if (unavailable || prefersPoster() || !inView || document.hidden || userPaused) {
      sync();
      return;
    }
    clearTimeout(deadline);
    stage.classList.add('has-video');
    control.hidden = false;
  });
  video.addEventListener('waiting', () => {
    if (!video.paused && inView && !document.hidden) startDeadline();
  });
  video.addEventListener('error', () => {
    if (video.hasAttribute('src')) fallback();
  });
  control.addEventListener('click', () => {
    userPaused = !userPaused;
    control.toggleAttribute('data-paused', userPaused);
    const label = userPaused ? 'Play background video' : 'Pause background video';
    control.setAttribute('aria-label', label);
    control.title = label;
    sync();
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(stage);
  }
  document.addEventListener('visibilitychange', sync);
  reduceMotion.addEventListener?.('change', sync);
  narrow.addEventListener?.('change', sync);
  connection?.addEventListener?.('change', sync);
  sync();
})();
