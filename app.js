(() => {
  const state = {
    data: null,
    selectedArea: 'All',
    activePlace: null,
    activeIndex: 0,
    isMapOpen: false,
    isImmersive: false,
    isZoomed: false,
    touchStartX: 0,
    touchStartY: 0,
    touchDeltaX: 0,
    touchMoved: false,
    lastTapTime: 0,
    singleTapTimer: null
  };

  const els = {
    homeView: document.getElementById('home-view'),
    tripTitle: document.getElementById('trip-title'),
    tripSubtitle: document.getElementById('trip-subtitle'),
    areaFilters: document.getElementById('area-filters'),
    placesGrid: document.getElementById('places-grid'),
    offlineBtn: document.getElementById('offline-btn'),
    offlineLabel: document.getElementById('offline-label'),

    viewer: document.getElementById('viewer-view'),
    backBtn: document.getElementById('back-btn'),
    mapBtn: document.getElementById('map-btn'),
    zoomBtn: document.getElementById('zoom-btn'),
    zoomPlusV: document.getElementById('zoom-plus-v'),
    viewerPlaceTitle: document.getElementById('viewer-place-title'),
    viewerCardCounter: document.getElementById('viewer-card-counter'),
    stage: document.getElementById('stage'),
    cardFrame: document.getElementById('card-frame'),
    cardImage: document.getElementById('card-image'),
    prevBtn: document.getElementById('prev-btn'),
    nextBtn: document.getElementById('next-btn'),
    jumpBar: document.getElementById('jump-bar')
  };

  function init() {
    registerServiceWorker();
    state.data = window.TRAVEL_GUIDE_DATA;
    if (!state.data) {
      els.placesGrid.innerHTML =
        '<p style="color:#796256;text-align:center;">Could not load guide data.</p>';
      return;
    }
    els.tripTitle.textContent = state.data.tripTitle || 'Travel Pocket Guide';
    els.tripSubtitle.textContent = state.data.tripSubtitle || '';
    renderFilters();
    renderPlaces();
    syncFromHash();
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }

  function renderFilters() {
    const areas = ['All', ...new Set(state.data.places.map((p) => p.area))];
    els.areaFilters.innerHTML = '';
    areas.forEach((area) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-pill' + (area === state.selectedArea ? ' active' : '');
      btn.textContent = area;
      btn.addEventListener('click', () => {
        state.selectedArea = area;
        renderFilters();
        renderPlaces();
      });
      els.areaFilters.appendChild(btn);
    });
  }

  function renderPlaces() {
    const filtered = state.data.places.filter(
      (p) => state.selectedArea === 'All' || p.area === state.selectedArea
    );
    els.placesGrid.innerHTML = '';

    filtered.forEach((place) => {
      const readyCount = place.cards.length;
      const isComingSoon = readyCount === 0;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'place-card' + (isComingSoon ? ' is-coming-soon' : '');

      const countText = isComingSoon
        ? `Planned (${place.plannedTotal})`
        : readyCount < place.plannedTotal
          ? `${readyCount} / ${place.plannedTotal} ready`
          : `${readyCount} cards`;

      const thumbHtml = place.cover
        ? `<img class="place-thumb" src="${place.cover}" alt="${place.title}" loading="lazy" />`
        : `<div class="thumb-placeholder"><span>❄️</span>Coming Soon</div>`;

      card.innerHTML = `
        <div class="place-thumb-wrap">${thumbHtml}</div>
        <div class="place-info">
          <div>
            <div class="place-meta-top">
              <span class="area-tag">${place.area}</span>
              <span class="card-count-badge">${countText}</span>
            </div>
            <h2 class="place-title">${place.title}</h2>
            <p class="place-subtitle">${place.subtitle}</p>
          </div>
          <div class="place-footer">
            <span>⏱ ${place.duration}</span>
            <span class="open-cta">${isComingSoon ? 'In progress' : 'Open guide →'}</span>
          </div>
        </div>
      `;

      if (!isComingSoon) {
        card.addEventListener('click', () => openViewer(place, 0));
      }

      els.placesGrid.appendChild(card);
    });
  }

  function openViewer(place, index = 0, pushHash = true) {
    state.activePlace = place;
    state.activeIndex = Math.max(0, Math.min(index, place.cards.length - 1));
    state.isMapOpen = false;
    setImmersive(false);
    setZoom(false);

    els.viewerPlaceTitle.textContent = place.title;
    els.mapBtn.classList.toggle('hidden', !place.mapImage);
    els.mapBtn.classList.remove('active');
    els.viewer.classList.remove('hidden');
    els.viewer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    renderJumpBar();
    renderActiveCard();

    if (pushHash) {
      const cardNum = place.cards[state.activeIndex].number;
      history.replaceState(null, '', `#${place.id}/${cardNum}`);
    }
  }

  function closeViewer(clearHash = true) {
    state.activePlace = null;
    state.isMapOpen = false;
    setImmersive(false);
    setZoom(false);
    els.mapBtn.classList.remove('active');
    els.viewer.classList.add('hidden');
    els.viewer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (clearHash && location.hash) {
      history.replaceState(null, '', location.pathname + location.search);
    }
  }

  function toggleMapView(forceState) {
    const place = state.activePlace;
    if (!place || !place.mapImage) return;
    state.isMapOpen = typeof forceState === 'boolean' ? forceState : !state.isMapOpen;
    setZoom(false);
    els.mapBtn.classList.toggle('active', state.isMapOpen);
    renderActiveCard();
  }

  function renderActiveCard() {
    const place = state.activePlace;
    if (!place) return;

    if (state.isMapOpen && place.mapImage) {
      els.cardImage.src = place.mapImage;
      els.cardImage.alt = `${place.title} — Top-View Map`;
      els.viewerCardCounter.textContent = 'Top-View Map • Tap Map to return';
      els.prevBtn.disabled = true;
      els.nextBtn.disabled = true;
      els.jumpBar.querySelectorAll('.jump-pill').forEach((pill) => pill.classList.remove('active'));
      return;
    }

    const card = place.cards[state.activeIndex];
    els.cardImage.src = card.image;
    els.cardImage.alt = `${place.title} — ${card.title}`;

    els.stage.scrollTop = 0;
    const total = String(place.cards.length).padStart(2, '0');
    els.viewerCardCounter.textContent = `${card.number} / ${total} • ${card.title}`;

    els.prevBtn.disabled = state.activeIndex === 0;
    els.nextBtn.disabled = state.activeIndex === place.cards.length - 1;

    // Preload neighbors + map for instant swipe/toggle
    [state.activeIndex - 1, state.activeIndex + 1].forEach((i) => {
      if (place.cards[i]) {
        const img = new Image();
        img.src = place.cards[i].image;
      }
    });
    if (place.mapImage) {
      const mapImg = new Image();
      mapImg.src = place.mapImage;
    }

    // Highlight active jump pill
    const pills = els.jumpBar.querySelectorAll('.jump-pill');
    pills.forEach((pill, i) => {
      pill.classList.toggle('active', i === state.activeIndex);
      if (i === state.activeIndex) {
        pill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });

    history.replaceState(null, '', `#${place.id}/${card.number}`);
  }

  function renderJumpBar() {
    const place = state.activePlace;
    els.jumpBar.innerHTML = '';
    place.cards.forEach((card, i) => {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'jump-pill' + (!state.isMapOpen && i === state.activeIndex ? ' active' : '');
      pill.textContent = `${card.number} ${card.shortLabel}`;
      pill.addEventListener('click', () => {
        state.isMapOpen = false;
        els.mapBtn.classList.remove('active');
        setZoom(false);
        state.activeIndex = i;
        renderActiveCard();
      });
      els.jumpBar.appendChild(pill);
    });
  }

  function stepCard(delta) {
    if (!state.activePlace || state.isZoomed || state.isMapOpen) return;
    const next = state.activeIndex + delta;
    if (next < 0 || next >= state.activePlace.cards.length) return;
    state.activeIndex = next;
    renderActiveCard();
  }

  function setImmersive(immersive) {
    state.isImmersive = immersive;
    els.viewer.classList.toggle('is-immersive', immersive);
  }

  function setZoom(zoomed) {
    state.isZoomed = zoomed;
    els.stage.classList.toggle('is-zoomed', zoomed);
    els.zoomBtn.classList.toggle('active', zoomed);
    if (els.zoomPlusV) {
      els.zoomPlusV.style.display = zoomed ? 'none' : '';
    }
    if (!zoomed) {
      els.stage.scrollTop = 0;
      els.stage.scrollLeft = 0;
    }
  }

  function syncFromHash() {
    const hash = location.hash.replace(/^#/, '');
    if (!hash || !state.data) return;
    const [placeId, cardNum] = hash.split('/');
    const place = state.data.places.find((p) => p.id === placeId);
    if (!place || place.cards.length === 0) return;
    const idx = Math.max(0, place.cards.findIndex((c) => c.number === cardNum));
    openViewer(place, idx, false);
  }

  // Save all card images into Cache Storage for offline travel
  async function saveAllOffline() {
    if (!('caches' in window) || !state.data) {
      els.offlineLabel.textContent = 'Use HTTPS for Offline';
      return;
    }
    els.offlineLabel.textContent = 'Saving...';
    const urls = [
      './',
      './index.html',
      './styles.css',
      './app.js',
      './manifest.json',
      './icon.svg',
      './data/places.js'
    ];
    state.data.places.forEach((p) => {
      if (p.cover) urls.push(p.cover);
      if (p.mapImage) urls.push(p.mapImage);
      p.cards.forEach((c) => urls.push(c.image));
    });

    try {
      const cache = await caches.open('sendai-guide-v2');
      await cache.addAll([...new Set(urls)]);
      els.offlineBtn.classList.add('is-ready');
      els.offlineLabel.textContent = 'Offline Ready ✓';
    } catch (err) {
      els.offlineLabel.textContent = 'Retry Offline';
      console.error(err);
    }
  }

  // Event listeners
  els.backBtn.addEventListener('click', () => {
    if (state.isMapOpen) toggleMapView(false);
    else closeViewer(true);
  });
  els.mapBtn.addEventListener('click', () => toggleMapView());
  els.prevBtn.addEventListener('click', () => stepCard(-1));
  els.nextBtn.addEventListener('click', () => stepCard(1));
  els.zoomBtn.addEventListener('click', () => setZoom(!state.isZoomed));
  els.offlineBtn.addEventListener('click', saveAllOffline);

  // Touch swipe & single-tap fullscreen / double-tap zoom
  els.stage.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    state.touchStartX = e.touches[0].clientX;
    state.touchStartY = e.touches[0].clientY;
    state.touchDeltaX = 0;
    state.touchMoved = false;
  }, { passive: true });

  els.stage.addEventListener('touchmove', (e) => {
    if (e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - state.touchStartX;
    const dy = e.touches[0].clientY - state.touchStartY;
    if (Math.abs(dx) > 8 || Math.abs(dy) > 8) state.touchMoved = true;
    if (state.isZoomed || state.isMapOpen) return;
    if (Math.abs(dx) > Math.abs(dy) * 1.35 && Math.abs(dx) > 14) {
      state.touchDeltaX = dx;
      els.cardFrame.style.transition = 'none';
      els.cardFrame.style.transform = `translateX(${dx * 0.35}px)`;
    }
  }, { passive: true });

  els.stage.addEventListener('touchend', () => {
    els.cardFrame.style.transition = '';
    els.cardFrame.style.transform = '';
    if (!state.isZoomed && !state.isMapOpen && Math.abs(state.touchDeltaX) > 48) {
      stepCard(state.touchDeltaX < 0 ? 1 : -1);
    }
    state.touchDeltaX = 0;
  });

  els.cardImage.addEventListener('click', () => {
    if (state.touchMoved) {
      state.touchMoved = false;
      return;
    }
    const now = Date.now();
    if (now - state.lastTapTime < 260) {
      clearTimeout(state.singleTapTimer);
      setZoom(!state.isZoomed);
    } else {
      state.singleTapTimer = setTimeout(() => {
        if (!state.isZoomed) setImmersive(!state.isImmersive);
      }, 240);
    }
    state.lastTapTime = now;
  });

  // Keyboard navigation for desktop preview
  window.addEventListener('keydown', (e) => {
    if (!state.activePlace) return;
    if (e.key === 'ArrowRight') stepCard(1);
    if (e.key === 'ArrowLeft') stepCard(-1);
    if (e.key === 'Escape') {
      if (state.isZoomed) setZoom(false);
      else closeViewer(true);
    }
  });

  window.addEventListener('hashchange', syncFromHash);

  init();
})();
