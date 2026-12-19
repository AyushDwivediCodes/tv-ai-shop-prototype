/**
 * 10-Foot AI TV Shopping Prototype — State, D-Pad Engine & PM Telemetry
 * Independent 0-to-1 Product Concept by Ayush Dwivedi
 * Strictly zero external runtime dependencies; relative asset paths for GitHub Pages.
 */

(function () {
  "use strict";

  /* ------------------------------------------------------------------ */
  /* Curated Lookbook & Pause-to-Shop Catalog (US Market)               */
  /* ------------------------------------------------------------------ */
  const LOOKS = [
    {
      id: "nyc",
      cityLabel: "NYC · 54°F Rainy · Minimalist",
      title: "SoHo Rainproof Tailoring",
      image: "./assets/look-nyc.jpg",
      rationale:
        "Curated for rainy Manhattan mornings · Waterproof wool-blend layers matched to your local forecast and minimalist palette.",
      items: [
        {
          id: "nyc-coat",
          category: "Outerwear",
          designer: { brand: "COS", name: "Double-Breasted Wool Trench", price: 390, fit: "94% fit match · M" },
          budget: { brand: "Uniqlo U", name: "Belted Storm Trench Coat", price: 129, fit: "92% fit match · M" }
        },
        {
          id: "nyc-knit",
          category: "Knitwear",
          designer: { brand: "Theory", name: "Ivory Merino Turtleneck", price: 245, fit: "95% fit match · M" },
          budget: { brand: "Everlane", name: "Cashmere-Feel Rib Turtleneck", price: 88, fit: "91% fit match · M" }
        },
        {
          id: "nyc-pant",
          category: "Tailoring",
          designer: { brand: "Vince", name: "Cropped Pleated Wool Trouser", price: 295, fit: "93% fit match · 6" },
          budget: { brand: "Mango", name: "Tailored Ankle Cigarette Pant", price: 79, fit: "90% fit match · 6" }
        },
        {
          id: "nyc-boot",
          category: "Footwear",
          designer: { brand: "Stuart Weitzman", name: "Weatherproof Chelsea Boot", price: 540, fit: "96% fit match · 8" },
          budget: { brand: "Sam Edelman", name: "Sleek Leather Lug Boot", price: 138, fit: "92% fit match · 8" }
        }
      ]
    },
    {
      id: "la",
      cityLabel: "LA · 76°F Golden Hour · Quiet Luxury",
      title: "Silver Lake Sunset Linen",
      image: "./assets/look-la.jpg",
      rationale:
        "Light, breathable neutrals tuned for warm Southern California evenings · Effortless silhouette from rooftop drinks to dinner.",
      items: [
        {
          id: "la-blazer",
          category: "Tailoring",
          designer: { brand: "Reformation", name: "Relaxed Cream Linen Blazer", price: 298, fit: "95% fit match · M" },
          budget: { brand: "Zara", name: "Single-Breasted Linen Jacket", price: 109, fit: "91% fit match · M" }
        },
        {
          id: "la-tank",
          category: "Essentials",
          designer: { brand: "Toteme", name: "Fine Ribbed Silk-Cotton Tank", price: 160, fit: "94% fit match · S" },
          budget: { brand: "Abercrombie", name: "Sculpt Rib Knit Tank", price: 39, fit: "93% fit match · S" }
        },
        {
          id: "la-pant",
          category: "Trousers",
          designer: { brand: "Aritzia", name: "Effortless Sand Wide-Leg Pant", price: 148, fit: "97% fit match · 6" },
          budget: { brand: "H&M", name: "Tailored Flowy Wide Trouser", price: 54, fit: "90% fit match · 6" }
        },
        {
          id: "la-shades",
          category: "Eyewear",
          designer: { brand: "Oliver Peoples", name: "Tortoiseshell Acetate Frames", price: 415, fit: "Universal Bridge" },
          budget: { brand: "Quay Australia", name: "Classic Tortoise Oval Shades", price: 75, fit: "Universal Bridge" }
        }
      ]
    },
    {
      id: "austin",
      cityLabel: "Austin · 68°F Evening · Streetwear",
      title: "Eastside Dusk Utility",
      image: "./assets/look-austin.jpg",
      rationale:
        "Built for cool Texas patio nights · Structured utility layering balanced with clean tonal sneakers for weekend versatility.",
      items: [
        {
          id: "atx-shirt",
          category: "Outerwear",
          designer: { brand: "Buck Mason", name: "Washed Olive Utility Overshirt", price: 185, fit: "96% fit match · L" },
          budget: { brand: "Gap", name: "Heavy Twill Chore Jacket", price: 89, fit: "92% fit match · L" }
        },
        {
          id: "atx-tee",
          category: "Essentials",
          designer: { brand: "Lady White Co.", name: "Heavyweight Off-White Tee", price: 72, fit: "95% fit match · L" },
          budget: { brand: "Uniqlo", name: "AIRism Heavy Crew Tee", price: 24, fit: "94% fit match · L" }
        },
        {
          id: "atx-pant",
          category: "Bottoms",
          designer: { brand: "Todd Snyder", name: "Relaxed Tapered Chino", price: 198, fit: "93% fit match · 32" },
          budget: { brand: "Everlane", name: "Organic Tapered Chino", price: 88, fit: "91% fit match · 32" }
        },
        {
          id: "atx-shoe",
          category: "Footwear",
          designer: { brand: "Common Projects", name: "Warm Taupe Suede Runner", price: 465, fit: "94% fit match · 10" },
          budget: { brand: "New Balance", name: "574 Heritage Suede Sneaker", price: 95, fit: "95% fit match · 10" }
        }
      ]
    }
  ];

  // Exact garment coordinates verified against ./assets/scene-pause.jpg
  const PAUSE_SCENE = {
    id: "after-hours-s2e04",
    title: "AFTER HOURS · S2 E04 Wardrobe",
    image: "./assets/scene-pause.jpg",
    items: [
      {
        id: "ps-coat",
        idx: 1,
        x: 31,
        y: 66,
        category: "Outerwear",
        matchPct: 96,
        designer: { brand: "Max Mara", name: "Double-Faced Camel Wool Overcoat", price: 1290, fit: "94% fit match · M" },
        budget: { brand: "Banana Republic", name: "AI Similar · Camel Blend Coat", price: 118, fit: "91% fit match · M" }
      },
      {
        id: "ps-knit",
        idx: 2,
        x: 41,
        y: 60,
        category: "Knitwear",
        matchPct: 95,
        designer: { brand: "Khaite", name: "Ivory Silk-Blend Turtleneck", price: 680, fit: "95% fit match · S" },
        budget: { brand: "COS", name: "AI Similar · Ribbed Merino Knit", price: 89, fit: "93% fit match · S" }
      },
      {
        id: "ps-watch",
        idx: 3,
        x: 50,
        y: 83,
        category: "Timepiece",
        matchPct: 92,
        designer: { brand: "Omega", name: "Brushed Steel Automatic 34mm", price: 4200, fit: "Adjustable Link" },
        budget: { brand: "Seiko", name: "AI Similar · Essentials Steel Watch", price: 119, fit: "Adjustable Link" }
      },
      {
        id: "ps-tote",
        idx: 4,
        x: 75,
        y: 64,
        category: "Leather Goods",
        matchPct: 94,
        designer: { brand: "Cuyana", name: "Structured Cognac Leather Tote", price: 348, fit: "Fits 14\" laptop" },
        budget: { brand: "Mango", name: "AI Similar · Structured Faux Tote", price: 79, fit: "Fits 14\" laptop" }
      }
    ]
  };

  /* ------------------------------------------------------------------ */
  /* Application State                                                  */
  /* ------------------------------------------------------------------ */
  const state = {
    mode: "ambient",          // "ambient" | "pause"
    lookIndex: 0,             // 0..2
    budgetTier: "designer",   // "designer" | "budget"
    abVariant: "A",           // "A" (rail) | "B" (single hero)
    pauseSelectedIdx: 0,      // 0..3
    drawerOpen: false,
    modalOpen: false,
    telemetryOpen: false,
    handoffContext: null,     // { label, price }
    highlightItemId: null,
    metrics: {
      impressions: 1,
      dwell: 0,
      opened: 0,
      swaps: 0,
      qr: 0,
      reserved: 0
    },
    seenViews: new Set(["ambient-0"])
  };

  let dwellTimer = null;
  let toastTimer = null;

  /* ------------------------------------------------------------------ */
  /* DOM References                                                     */
  /* ------------------------------------------------------------------ */
  const $ = (sel) => document.querySelector(sel);
  const bgImage = $("#bg-image");
  const viewAmbient = $("#view-ambient");
  const viewPause = $("#view-pause");
  const btnModeAmbient = $("#btn-mode-ambient");
  const btnModePause = $("#btn-mode-pause");
  const btnAbToggle = $("#btn-ab-toggle");
  const abBadgeText = $("#ab-badge-text");
  const lookCounter = $("#look-counter");
  const lookTitle = $("#look-title");
  const lookRationale = $("#look-rationale");
  const budgetBtnLabel = $("#budget-btn-label");
  const tierIndicator = $("#tier-indicator");
  const ambientRail = $("#ambient-items-rail");
  const ambientSingleHero = $("#ambient-single-hero");
  const hotspotLayer = $("#hotspot-layer");
  const pauseItemName = $("#pause-item-name");
  const pauseItemMeta = $("#pause-item-meta");
  const pauseItemPrice = $("#pause-item-price");
  const btnPauseMatchToggle = $("#btn-pause-match-toggle");
  const drawerBackdrop = $("#drawer-backdrop");
  const shopDrawer = $("#shop-drawer");
  const drawerEyebrow = $("#drawer-eyebrow");
  const drawerTitle = $("#drawer-title");
  const drawerItemsList = $("#drawer-items-list");
  const drawerTotalLabel = $("#drawer-total-label");
  const drawerTotalPrice = $("#drawer-total-price");
  const handoffModal = $("#handoff-modal");
  const handoffItemLabel = $("#handoff-item-label");
  const handoffItemPrice = $("#handoff-item-price");
  const pairingCodeEl = $("#pairing-code");
  const telemetryPanel = $("#telemetry-panel");
  const toastEl = $("#toast");

  /* ------------------------------------------------------------------ */
  /* Helpers                                                            */
  /* ------------------------------------------------------------------ */
  const fmtUSD = (n) => "$" + Number(n).toLocaleString("en-US");

  function currentCatalog() {
    return state.mode === "ambient" ? LOOKS[state.lookIndex] : PAUSE_SCENE;
  }

  function itemForTier(item) {
    return state.budgetTier === "budget" ? item.budget : item.designer;
  }

  function showToast(msg, duration = 3400) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), duration);
  }

  function scheduleDwellCount() {
    clearTimeout(dwellTimer);
    dwellTimer = setTimeout(() => {
      state.metrics.dwell += 1;
      renderMetrics();
    }, 3000);
  }

  function recordImpression(viewKey) {
    if (!state.seenViews.has(viewKey)) {
      state.seenViews.add(viewKey);
      state.metrics.impressions += 1;
    } else {
      state.metrics.impressions += 1;
    }
    scheduleDwellCount();
    renderMetrics();
  }

  function randomPairingCode() {
    return String(1000 + Math.floor(Math.random() * 9000));
  }

  /* ------------------------------------------------------------------ */
  /* Rendering                                                          */
  /* ------------------------------------------------------------------ */
  function setBackgroundImage(src) {
    if (bgImage.getAttribute("src") === src) return;
    bgImage.classList.add("fading");
    setTimeout(() => {
      bgImage.src = src;
      bgImage.onload = () => bgImage.classList.remove("fading");
      // Fallback in case browser serves immediately from cache
      setTimeout(() => bgImage.classList.remove("fading"), 90);
    }, 120);
  }

  function renderAmbient() {
    const look = LOOKS[state.lookIndex];
    setBackgroundImage(look.image);

    document.querySelectorAll(".persona-pill").forEach((pill, i) => {
      const active = i === state.lookIndex;
      pill.classList.toggle("active", active);
      pill.setAttribute("aria-selected", String(active));
    });

    lookCounter.textContent = `Look 0${state.lookIndex + 1} / 0${LOOKS.length}`;
    lookTitle.textContent = look.title;
    lookRationale.textContent = look.rationale;

    const isBudget = state.budgetTier === "budget";
    budgetBtnLabel.textContent = isBudget ? "View designer pieces" : "View under $150";
    tierIndicator.textContent = isBudget
      ? "Under $150 selection"
      : "Designer selection";

    // Variant A: Multi-card rail (3–4 hero pieces)
    ambientRail.innerHTML = look.items
      .map((item) => {
        const d = itemForTier(item);
        return `
          <button class="rail-card focusable" data-nav="rail" data-item-id="${item.id}" type="button">
            <span class="rail-cat">${item.category}</span>
            <span class="rail-name">${d.name}</span>
            <span class="rail-meta">
              <span>${d.brand}</span>
              <span class="rail-price">${fmtUSD(d.price)}</span>
            </span>
          </button>
        `;
      })
      .join("");

    // Variant B: Single-Hero Editorial Spotlight
    const heroItem = look.items[0];
    const hd = itemForTier(heroItem);
    ambientSingleHero.innerHTML = `
      <div class="hero-card-badge">
        <span>Hero Pick · ${heroItem.category}</span>
        <span>${hd.fit}</span>
      </div>
      <h2 class="hero-card-name">${hd.name}</h2>
      <p class="hero-card-desc">
        See the featured piece or open the look to browse the rest of the outfit.
      </p>
      <div class="hero-card-row">
        <div>
          <div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.08em;">${hd.brand}</div>
          <div class="hero-card-price">${fmtUSD(hd.price)}</div>
        </div>
        <button class="btn-primary btn-sm focusable" data-nav="rail" data-item-id="${heroItem.id}" type="button">
          Inspect Look (+3 pieces)
        </button>
      </div>
    `;

    ambientRail.querySelectorAll(".rail-card").forEach((btn) => {
      btn.addEventListener("click", () => openDrawer(btn.dataset.itemId));
    });
    const heroBtn = ambientSingleHero.querySelector("button");
    if (heroBtn) {
      heroBtn.addEventListener("click", () => openDrawer(heroBtn.dataset.itemId));
    }
  }

  function renderPauseScene() {
    setBackgroundImage(PAUSE_SCENE.image);
    const isBudget = state.budgetTier === "budget";

    hotspotLayer.innerHTML = PAUSE_SCENE.items
      .map((item, i) => {
        const d = itemForTier(item);
        const active = i === state.pauseSelectedIdx;
        return `
          <button
            class="hotspot focusable ${active ? "active" : ""}"
            data-nav="hotspot"
            data-hotspot-idx="${i}"
            style="left:${item.x}%; top:${item.y}%;"
            type="button"
            aria-label="Inspect ${d.name} for ${fmtUSD(d.price)}"
          >
            <span class="hotspot-pulse">${item.idx}</span>
            <span class="hotspot-label">
              <span class="hotspot-name">${item.category}</span>
              <span class="hotspot-price">${fmtUSD(d.price)}</span>
            </span>
          </button>
        `;
      })
      .join("");

    hotspotLayer.querySelectorAll(".hotspot").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pauseSelectedIdx = Number(btn.dataset.hotspotIdx);
        renderPauseScene();
      });
    });

    const selected = PAUSE_SCENE.items[state.pauseSelectedIdx];
    const sd = itemForTier(selected);
    pauseItemName.textContent = sd.name;
    pauseItemMeta.textContent = `${sd.brand} · ${sd.fit}`;
    pauseItemPrice.textContent = fmtUSD(sd.price);
    btnPauseMatchToggle.textContent = isBudget ? "View exact match" : "View under $150";
  }

  function renderDrawer() {
    const cat = currentCatalog();
    drawerEyebrow.textContent =
      state.mode === "ambient" ? "Ambient Lookbook · Shop This Look" : "Pause-to-Shop · Detected Wardrobe";
    drawerTitle.textContent = cat.title;

    document.querySelectorAll(".seg-opt").forEach((opt) => {
      opt.classList.toggle("active", opt.dataset.tier === state.budgetTier);
    });

    let total = 0;
    drawerItemsList.innerHTML = cat.items
      .map((item) => {
        const d = itemForTier(item);
        total += d.price;
        const hi = state.highlightItemId === item.id;
        return `
          <div class="drawer-item ${hi ? "highlighted" : ""}">
            <div class="di-top">
              <div>
                <div class="di-brand">${d.brand} · ${item.category}</div>
                <div class="di-name">${d.name}</div>
              </div>
              <div class="di-price">${fmtUSD(d.price)}</div>
            </div>
            <div class="di-badges">
              <span class="di-badge fit">${d.fit}</span>
              <span class="di-badge">${state.budgetTier === "budget" ? "Accessible Swap" : "Curated Pick"}</span>
            </div>
            <div class="di-actions">
              <button class="btn-secondary btn-sm focusable" data-nav="drawer-item" data-send-item="${item.id}" type="button">
                Send Item to Phone
              </button>
            </div>
          </div>
        `;
      })
      .join("");

    drawerItemsList.querySelectorAll("[data-send-item]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = cat.items.find((it) => it.id === btn.dataset.sendItem);
        if (!found) return;
        const d = itemForTier(found);
        openHandoff(d.name, d.price);
      });
    });

    drawerTotalLabel.textContent = `Full Look Total (${cat.items.length} items)`;
    drawerTotalPrice.textContent = fmtUSD(total);
  }

  function renderMetrics() {
    const m = state.metrics;
    $("#m-impressions").textContent = m.impressions;
    $("#m-dwell").textContent = m.dwell;
    $("#m-opened").textContent = m.opened;
    $("#m-swaps").textContent = m.swaps;
    $("#m-qr").textContent = m.qr;
    $("#m-reserved").textContent = m.reserved;

    const engRate = m.impressions > 0 ? Math.min(100, Math.round((m.opened / m.impressions) * 100)) : 0;
    const convRate = m.opened > 0 ? Math.min(100, Math.round((m.qr / m.opened) * 100)) : 0;
    $("#m-eng-rate").textContent = engRate + "%";
    $("#m-conv-rate").textContent = convRate + "%";
  }

  function renderAB() {
    document.body.classList.toggle("variant-a", state.abVariant === "A");
    document.body.classList.toggle("variant-b", state.abVariant === "B");
    abBadgeText.textContent =
      state.abVariant === "A" ? "Layout A: Product list" : "Layout B: Featured piece";
    $("#ab-opt-a").classList.toggle("active", state.abVariant === "A");
    $("#ab-opt-b").classList.toggle("active", state.abVariant === "B");
  }

  function renderMode() {
    const isPause = state.mode === "pause";
    document.body.classList.toggle("mode-pause", isPause);
    viewAmbient.classList.toggle("active", !isPause);
    viewPause.classList.toggle("active", isPause);
    btnModeAmbient.classList.toggle("active", !isPause);
    btnModePause.classList.toggle("active", isPause);

    if (isPause) {
      renderPauseScene();
    } else {
      renderAmbient();
    }
  }

  /* ------------------------------------------------------------------ */
  /* State Transitions & Actions                                        */
  /* ------------------------------------------------------------------ */
  function setMode(nextMode) {
    if (state.mode === nextMode) return;
    state.mode = nextMode;
    state.highlightItemId = null;
    closeDrawer(true);
    renderMode();
    recordImpression(`${nextMode}-${nextMode === "ambient" ? state.lookIndex : "scene"}`);
  }

  function setLook(idx) {
    state.lookIndex = (idx + LOOKS.length) % LOOKS.length;
    renderAmbient();
    recordImpression(`ambient-${state.lookIndex}`);
  }

  function toggleBudget() {
    state.budgetTier = state.budgetTier === "designer" ? "budget" : "designer";
    state.metrics.swaps += 1;
    renderMetrics();
    renderMode();
    if (state.drawerOpen) renderDrawer();
    showToast(
      state.budgetTier === "budget"
        ? "Swapped to Accessible US alternatives under $150"
        : "Restored Designer / Exact-Match picks",
      2400
    );
  }

  function setAB(variant) {
    if (state.abVariant === variant) return;
    state.abVariant = variant;
    renderAB();
    showToast(
      variant === "A"
        ? "EXP-01 switched to Variant A: Multi-Card Rail"
        : "EXP-01 switched to Variant B: Single-Hero Editorial",
      2400
    );
  }

  function openDrawer(highlightItemId = null) {
    state.drawerOpen = true;
    state.highlightItemId = highlightItemId;
    state.metrics.opened += 1;
    renderMetrics();
    renderDrawer();
    drawerBackdrop.classList.remove("hidden");
    shopDrawer.classList.remove("hidden");
    setTimeout(() => {
      const firstBtn = shopDrawer.querySelector(".focusable");
      if (firstBtn) firstBtn.focus();
    }, 30);
  }

  function closeDrawer(silent = false) {
    if (!state.drawerOpen && silent) return;
    state.drawerOpen = false;
    drawerBackdrop.classList.add("hidden");
    shopDrawer.classList.add("hidden");
  }

  function openHandoff(label, price) {
    state.modalOpen = true;
    state.handoffContext = { label, price };
    state.metrics.qr += 1;
    renderMetrics();
    handoffItemLabel.textContent = label;
    handoffItemPrice.textContent = fmtUSD(price);
    pairingCodeEl.textContent = randomPairingCode();
    handoffModal.classList.remove("hidden");
    setTimeout(() => {
      const sim = $("#btn-simulate-scan");
      if (sim) sim.focus();
    }, 30);
  }

  function closeHandoff() {
    state.modalOpen = false;
    handoffModal.classList.add("hidden");
  }

  function simulatePhoneScan() {
    state.metrics.reserved += 1;
    renderMetrics();
    closeHandoff();
    closeDrawer(true);
    const label = state.handoffContext ? state.handoffContext.label : "Your selection";
    showToast(`✓ Reserved on phone: "${label}" held for 15:00 min (simulated mobile handoff)`, 4200);
  }

  function toggleTelemetry() {
    state.telemetryOpen = !state.telemetryOpen;
    telemetryPanel.classList.toggle("hidden", !state.telemetryOpen);
    renderMetrics();
  }

  /* ------------------------------------------------------------------ */
  /* 10-Foot D-Pad Focus & Navigation Engine                            */
  /* ------------------------------------------------------------------ */
  function getVisibleFocusables() {
    let scope = document;
    if (state.modalOpen) scope = handoffModal;
    else if (state.drawerOpen) scope = shopDrawer;

    return Array.from(scope.querySelectorAll(".focusable")).filter((el) => {
      if (el.closest(".hidden")) return false;
      const style = window.getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden") return false;
      const rect = el.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    });
  }

  function moveFocus(direction) {
    const items = getVisibleFocusables();
    if (!items.length) return;

    const current = document.activeElement;
    if (!items.includes(current)) {
      items[0].focus();
      return;
    }

    // Special ergonomic rule: in Ambient view, ArrowRight on body/non-row advances looks easily
    const cRect = current.getBoundingClientRect();
    const cx = cRect.left + cRect.width / 2;
    const cy = cRect.top + cRect.height / 2;

    let best = null;
    let bestScore = Infinity;

    for (const el of items) {
      if (el === current) continue;
      const r = el.getBoundingClientRect();
      const ex = r.left + r.width / 2;
      const ey = r.top + r.height / 2;
      const dx = ex - cx;
      const dy = ey - cy;

      const valid =
        (direction === "ArrowRight" && dx > 12) ||
        (direction === "ArrowLeft" && dx < -12) ||
        (direction === "ArrowDown" && dy > 12) ||
        (direction === "ArrowUp" && dy < -12);

      if (!valid) continue;

      const primary = direction === "ArrowLeft" || direction === "ArrowRight" ? Math.abs(dx) : Math.abs(dy);
      const secondary = direction === "ArrowLeft" || direction === "ArrowRight" ? Math.abs(dy) : Math.abs(dx);
      const score = primary + secondary * 2.1;

      if (score < bestScore) {
        bestScore = score;
        best = el;
      }
    }

    if (best) {
      best.focus();
      if (state.mode === "pause" && best.dataset.hotspotIdx !== undefined) {
        state.pauseSelectedIdx = Number(best.dataset.hotspotIdx);
        // Update preview card smoothly without rebuilding active hotspot DOM
        const selected = PAUSE_SCENE.items[state.pauseSelectedIdx];
        const sd = itemForTier(selected);
        pauseItemName.textContent = sd.name;
        pauseItemMeta.textContent = `${sd.brand} · ${sd.fit}`;
        pauseItemPrice.textContent = fmtUSD(sd.price);
        hotspotLayer.querySelectorAll(".hotspot").forEach((h, i) => {
          h.classList.toggle("active", i === state.pauseSelectedIdx);
        });
      }
    } else if (state.mode === "ambient" && !state.drawerOpen && !state.modalOpen) {
      if (direction === "ArrowRight") setLook(state.lookIndex + 1);
      if (direction === "ArrowLeft") setLook(state.lookIndex - 1);
    }
  }

  function handleKeyAction(key) {
    if (key === "Escape") {
      if (state.modalOpen) closeHandoff();
      else if (state.drawerOpen) closeDrawer();
      else if (state.telemetryOpen) toggleTelemetry();
      else if (state.mode === "pause") setMode("ambient");
      return;
    }

    const lower = key.toLowerCase();
    if (lower === "m" && !state.modalOpen) {
      setMode(state.mode === "ambient" ? "pause" : "ambient");
      return;
    }
    if (lower === "t") {
      toggleTelemetry();
      return;
    }
    if (lower === "b" && !state.modalOpen) {
      setAB(state.abVariant === "A" ? "B" : "A");
      return;
    }

    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(key)) {
      moveFocus(key);
      return;
    }

    if (key === "Enter") {
      const active = document.activeElement;
      if (active && active !== document.body && typeof active.click === "function" && active.classList.contains("focusable")) {
        active.click();
      } else if (!state.modalOpen && !state.drawerOpen) {
        openDrawer();
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /* Event Binding                                                      */
  /* ------------------------------------------------------------------ */
  function bindEvents() {
    btnModeAmbient.addEventListener("click", () => setMode("ambient"));
    btnModePause.addEventListener("click", () => setMode("pause"));
    btnAbToggle.addEventListener("click", () => setAB(state.abVariant === "A" ? "B" : "A"));
    $("#btn-telemetry").addEventListener("click", toggleTelemetry);
    const tools = $("#reviewer-tools");
    $("#btn-remote-toggle").addEventListener("click", () => {
      const remote = $("#mini-remote");
      const visible = remote.classList.toggle("hidden") === false;
      $("#btn-remote-toggle").textContent = visible ? "Hide TV remote" : "Show TV remote";
      $("#btn-remote-toggle").setAttribute("aria-pressed", String(visible));
    });
    tools.addEventListener("click", (event) => {
      if (event.target.closest("button, a")) tools.open = false;
    });
    document.addEventListener("click", (event) => {
      if (!tools.contains(event.target)) tools.open = false;
    });
    $("#btn-close-telemetry").addEventListener("click", toggleTelemetry);
    $("#ab-opt-a").addEventListener("click", () => setAB("A"));
    $("#ab-opt-b").addEventListener("click", () => setAB("B"));

    document.querySelectorAll(".persona-pill").forEach((pill) => {
      pill.addEventListener("click", () => setLook(Number(pill.dataset.look)));
    });

    $("#btn-shop-look").addEventListener("click", () => openDrawer());
    $("#btn-budget-swap").addEventListener("click", toggleBudget);
    $("#btn-next-look").addEventListener("click", () => setLook(state.lookIndex + 1));

    $("#btn-pause-match-toggle").addEventListener("click", toggleBudget);
    $("#btn-pause-open-drawer").addEventListener("click", () => {
      const sel = PAUSE_SCENE.items[state.pauseSelectedIdx];
      openDrawer(sel.id);
    });
    $("#btn-pause-handoff").addEventListener("click", () => {
      const sel = PAUSE_SCENE.items[state.pauseSelectedIdx];
      const d = itemForTier(sel);
      openHandoff(d.name, d.price);
    });

    $("#btn-close-drawer").addEventListener("click", () => closeDrawer());
    drawerBackdrop.addEventListener("click", () => closeDrawer());
    $("#drawer-budget-toggle").addEventListener("click", toggleBudget);
    $("#btn-drawer-checkout").addEventListener("click", () => {
      const cat = currentCatalog();
      const total = cat.items.reduce((sum, it) => sum + itemForTier(it).price, 0);
      openHandoff(`Full Look · ${cat.title} (${cat.items.length} pcs)`, total);
    });

    $("#btn-close-handoff").addEventListener("click", closeHandoff);
    $("#btn-simulate-scan").addEventListener("click", simulatePhoneScan);
    handoffModal.addEventListener("click", (e) => {
      if (e.target === handoffModal) closeHandoff();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && document.activeElement !== document.body) return;
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
      }
      handleKeyAction(e.key);
    });

    // On-screen Mini TV Remote clicks
    document.querySelectorAll("[data-remote]").forEach((btn) => {
      btn.addEventListener("click", () => handleKeyAction(btn.dataset.remote));
    });
  }

  /* ------------------------------------------------------------------ */
  /* Initialize                                                         */
  /* ------------------------------------------------------------------ */
  function init() {
    bindEvents();
    renderAB();
    renderMode();
    renderMetrics();
    scheduleDwellCount();
    // Preload other visuals for crisp instant switching on TV
    ["./assets/look-la.jpg", "./assets/look-austin.jpg", "./assets/scene-pause.jpg"].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
