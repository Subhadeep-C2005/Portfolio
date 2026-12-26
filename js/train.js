(() => {
  const STATIONS = [
    { id: 'home', label: 'Home Terminal', title: 'Home Terminal' },
    { id: 'about', label: 'About Junction', title: 'About Junction' },
    { id: 'skills', label: 'Skills Depot', title: 'Skills Depot' },
    { id: 'experience', label: 'Experience Bay', title: 'Experience Bay' },
    { id: 'projects', label: 'Projects Hub', title: 'Projects Hub' },
    { id: 'contact', label: 'Contact Terminus', title: 'Contact Terminus' }
  ];

  const MOVE_DURATION_MS = 1500;
  const DWELL_DURATION_MS = 5000;
  const TRACK_RADIUS_SVG = 186;
  const TRACK_CIRCUMFERENCE = 2 * Math.PI * TRACK_RADIUS_SVG;
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  const stationEls = new Map();
  STATIONS.forEach((s) => {
    const el = document.getElementById(s.id);
    if (el) stationEls.set(s.id, el);
  });

  const circularArena = document.getElementById('circularArena');
  const circleStations = document.querySelector('.circle-stations');
  const mobileTrain = document.getElementById('mobileTrain');
  const railArc = document.getElementById('railArc');
  const trainUnit = document.getElementById('trainUnit');
  const dwellProgress = document.getElementById('dwellProgress');
  const readoutEl = document.getElementById('stationReadout');
  const openActiveBtn = document.getElementById('openActiveBtn');

  const routeStops = Array.from(document.querySelectorAll('.route-stop[data-station]'));
  const prevBtn = document.getElementById('prevStationBtn');
  const nextBtn = document.getElementById('nextStationBtn');
  const startEngineBtn = document.getElementById('startEngineBtn');
  const restartTourBtn = document.getElementById('restartTourBtn');
  const quickViewBtn = document.getElementById('quickViewBtn');
  const drawerQuickViewBtn = document.getElementById('drawerQuickViewBtn');
  const soundToggleBtn = document.getElementById('soundToggleBtn');

  const portfolioMain = document.getElementById('portfolioMain');
  const modalShell = document.getElementById('modalShell');
  const modalBody = document.getElementById('modalBody');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalPlatformCode = document.getElementById('modalPlatformCode');
  const modalPlatformTitle = document.getElementById('modalPlatformTitle');

  const navToggleBtn = document.getElementById('navToggle');
  const menuBackdrop = document.getElementById('menuDrawerBackdrop');
  const menuDrawer = document.getElementById('menuDrawer');
  const menuCloseBtn = document.getElementById('menuCloseBtn');
  const menuStationLinks = Array.from(document.querySelectorAll('.menu-station-link[data-menu-station]'));

  let currentIndex = 0;
  let destinationIndex = 0;
  let currentAngle = -90;
  let state = 'stopped'; // 'stopped' | 'moving' | 'waiting'
  let tourActive = false;
  let stopAfterArrival = false;
  let rafId = null;
  let dwellTimer = null;
  let soundEnabled = false;
  const ambientAudio = new Audio('assets/train_ambient.wav');
  ambientAudio.loop = true;
  ambientAudio.volume = 0.25;
  ambientAudio.preload = 'auto';

  const chimeAudio = new Audio('assets/station_chime.wav');
  chimeAudio.volume = 0.35;
  chimeAudio.preload = 'auto';

  function getStationIndex(id) {
    const idx = STATIONS.findIndex((s) => s.id === id);
    return idx >= 0 ? idx : 0;
  }

  function getAngleForIndex(index) {
    return -90 + index * 60;
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function syncMobileStationLayout() {
    if (window.innerWidth <= 640) {
      document.querySelectorAll('.station-node, .route-stop').forEach((el) => {
        el.style.left = '';
        el.style.top = '';
        el.style.right = '';
        el.style.bottom = '';
        el.style.transform = '';
      });
      if (trainUnit) {
        trainUnit.style.transform = '';
      }
      return true;
    }
    return false;
  }

  function positionMobileTrain(index) {
    if (window.innerWidth > 640 || !mobileTrain || !circleStations) return;
    const targetStop = routeStops[index];
    const stopNode = targetStop ? targetStop.closest('.station-node') : null;
    if (!stopNode) return;
    const containerRect = circleStations.getBoundingClientRect();
    const nodeRect = stopNode.getBoundingClientRect();
    if (!containerRect.height || !nodeRect.height) return;
    const centerY = nodeRect.top + nodeRect.height / 2 - containerRect.top;
    mobileTrain.style.top = `${centerY.toFixed(1)}px`;
  }

  function positionTrainAtAngle(angleDeg) {
    if (syncMobileStationLayout()) return;
    if (!trainUnit || !circularArena) return;
    const trackSvg = circularArena.querySelector('.circular-track-svg') || circularArena;
    const arenaWidth = trackSvg.getBoundingClientRect().width || 600;
    const radiusPx = arenaWidth * (TRACK_RADIUS_SVG / 600);
    const rad = (angleDeg * Math.PI) / 180;
    const x = Math.cos(rad) * radiusPx;
    const y = Math.sin(rad) * radiusPx;
    const scale = arenaWidth < 420 ? 0.7 : 1;

    trainUnit.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${(angleDeg + 90).toFixed(2)}deg) scale(${scale})`;

    if (railArc) {
      let progress = (angleDeg + 90) / 360;
      progress = Math.max(0, Math.min(1, progress));
      railArc.style.strokeDashoffset = String(TRACK_CIRCUMFERENCE * (1 - progress));
    }
  }

  function safePlay(audioEl) {
    if (!audioEl) return;
    try {
      const p = audioEl.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {});
      }
    } catch (_) {
      // Ignore playback errors.
    }
  }

  function startEngineSound() {
    if (!soundEnabled) return;
    safePlay(ambientAudio);
  }

  function stopEngineSound() {
    try {
      ambientAudio.pause();
    } catch (_) {
      // Ignore pause errors.
    }
  }

  function playArrivalChime() {
    if (!soundEnabled) return;
    try {
      chimeAudio.currentTime = 0;
    } catch (_) {
      // Ignore seek errors before metadata loads.
    }
    safePlay(chimeAudio);
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    if (soundToggleBtn) {
      soundToggleBtn.setAttribute('aria-pressed', String(soundEnabled));
      soundToggleBtn.textContent = soundEnabled ? 'Sound: On' : 'Sound: Off';
    }
    if (soundEnabled) {
      if (state === 'moving') startEngineSound();
    } else {
      stopEngineSound();
      try {
        chimeAudio.pause();
      } catch (_) {
        // Ignore pause errors.
      }
    }
  }

  function resetDwellBar() {
    if (!dwellProgress) return;
    dwellProgress.style.transition = 'none';
    dwellProgress.style.width = '0%';
    void dwellProgress.offsetWidth;
  }

  function animateDwellBar() {
    if (!dwellProgress) return;
    resetDwellBar();
    dwellProgress.style.transition = `width ${DWELL_DURATION_MS}ms linear`;
    dwellProgress.style.width = '100%';
  }

  function updateUI() {
    const current = STATIONS[currentIndex];
    const numStr = String(currentIndex + 1).padStart(2, '0');
    const totalStr = String(STATIONS.length).padStart(2, '0');

    if (trainUnit) {
      trainUnit.dataset.state = state;
    }

    routeStops.forEach((stop, idx) => {
      stop.classList.toggle('is-waiting', state === 'waiting' && idx === currentIndex);
    });

    const activeStationEl = stationEls.get(current.id);
    if (activeStationEl) {
      const statusBadge = activeStationEl.querySelector('[data-platform-status]');
      if (statusBadge) {
        const statusText = state === 'moving' ? 'DEPARTING' : state === 'waiting' ? 'BOARDING' : 'ARRIVED';
        statusBadge.textContent = statusText;
        statusBadge.dataset.status = statusText;
      }
    }

    if (readoutEl) {
      const stationLine = readoutEl.querySelector('.readout-station');
      const stateLine = readoutEl.querySelector('.readout-state');
      const total = STATIONS.length;
      if (state === 'moving') {
        const dest = STATIONS[destinationIndex];
        if (stationLine) stationLine.textContent = dest.label;
        if (stateLine) {
          stateLine.textContent = stopAfterArrival
            ? `Stopping at platform ${destinationIndex + 1} of ${total}`
            : `Moving to platform ${destinationIndex + 1} of ${total}`;
        }
      } else if (state === 'waiting') {
        if (stationLine) stationLine.textContent = current.label;
        if (stateLine) stateLine.textContent = `Waiting at platform ${currentIndex + 1} of ${total}`;
      } else {
        if (stationLine) stationLine.textContent = current.label;
        if (stateLine) stateLine.textContent = `Stopped at platform ${currentIndex + 1} of ${total}`;
      }
    }

    if (openActiveBtn) {
      openActiveBtn.textContent = `Open Platform ${numStr}`;
    }

    const isMoving = state === 'moving';
    const isAtEnd = currentIndex === STATIONS.length - 1;
    if (prevBtn) prevBtn.disabled = isMoving || currentIndex === 0;
    if (nextBtn) nextBtn.disabled = isMoving || isAtEnd;
    if (startEngineBtn) {
      startEngineBtn.hidden = isAtEnd;
      startEngineBtn.disabled = isAtEnd;
      startEngineBtn.textContent = (isMoving || tourActive) ? 'Pause' : 'Start Engine';
    }
    if (restartTourBtn) {
      restartTourBtn.hidden = !isAtEnd;
      restartTourBtn.disabled = isMoving;
    }
  }

  function showStation(index, { updateHash = true } = {}) {
    currentIndex = index;
    const active = STATIONS[currentIndex];

    stationEls.forEach((el, id) => {
      const isActive = id === active.id;
      el.classList.toggle('is-active', isActive);
      if (isActive) el.classList.add('in');
    });

    routeStops.forEach((stop) => {
      const isActive = stop.dataset.station === active.id;
      stop.classList.toggle('is-active', isActive);
      if (isActive) stop.setAttribute('aria-current', 'step');
      else stop.removeAttribute('aria-current');
    });

    menuStationLinks.forEach((link) => {
      const isCurrent = link.dataset.menuStation === active.id;
      link.classList.toggle('is-current', isCurrent);
      if (isCurrent) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });

    if (modalPlatformCode) {
      modalPlatformCode.textContent = `PLATFORM ${String(currentIndex + 1).padStart(2, '0')}`;
    }
    if (modalPlatformTitle) {
      modalPlatformTitle.textContent = active.title;
    }

    if (updateHash && window.location.hash !== `#${active.id}`) {
      window.location.hash = `#${active.id}`;
    }

    positionMobileTrain(currentIndex);
  }

  function openModal(index = currentIndex) {
    if (document.body.classList.contains('quick-view')) return;
    pauseTourImmediatelyIfWaiting();
    showStation(index, { updateHash: true });
    document.body.classList.add('modal-open');
    if (portfolioMain) portfolioMain.setAttribute('aria-modal', 'true');
    if (modalBody) modalBody.scrollTop = 0;
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal() {
    document.body.classList.remove('modal-open');
    if (portfolioMain) portfolioMain.setAttribute('aria-modal', 'false');
  }

  function openMenuDrawer() {
    if (!menuBackdrop || !menuDrawer) return;
    menuBackdrop.hidden = false;
    if (navToggleBtn) navToggleBtn.setAttribute('aria-expanded', 'true');
    if (menuCloseBtn) menuCloseBtn.focus();
  }

  function closeMenuDrawer({ restoreFocus = true } = {}) {
    if (!menuBackdrop) return;
    menuBackdrop.hidden = true;
    if (navToggleBtn) navToggleBtn.setAttribute('aria-expanded', 'false');
    if (restoreFocus && navToggleBtn) navToggleBtn.focus();
  }

  function cancelTourTimers() {
    if (dwellTimer) {
      clearTimeout(dwellTimer);
      dwellTimer = null;
    }
    resetDwellBar();
  }

  function pauseTourImmediatelyIfWaiting() {
    tourActive = false;
    stopAfterArrival = false;
    cancelTourTimers();
    if (state === 'waiting') {
      state = 'stopped';
    }
    updateUI();
  }

  function startDwell() {
    if (!tourActive || stopAfterArrival) {
      state = 'stopped';
      tourActive = false;
      resetDwellBar();
      updateUI();
      return;
    }

    if (currentIndex >= STATIONS.length - 1) {
      tourActive = false;
      state = 'stopped';
      resetDwellBar();
      updateUI();
      return;
    }

    state = 'waiting';
    updateUI();
    animateDwellBar();

    dwellTimer = setTimeout(() => {
      dwellTimer = null;
      resetDwellBar();
      if (!tourActive || stopAfterArrival) {
        state = 'stopped';
        tourActive = false;
        updateUI();
        return;
      }
      travelToStation(currentIndex + 1, { fromTour: true, updateHash: true });
    }, DWELL_DURATION_MS);
  }

  function animateAlongArc(fromAngle, toAngle, durationMs, onComplete) {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }

    if (durationMs <= 0 || reducedMotionQuery.matches) {
      currentAngle = toAngle;
      positionTrainAtAngle(currentAngle);
      onComplete();
      return;
    }

    const startTime = performance.now();
    function step(now) {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      const eased = easeInOutCubic(t);
      currentAngle = fromAngle + (toAngle - fromAngle) * eased;
      positionTrainAtAngle(currentAngle);

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        rafId = null;
        currentAngle = toAngle;
        positionTrainAtAngle(currentAngle);
        onComplete();
      }
    }
    rafId = requestAnimationFrame(step);
  }

  function travelToStation(targetIndex, { fromTour = false, updateHash = true, openModalOnArrival = true } = {}) {
    if (state === 'moving') return;

    if (!fromTour) {
      pauseTourImmediatelyIfWaiting();
    }

    if (targetIndex === currentIndex) {
      showStation(currentIndex, { updateHash });
      currentAngle = getAngleForIndex(currentIndex);
      positionTrainAtAngle(currentAngle);
      if (openModalOnArrival) openModal(currentIndex);
      else updateUI();
      return;
    }

    state = 'moving';
    destinationIndex = targetIndex;
    resetDwellBar();
    updateUI();
    startEngineSound();

    const fromAngle = getAngleForIndex(currentIndex);
    let toAngle = getAngleForIndex(targetIndex);
    // On restart from Station 6 (210deg) to Station 1 (-90deg), complete the circle clockwise (+60deg).
    if (currentIndex === STATIONS.length - 1 && targetIndex === 0) {
      toAngle = 270;
    }

    animateAlongArc(fromAngle, toAngle, MOVE_DURATION_MS, () => {
      stopEngineSound();
      currentAngle = getAngleForIndex(targetIndex);
      positionTrainAtAngle(currentAngle);
      showStation(targetIndex, { updateHash });
      playArrivalChime();

      tourActive = false;
      stopAfterArrival = false;
      state = 'stopped';
      updateUI();

      if (openModalOnArrival) {
        openModal(targetIndex);
      }
    });
  }

  function startOrPauseEngine() {
    if (state === 'waiting') {
      pauseTourImmediatelyIfWaiting();
      return;
    }
    if (state === 'moving') {
      tourActive = false;
      stopAfterArrival = true;
      updateUI();
      return;
    }
    if (currentIndex >= STATIONS.length - 1) return;

    if (document.body.classList.contains('quick-view')) {
      setQuickView(false);
    }
    closeModal();

    tourActive = true;
    stopAfterArrival = false;
    travelToStation(currentIndex + 1, { fromTour: true, updateHash: true, openModalOnArrival: true });
  }

  function setQuickView(enabled) {
    const isQuick = Boolean(enabled);
    document.body.classList.toggle('quick-view', isQuick);
    [quickViewBtn, drawerQuickViewBtn].forEach((btn) => {
      if (!btn) return;
      btn.setAttribute('aria-pressed', String(isQuick));
      btn.textContent = isQuick ? 'Quick View: On' : 'Quick View: Off';
    });
    if (isQuick) {
      closeModal();
      if (state === 'waiting') {
        pauseTourImmediatelyIfWaiting();
      } else if (state === 'moving' && tourActive) {
        tourActive = false;
        stopAfterArrival = true;
        updateUI();
      }
      stationEls.forEach((el) => el.classList.add('in'));
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
      positionTrainAtAngle(getAngleForIndex(currentIndex));
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        travelToStation(currentIndex - 1, { fromTour: false, updateHash: true });
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentIndex < STATIONS.length - 1) {
        travelToStation(currentIndex + 1, { fromTour: false, updateHash: true });
      }
    });
  }

  if (startEngineBtn) {
    startEngineBtn.addEventListener('click', startOrPauseEngine);
  }

  if (restartTourBtn) {
    restartTourBtn.addEventListener('click', () => {
      if (state === 'moving') return;
      closeModal();
      travelToStation(0, { fromTour: false, updateHash: true, openModalOnArrival: false });
    });
  }

  if (openActiveBtn) {
    openActiveBtn.addEventListener('click', () => openModal(currentIndex));
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (portfolioMain) {
    portfolioMain.addEventListener('click', (e) => {
      if (e.target === portfolioMain && document.body.classList.contains('modal-open')) {
        closeModal();
      }
    });
  }

  if (quickViewBtn) {
    quickViewBtn.addEventListener('click', () => {
      setQuickView(!document.body.classList.contains('quick-view'));
    });
  }

  if (drawerQuickViewBtn) {
    drawerQuickViewBtn.addEventListener('click', () => {
      setQuickView(!document.body.classList.contains('quick-view'));
      closeMenuDrawer({ restoreFocus: false });
    });
  }

  if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', toggleSound);
  }

  if (navToggleBtn) {
    navToggleBtn.addEventListener('click', () => {
      if (menuBackdrop && !menuBackdrop.hidden) closeMenuDrawer();
      else openMenuDrawer();
    });
  }

  if (menuCloseBtn) {
    menuCloseBtn.addEventListener('click', () => closeMenuDrawer());
  }

  if (menuBackdrop) {
    menuBackdrop.addEventListener('click', (e) => {
      if (e.target === menuBackdrop) closeMenuDrawer();
    });
  }

  menuStationLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.dataset.menuStation;
      const idx = getStationIndex(targetId);
      closeMenuDrawer({ restoreFocus: false });

      if (document.body.classList.contains('quick-view')) {
        pauseTourImmediatelyIfWaiting();
        showStation(idx, { updateHash: true });
        updateUI();
        const targetEl = stationEls.get(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({
            behavior: reducedMotionQuery.matches ? 'auto' : 'smooth',
            block: 'start'
          });
        }
      } else {
        closeModal();
        travelToStation(idx, { fromTour: false, updateHash: true, openModalOnArrival: false });
      }
    });
  });

  routeStops.forEach((stop) => {
    stop.addEventListener('click', (e) => {
      if (document.body.classList.contains('quick-view')) return;
      e.preventDefault();
      const idx = getStationIndex(stop.dataset.station);
      if (idx === currentIndex && state !== 'moving') {
        openModal(idx);
      } else {
        travelToStation(idx, { fromTour: false, updateHash: true, openModalOnArrival: true });
      }
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    if (link.classList.contains('route-stop')) return;
    const targetId = link.getAttribute('href').slice(1);
    if (stationEls.has(targetId)) {
      link.addEventListener('click', (e) => {
        const targetIndex = getStationIndex(targetId);
        if (!document.body.classList.contains('quick-view')) {
          e.preventDefault();
          travelToStation(targetIndex, { fromTour: false, updateHash: true, openModalOnArrival: true });
        } else {
          pauseTourImmediatelyIfWaiting();
          showStation(targetIndex, { updateHash: true });
          updateUI();
        }
      });
    }
  });

  window.addEventListener('hashchange', () => {
    const hashId = window.location.hash.replace('#', '');
    if (stationEls.has(hashId)) {
      const idx = getStationIndex(hashId);
      if (idx !== currentIndex && state !== 'moving') {
        travelToStation(idx, { fromTour: false, updateHash: false });
      }
    }
  });

  window.addEventListener('resize', () => {
    syncMobileStationLayout();
    positionTrainAtAngle(state === 'moving' ? currentAngle : getAngleForIndex(currentIndex));
    positionMobileTrain(currentIndex);
  });

  document.addEventListener('keydown', (e) => {
    if (menuBackdrop && !menuBackdrop.hidden) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenuDrawer();
        return;
      }
      if (e.key === 'Tab' && menuDrawer) {
        const focusables = Array.from(menuDrawer.querySelectorAll('a[href], button:not([disabled])'));
        if (focusables.length > 0) {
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
      }
      return;
    }

    if (e.key === 'Escape' && document.body.classList.contains('modal-open')) {
      e.preventDefault();
      closeModal();
      return;
    }

    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) {
      return;
    }
    if (document.body.classList.contains('quick-view')) return;

    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      if (currentIndex > 0 && state !== 'moving') {
        e.preventDefault();
        travelToStation(currentIndex - 1, { fromTour: false, updateHash: true });
      }
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      if (currentIndex < STATIONS.length - 1 && state !== 'moving') {
        e.preventDefault();
        travelToStation(currentIndex + 1, { fromTour: false, updateHash: true });
      }
    }
  });

  const initialHash = window.location.hash.replace('#', '');
  const initialIndex = stationEls.has(initialHash) ? getStationIndex(initialHash) : 0;
  currentAngle = getAngleForIndex(initialIndex);
  showStation(initialIndex, { updateHash: false });
  positionTrainAtAngle(currentAngle);
  updateUI();

  if (initialHash && stationEls.has(initialHash) && initialIndex !== 0) {
    openModal(initialIndex);
  }

  const bgVideoEl = document.getElementById('bgVideo');
  if (bgVideoEl) {
    const markBgVideoError = () => {
      bgVideoEl.classList.add('is-error');
      document.body.classList.add('bg-video-fallback');
    };
    const syncBgVideoMotion = () => {
      if (reducedMotionQuery.matches) {
        bgVideoEl.pause();
      } else {
        const introEl = document.getElementById('welcomeIntro');
        if (!introEl || introEl.hidden) {
          bgVideoEl.play().catch(() => {});
        }
      }
    };
    bgVideoEl.addEventListener('error', markBgVideoError);
    const bgSrc = bgVideoEl.querySelector('source');
    if (bgSrc) bgSrc.addEventListener('error', markBgVideoError);
    bgVideoEl.addEventListener('loadeddata', () => {
      if (reducedMotionQuery.matches) bgVideoEl.pause();
    });
    if (reducedMotionQuery.matches) {
      bgVideoEl.pause();
    }
    if (reducedMotionQuery.addEventListener) {
      reducedMotionQuery.addEventListener('change', syncBgVideoMotion);
    }
  }
})();
