(() => {
  const welcomeIntro = document.getElementById('welcomeIntro');
  const introVideo = document.getElementById('introVideo');
  const bgVideo = document.getElementById('bgVideo');
  const introSoundBtn = document.getElementById('introSoundBtn');
  const skipIntroBtn = document.getElementById('skipIntroBtn');
  const boardExpressBtn = document.getElementById('boardExpressBtn');

  if (!welcomeIntro) return;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const STATION_HASHES = new Set(['#home', '#about', '#skills', '#experience', '#projects', '#contact']);
  const backgroundEls = Array.from(document.body.children).filter(
    (el) => el !== welcomeIntro && el.tagName !== 'SCRIPT'
  );

  // Only skip automatically when opening a direct station hash link (e.g. #projects)
  const hasDirectStationHash = STATION_HASHES.has(window.location.hash);
  if (hasDirectStationHash) {
    welcomeIntro.hidden = true;
    if (bgVideo) {
      if (reducedMotionQuery.matches) {
        bgVideo.pause();
      } else {
        bgVideo.play().catch(() => {});
      }
    }
    return;
  }

  let dismissed = false;

  function setBackgroundInert(isInert) {
    document.body.classList.toggle('intro-active', isInert);
    backgroundEls.forEach((el) => {
      if (isInert) {
        el.setAttribute('inert', '');
      } else {
        el.removeAttribute('inert');
      }
    });
  }

  function finishHide() {
    welcomeIntro.hidden = true;
    welcomeIntro.classList.remove('is-leaving');
    setBackgroundInert(false);
    if (bgVideo && !reducedMotionQuery.matches) {
      bgVideo.play().catch(() => {});
    }
    const openBtn = document.getElementById('openActiveBtn');
    if (openBtn) openBtn.focus();
  }

  function dismissIntro({ immediate = false } = {}) {
    if (dismissed) return;
    dismissed = true;

    if (introVideo && typeof introVideo.pause === 'function') {
      introVideo.pause();
    }

    if (immediate || reducedMotionQuery.matches) {
      finishHide();
      return;
    }

    welcomeIntro.classList.add('is-leaving');
    setTimeout(finishHide, 550);
  }

  function toggleIntroSound() {
    if (!introVideo || !introSoundBtn) return;
    const nextMuted = !introVideo.muted;
    introVideo.muted = nextMuted;
    const soundOn = !nextMuted;
    introSoundBtn.setAttribute('aria-pressed', String(soundOn));
    introSoundBtn.textContent = soundOn ? 'Sound: On' : 'Sound: Off';
    if (introVideo.paused && !reducedMotionQuery.matches) {
      introVideo.play().catch(() => {});
    }
  }

  // Always show intro on load and lock background scroll & focus until user dismisses
  welcomeIntro.hidden = false;
  setBackgroundInert(true);
  if (bgVideo && typeof bgVideo.pause === 'function') {
    bgVideo.pause();
  }
  if (boardExpressBtn) boardExpressBtn.focus();

  if (introVideo) {
    introVideo.muted = true;
    introVideo.playsInline = true;

    introVideo.addEventListener('ended', () => {
      if (boardExpressBtn) boardExpressBtn.classList.add('is-ready');
    });

    if (reducedMotionQuery.matches) {
      introVideo.pause();
    } else {
      const playPromise = introVideo.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Keep #welcomeIntro visible even if autoplay is blocked.
        });
      }
    }
  }

  if (introSoundBtn) introSoundBtn.addEventListener('click', toggleIntroSound);
  if (skipIntroBtn) skipIntroBtn.addEventListener('click', () => dismissIntro({ immediate: false }));
  if (boardExpressBtn) boardExpressBtn.addEventListener('click', () => dismissIntro({ immediate: false }));

  // Trap Tab focus inside #welcomeIntro and dismiss only on Escape / Enter
  welcomeIntro.addEventListener('keydown', (e) => {
    if (dismissed) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      dismissIntro({ immediate: false });
      return;
    }
    if (e.key === 'Enter') {
      const active = document.activeElement;
      const isLink = active && active.tagName === 'A';
      if (!isLink && active !== introSoundBtn) {
        e.preventDefault();
        dismissIntro({ immediate: false });
        return;
      }
    }
    if (e.key === 'Tab') {
      const focusables = Array.from(welcomeIntro.querySelectorAll('a[href], button:not([disabled])'));
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
})();
