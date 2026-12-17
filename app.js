(() => {
  const ASSET_V = 'v37';
  const withVer = (url) => (url ? `${url}?${ASSET_V}` : '');

  const state = {
    data: null,
    trip: null,
    activeTab: 'home',
    selectedArea: 'All',
    selectedDay: 1,
    selectedBookingTab: 'All',
    activePlace: null,
    activeIndex: 0,
    isMapOpen: false,
    isZoomed: false,
    touchStartX: 0,
    touchStartY: 0,
    touchDeltaX: 0,
    lastTapTime: 0
  };

  const els = {
    tripTitle: document.getElementById('trip-title'),
    tripSubtitle: document.getElementById('trip-subtitle'),
    offlineBtn: document.getElementById('offline-btn'),
    offlineLabel: document.getElementById('offline-label'),

    tabs: {
      home: document.getElementById('tab-home'),
      itinerary: document.getElementById('tab-itinerary'),
      places: document.getElementById('tab-places'),
      hotels: document.getElementById('tab-hotels'),
      bookings: document.getElementById('tab-bookings')
    },
    navButtons: document.querySelectorAll('[data-nav]'),

    statDays: document.getElementById('stat-days'),
    statPlaces: document.getElementById('stat-places'),
    statHotels: document.getElementById('stat-hotels'),
    statBookings: document.getElementById('stat-bookings'),
    homeFeatured: document.getElementById('home-featured'),

    dayFilters: document.getElementById('day-filters'),
    itineraryList: document.getElementById('itinerary-list'),
    itineraryBadge: document.getElementById('itinerary-badge'),

    areaFilters: document.getElementById('area-filters'),
    placesGrid: document.getElementById('places-grid'),
    placesCountPill: document.getElementById('places-count-pill'),

    hotelsList: document.getElementById('hotels-list'),
    hotelsBadge: document.getElementById('hotels-badge'),

    bookingFilters: document.getElementById('booking-filters'),
    bookingsList: document.getElementById('bookings-list'),
    bookingsBadge: document.getElementById('bookings-badge'),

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

    // Always bind navigation buttons first so taps work even if data partially loads
    els.navButtons.forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.nav));
    });

    state.data = window.TRAVEL_GUIDE_DATA;
    state.trip = window.TRIP_HUB_DATA;
    if (!state.data) return;

    els.tripTitle.textContent = state.data.tripTitle || 'Travel Pocket Guide';
    els.tripSubtitle.textContent = state.data.tripSubtitle || '';

    try { renderHome(); } catch (e) { console.error('renderHome:', e); }
    try { renderItinerary(); } catch (e) { console.error('renderItinerary:', e); }
    try { renderFilters(); } catch (e) { console.error('renderFilters:', e); }
    try { renderPlaces(); } catch (e) { console.error('renderPlaces:', e); }
    try { renderHotels(); } catch (e) { console.error('renderHotels:', e); }
    try { renderBookings(); } catch (e) { console.error('renderBookings:', e); }

    syncFromHash();
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }

  function switchTab(tabName) {
    if (!els.tabs[tabName]) return;
    state.activeTab = tabName;
    Object.entries(els.tabs).forEach(([key, el]) => {
      el.classList.toggle('hidden', key !== tabName);
    });
    document.querySelectorAll('.bottom-nav .nav-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === tabName);
    });
    window.scrollTo(0, 0);
  }

  function renderHome() {
    const places = state.data.places || [];
    const totalCards = places.reduce((acc, p) => acc + p.cards.length, 0);
    const readyPlaces = places.filter((p) => p.cards.length > 0);
    const mapCount = places.filter((p) => p.mapImage).length;

    els.statPlaces.textContent = `${readyPlaces.length} spots • ${totalCards} cards`;
    if (els.placesCountPill) {
      els.placesCountPill.textContent = `${totalCards} cards • ${mapCount} maps`;
    }

    if (state.trip) {
      const days = state.trip.itinerary?.length || 0;
      const hotels = state.trip.hotels?.length || 0;
      const bookingTotal = (state.trip.flights?.length || 0) + (state.trip.bookings?.length || 0);
      els.statDays.textContent = `${days} days planned`;
      els.statHotels.textContent = `${hotels} stays • JP address`;
      els.statBookings.textContent = `${bookingTotal} items saved`;

      els.itineraryBadge.textContent = state.trip.itineraryBadge || state.trip.tripDates;
      els.hotelsBadge.textContent = state.trip.hotelsBadge || state.trip.tripDates;
      els.bookingsBadge.textContent = state.trip.bookingsBadge || state.trip.tripDates;
    }

    els.homeFeatured.innerHTML = '';
    readyPlaces.forEach((place) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'featured-mini';
      btn.innerHTML = `
        <img src="${withVer(place.cover)}" alt="${place.title}" loading="lazy" />
        <div class="featured-mini-body">
          <div class="featured-mini-area">${place.area}</div>
          <div class="featured-mini-title">${place.title}</div>
        </div>
      `;
      btn.addEventListener('click', () => openViewer(place, 0));
      els.homeFeatured.appendChild(btn);
    });
  }

  function renderItinerary() {
    if (!state.trip || !state.trip.itinerary) return;
    const days = state.trip.itinerary;

    els.dayFilters.innerHTML = '';
    days.forEach((d) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const shortDate = (d.date || '').split(',')[0].trim();
      btn.className = 'filter-pill day-pill' + (d.day === state.selectedDay ? ' active' : '');
      btn.innerHTML = `<span class="day-pill-top">Day ${d.day} • ${shortDate}</span><span class="day-pill-sub">${d.region}</span>`;
      btn.addEventListener('click', () => {
        state.selectedDay = d.day;
        renderItinerary();
      });
      els.dayFilters.appendChild(btn);
    });

    const activeDay = days.find((d) => d.day === state.selectedDay) || days[0];
    els.itineraryList.innerHTML = '';
    if (!activeDay) return;

    const panel = document.createElement('article');
    panel.className = 'info-panel';

    const itemsHtml = activeDay.items
      .map((item, idx) => {
        const linkedPlace = item.placeId
          ? state.data.places.find((p) => p.id === item.placeId && p.cards.length > 0)
          : null;
        const btnLabel = linkedPlace && linkedPlace.cards.length === 1 ? 'Open Map →' : 'Open Place Guide →';
        const placeBtnHtml = linkedPlace
          ? `<button class="guide-jump-btn" type="button" data-open-place="${linkedPlace.id}">${btnLabel}</button>`
          : '';
        const docBtnHtml = item.docId && state.trip.documents?.[item.docId]
          ? `<button class="guide-jump-btn guide-jump-secondary" type="button" data-open-doc="${item.docId}">${item.docLabel || 'Open Timetable →'}</button>`
          : '';
        const mapsBtnHtml = item.mapsUrl
          ? `<a class="guide-jump-btn guide-jump-outline" href="${item.mapsUrl}" target="_blank" rel="noopener">${item.mapsLabel || 'Open Map ↗'}</a>`
          : '';
        const actionsHtml = (placeBtnHtml || docBtnHtml || mapsBtnHtml)
          ? `<div class="timeline-actions">${docBtnHtml}${mapsBtnHtml}${placeBtnHtml}</div>`
          : '';
        return `
          <div class="timeline-item">
            <div class="time-col">${item.time}</div>
            <div class="timeline-body">
              <div class="timeline-title">${item.title}</div>
              <div class="timeline-note">${item.note}</div>
              ${actionsHtml}
            </div>
          </div>
        `;
      })
      .join('');

    panel.innerHTML = `
      <div class="day-banner">
        <h3 class="day-title">${activeDay.title}</h3>
        <span class="area-tag">${activeDay.date}</span>
      </div>
      ${itemsHtml}
    `;

    panel.querySelectorAll('[data-open-place]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const place = state.data.places.find((p) => p.id === btn.dataset.openPlace);
        if (place) openViewer(place, 0);
      });
    });

    panel.querySelectorAll('[data-open-doc]').forEach((btn) => {
      btn.addEventListener('click', () => openDocument(btn.dataset.openDoc));
    });

    els.itineraryList.appendChild(panel);
  }

  function renderHotels() {
    if (!state.trip || !state.trip.hotels) return;
    els.hotelsList.innerHTML = '';

    state.trip.hotels.forEach((h) => {
      const card = document.createElement('article');
      card.className = 'info-panel';
      const notesHtml = (h.notes || []).map((n) => `<li>${n}</li>`).join('');
      const shuttleHtml = h.shuttle
        ? `
          <div class="shuttle-box">
            <div class="shuttle-heading">🚌 ${h.shuttle.title}</div>
            <div class="shuttle-subhead">From Narita Airport → Hotel</div>
            <ul class="shuttle-list">${(h.shuttle.toHotel || []).map((line) => `<li>${line}</li>`).join('')}</ul>
            <div class="shuttle-subhead">From Hotel → Narita Airport</div>
            <ul class="shuttle-list">${(h.shuttle.toAirport || []).map((line) => `<li>${line}</li>`).join('')}</ul>
          </div>
        `
        : '';
      const doc = h.docId ? state.trip.documents?.[h.docId] : null;
      const docActionsHtml = doc
        ? `
          <button class="action-link action-link-secondary" type="button" data-open-doc="${doc.id}">Shuttle Timetable &amp; Map</button>
          ${doc.pdf ? `<a class="action-link action-link-outline" href="${doc.pdf}" target="_blank" rel="noopener">PDF ↗</a>` : ''}
        `
        : '';
      card.innerHTML = `
        <div class="place-meta-top">
          <span class="area-tag">${h.city}</span>
          <span class="card-count-badge">${h.dates}</span>
        </div>
        <h3 class="place-title">${h.name}</h3>
        <p class="place-subtitle">Check-in ${h.checkIn} • Check-out ${h.checkOut}</p>
        <p class="place-subtitle" style="margin-top:6px;">${h.addressEn}</p>
        <div class="jp-address-box">
          <div class="jp-address-label">Show to Taxi Driver (JP Address)</div>
          <div class="jp-address-text">${h.addressJp}</div>
        </div>
        ${shuttleHtml}
        <ul class="meta-list">${notesHtml}</ul>
        <div class="action-row">
          <a class="action-link" href="${h.mapsUrl}" target="_blank" rel="noopener">Open in Google Maps ↗</a>
          ${docActionsHtml}
        </div>
      `;
      card.querySelectorAll('[data-open-doc]').forEach((btn) => {
        btn.addEventListener('click', () => openDocument(btn.dataset.openDoc));
      });
      els.hotelsList.appendChild(card);
    });
  }

  function renderBookings() {
    if (!state.trip) return;
    const bookingTabs = ['All', 'Flights', 'Car Rental', 'Ski & Activities', 'Insurance & SOS'];
    if (els.bookingFilters) {
      els.bookingFilters.innerHTML = '';
      bookingTabs.forEach((tab) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'filter-pill' + (tab === state.selectedBookingTab ? ' active' : '');
        btn.textContent = tab;
        btn.addEventListener('click', () => {
          state.selectedBookingTab = tab;
          renderBookings();
        });
        els.bookingFilters.appendChild(btn);
      });
    }

    els.bookingsList.innerHTML = '';
    const activeTab = state.selectedBookingTab;

    if (activeTab === 'All' || activeTab === 'Flights') {
      (state.trip.flights || []).forEach((f) => {
        const card = document.createElement('article');
        card.className = 'info-panel';
        const docBtnHtml = f.docId && state.trip.documents?.[f.docId]
          ? `<button class="guide-jump-btn guide-jump-secondary" type="button" data-open-doc="${f.docId}">${f.docLabel || 'Open Timetable →'}</button>`
          : '';
        card.innerHTML = `
          <div class="place-meta-top">
            <span class="area-tag">${f.leg}</span>
            <span class="card-count-badge">${f.date}</span>
          </div>
          <div class="flight-route">${f.route}</div>
          <div class="place-subtitle">${f.airline}</div>
          <div class="flight-times">
            <span>Dep: ${f.depart}</span>
            <span>Arr: ${f.arrive}</span>
          </div>
          <p class="place-subtitle" style="margin-top:8px;">${f.terminal}</p>
          ${docBtnHtml}
        `;
        card.querySelectorAll('[data-open-doc]').forEach((btn) => {
          btn.addEventListener('click', () => openDocument(btn.dataset.openDoc));
        });
        els.bookingsList.appendChild(card);
      });
    }

    const filteredBookings = (state.trip.bookings || []).filter((b) => {
      if (activeTab === 'All') return true;
      if (activeTab === 'Flights') return false;
      return (b.tab || b.category) === activeTab;
    });

    filteredBookings.forEach((b) => {
      const card = document.createElement('article');
      card.className = 'info-panel';
      const callHtml = b.callLinks && b.callLinks.length
        ? `<div class="sos-call-row">${b.callLinks.map((c) => `<a class="sos-call-btn${c.primary ? ' is-primary' : ''}" href="tel:${c.tel}">${c.label}</a>`).join('')}</div>`
        : '';
      const stepsHtml = b.steps && b.steps.length
        ? `<div class="sos-steps-box">${b.stepsTitle ? `<div class="sos-subhead">${b.stepsTitle}</div>` : ''}<ul class="sos-steps-list">${b.steps.map((st) => `<li>${st}</li>`).join('')}</ul></div>`
        : '';
      const specsHtml = b.specs && b.specs.length
        ? `${b.specsTitle ? `<div class="specs-heading">${b.specsTitle}</div>` : ''}<dl class="booking-specs">${b.specs.map((s) => `<div class="spec-row"><dt>${s.label}</dt><dd>${s.value}</dd></div>`).join('')}</dl>`
        : '';
      const footnoteHtml = b.footnote
        ? `<p class="booking-footnote">${b.footnote}</p>`
        : '';
      const linksHtml = (b.links || [])
        .map((l) => `<a class="action-link" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`)
        .join('');
      const mapsBtnHtml = b.mapsUrl
        ? `<a class="action-link" href="${b.mapsUrl}" target="_blank" rel="noopener">${b.mapsLabel || 'Open in Google Maps ↗'}</a>`
        : '';
      const docBtnHtml = b.docId && state.trip.documents?.[b.docId]
        ? `<button class="action-link action-link-secondary" type="button" data-open-doc="${b.docId}">${b.docLabel || 'View Document'}</button>`
        : '';
      const actionRowHtml = (linksHtml || mapsBtnHtml || docBtnHtml)
        ? `<div class="action-row">${linksHtml}${mapsBtnHtml}${docBtnHtml}</div>`
        : '';
      card.innerHTML = `
        <div class="place-meta-top">
          <span class="area-tag">${b.category}</span>
          <span class="card-count-badge">${b.status}</span>
        </div>
        <h3 class="place-title" style="font-size:17px;">${b.title}</h3>
        <p class="place-subtitle">${b.date}</p>
        <p class="timeline-note" style="margin-top:6px;">${b.detail}</p>
        ${callHtml}
        ${stepsHtml}
        ${specsHtml}
        ${footnoteHtml}
        ${actionRowHtml}
      `;
      card.querySelectorAll('[data-open-doc]').forEach((btn) => {
        btn.addEventListener('click', () => openDocument(btn.dataset.openDoc));
      });
      els.bookingsList.appendChild(card);
    });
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
          : `${readyCount} cards${place.mapImage ? ' + Map' : ''}`;

      const thumbHtml = place.cover
        ? `<img class="place-thumb" src="${withVer(place.cover)}" alt="${place.title}" loading="lazy" />`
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

  function openDocument(docId) {
    const doc = state.trip?.documents?.[docId];
    if (!doc) return;
    const pseudoPlace = {
      id: doc.id,
      title: doc.title,
      mapImage: null,
      cards: [
        {
          number: '01',
          shortLabel: 'Timetable & Map',
          title: doc.subtitle || doc.title,
          image: doc.image
        }
      ]
    };
    openViewer(pseudoPlace, 0, false);
  }

  function openViewer(place, index = 0, pushHash = true) {
    state.activePlace = place;
    state.activeIndex = Math.max(0, Math.min(index, place.cards.length - 1));
    state.isMapOpen = false;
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
      els.cardImage.src = withVer(place.mapImage);
      els.cardImage.alt = `${place.title} — Top-View Map`;
      els.viewerCardCounter.textContent = 'Top-View Map • Tap Map to return';
      els.prevBtn.disabled = true;
      els.nextBtn.disabled = true;
      els.jumpBar.querySelectorAll('.jump-pill').forEach((pill) => pill.classList.remove('active'));
      return;
    }

    const card = place.cards[state.activeIndex];
    els.cardImage.src = withVer(card.image);
    els.cardImage.alt = `${place.title} — ${card.title}`;

    const total = String(place.cards.length).padStart(2, '0');
    els.viewerCardCounter.textContent = `${card.number} / ${total} • ${card.title}`;

    els.prevBtn.disabled = state.activeIndex === 0;
    els.nextBtn.disabled = state.activeIndex === place.cards.length - 1;

    [state.activeIndex - 1, state.activeIndex + 1].forEach((i) => {
      if (place.cards[i]) {
        const img = new Image();
        img.src = withVer(place.cards[i].image);
      }
    });
    if (place.mapImage) {
      const mapImg = new Image();
      mapImg.src = withVer(place.mapImage);
    }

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
      './data/places.js',
      './data/trip.js'
    ];
    state.data.places.forEach((p) => {
      if (p.cover) urls.push(withVer(p.cover));
      if (p.mapImage) urls.push(withVer(p.mapImage));
      p.cards.forEach((c) => urls.push(withVer(c.image)));
    });
    Object.values(state.trip?.documents || {}).forEach((doc) => {
      if (doc.image) urls.push(withVer(doc.image));
    });

    try {
      const cache = await caches.open('sendai-guide-v37');
      await cache.addAll([...new Set(urls)]);
      els.offlineBtn.classList.add('is-ready');
      els.offlineLabel.textContent = 'Offline Ready ✓';
    } catch (err) {
      els.offlineLabel.textContent = 'Retry Offline';
      console.error(err);
    }
  }

  els.backBtn.addEventListener('click', () => {
    if (state.isMapOpen) toggleMapView(false);
    else closeViewer(true);
  });
  els.mapBtn.addEventListener('click', () => toggleMapView());
  els.prevBtn.addEventListener('click', () => stepCard(-1));
  els.nextBtn.addEventListener('click', () => stepCard(1));
  els.zoomBtn.addEventListener('click', () => setZoom(!state.isZoomed));
  els.offlineBtn.addEventListener('click', saveAllOffline);

  els.stage.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    state.touchStartX = e.touches[0].clientX;
    state.touchStartY = e.touches[0].clientY;
    state.touchDeltaX = 0;
  }, { passive: true });

  els.stage.addEventListener('touchmove', (e) => {
    if (state.isZoomed || state.isMapOpen || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - state.touchStartX;
    const dy = e.touches[0].clientY - state.touchStartY;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) {
      state.touchDeltaX = dx;
      els.cardFrame.style.transition = 'none';
      els.cardFrame.style.transform = `translateX(${dx * 0.35}px)`;
    }
  }, { passive: true });

  els.stage.addEventListener('touchend', () => {
    els.cardFrame.style.transition = '';
    els.cardFrame.style.transform = '';
    if (!state.isZoomed && !state.isMapOpen && Math.abs(state.touchDeltaX) > 45) {
      stepCard(state.touchDeltaX < 0 ? 1 : -1);
    }
    state.touchDeltaX = 0;
  });

  els.cardImage.addEventListener('click', () => {
    const now = Date.now();
    if (now - state.lastTapTime < 280) {
      setZoom(!state.isZoomed);
    }
    state.lastTapTime = now;
  });

  window.addEventListener('keydown', (e) => {
    if (!state.activePlace) return;
    if (e.key === 'ArrowRight') stepCard(1);
    if (e.key === 'ArrowLeft') stepCard(-1);
    if (e.key === 'Escape') {
      if (state.isZoomed) setZoom(false);
      else if (state.isMapOpen) toggleMapView(false);
      else closeViewer(true);
    }
  });

  window.addEventListener('hashchange', syncFromHash);

  init();
})();
