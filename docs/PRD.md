# 0-to-1 Product Requirements Document (PRD)
## AI Shopping Experience on Connected TVs — US Market ("T-Commerce")

| Metadata | Details |
| :--- | :--- |
| **Author** | Ayush Dwivedi (`B.Tech CSE, Minor in Psychology` · SRM University AP) |
| **Document Type** | Independent 0-to-1 Product Concept & Specification |
| **Status** | Interactive MVP Prototype Shipped ([Live Demo](https://ayushdwivedicodes.github.io/tv-ai-shop-prototype/)) |
| **Target Platform** | US Connected TVs (Android TV / Google TV, Samsung Tizen, Streaming OEMs) |
| **Target Market** | United States · Fashion, Lifestyle & Entertainment Commerce |
| **Last Updated** | December 2026 |

---

## 1. Executive Summary & Opportunity Sizing

Connected TV (CTV) is the dominant discovery screen in the US living room, yet it remains fundamentally **disconnected from the moment of purchase**. Historically, television excels at generating *desire*—ambient visuals, prestige drama costumes, celebrity styling—while forcing consumers onto a completely separate device (smartphone search bar) to *transact*. Every cross-device switch loses massive intent.

In the US, over 115M+ households stream on smart TVs (average daily screen time exceeding 3+ hours, plus substantial idle/screensaver dwell). By transforming two under-monetized TV states—**(1) Ambient Idle Screens** and **(2) Paused Entertainment Scenes**—into an opt-in, AI-curated **10-foot shopping agent**, platforms can unlock high-margin **T-Commerce (Television Commerce)** without degrading the core viewing experience.

> **Product Thesis:** On a lean-back 10-foot screen, *discovery* must feel effortless and inspiring, while *checkout* must require zero remote typing. The winning loop combines **AI-curated inspiration on TV** with **instant QR/companion handoff to mobile** until native 1-click TV wallets achieve household trust.

---

## 2. Problem Statement

Why do traditional e-commerce apps fail on smart TVs?

1. **The Search-Bar Fallacy:** Mobile and web commerce assume a keyboard and active shopping intent. Typing `"oversized camel wool trench coat size M"` with a 5-way D-pad remote produces severe interaction friction and near-instant abandonment.
2. **Decision Fatigue on a Large Canvas:** Dumping 20-SKU product grids onto a 55–75 inch screen induces cognitive overload (*Hick's Law*) in a room optimized for passive relaxation.
3. **Broken Attribution & Impulse Decay:** When a viewer pauses a show admiring an outfit, switching to a phone to describe it in a search engine takes 30–90 seconds—long enough for intent to evaporate or route to an unattributed competitor.
4. **Static Ambient Screens:** Modern US smart TVs spend hours idling on static stock landscapes or clock screensavers, wasting prime editorial surface area.

---

## 3. Target US User Personas & Jobs-to-be-Done (JTBD)

| Persona | Profile | Living-Room Context | Core Job-to-be-Done (JTBD) |
| :--- | :--- | :--- | :--- |
| **Maya — The Aesthetic Browser** | 26, NYC, Marketing Associate, Prime/Netflix/YouTube viewer | Evening wind-down; TV idles while hosting or folding laundry | *"When my TV is idle, inspire me with seasonal outfits matched to my city and taste—without looking like loud ads."* |
| **Devon — The Entertainment Shopper** | 32, Austin, Product Designer, prestige drama fan | Pauses a show mid-scene after spotting a jacket or watch | *"When I pause a scene and like what someone wears, let me identify it and check affordable alternatives in under 5 seconds."* |
| **Claire & Jordan — The Dual Household** | 35 & 36, LA, dual-income household sharing one living-room TV | Weekend morning ambient screen; mixed budget & style preferences | *"Give us curated looks that feel relevant to our climate and weekend plans, without exposing private profiles or interrupting TV playback."* |

---

## 4. Core User Journeys

### Journey A — Ambient Idle Discovery ("Lookbook Mode")
1. **Trigger:** TV enters opt-in ambient/screensaver mode after inactivity (never interrupts active playback).
2. **AI Curation:** Displays a high-resolution 16:9 editorial look contextualized to coarse location/weather/time-of-day (e.g., *NYC · 54°F Rainy · Minimalist Workwear*) with a single-line AI stylist rationale.
3. **Micro-Interaction:** Viewer presses `→` to browse looks, `B` / button to toggle **Accessible Budget Swap** (e.g., swapping luxury pieces for COS / Everlane / Uniqlo equivalents), or `Enter` to open the **Shop This Look** drawer.
4. **Capped Selection:** Drawer presents **3–4 hero items max** with US pricing, size/fit-confidence badges, and direct swap actions.

### Journey B — Pause-to-Shop Entertainment ("Shop the Scene")
1. **Trigger:** Viewer pauses a supported show/clip. After a brief 2-second grace delay (so quick bathroom pauses stay uncluttered), subtle AI garment hotspots fade onto the paused frame.
2. **Spatial Focus:** Using the D-pad (`←`/`→`/`↑`/`↓`), the viewer highlights a detected item (e.g., *Camel Wool Overcoat*, *Silk-Blend Knit*, *Leather Tote*, *Brushed Steel Watch*).
3. **Match Flexibility:** Viewer toggles between **Exact Match** (direct retailer SKU) and **AI Similar Under $120** (visual-similarity vector retrieval at accessible US price points).
4. **Instant Resume:** Pressing `Play` or `Escape` instantly dismisses overlays and returns to playback with zero audio/frame lag.

### Journey C — Zero-Friction Cross-Device Handoff (Solving Remote Typing)
1. **Selection:** Viewer picks an item or full look and selects **Send to Phone / Instant Checkout**.
2. **Handoff Modal:** Screen renders a large scannable QR code + 4-digit pairing code (fallback if camera isn't handy) with a 15-minute stock/price reservation lock.
3. **Loop Closure:** Phone opens the deep-linked cart/companion app (supporting Apple Pay / Shop Pay / virtual try-on) with size & color pre-selected. TV confirms reservation status immediately via toast notification.

---

## 5. Behavioral Psychology & 10-Foot Human Factors Principles

This product design intentionally integrates cognitive psychology principles suited to the 10-foot living-room environment:

| Principle | Behavioral Risk on Smart TV | Product Design Solution (Implemented in Prototype) |
| :--- | :--- | :--- |
| **Hick's Law** | Reaction time increases logarithmically with choice count; >6 items overwhelm remote users. | Strict cap of **3–4 hero items per look** and a single primary CTA (`Shop This Look`). |
| **Cognitive Load Theory** | Lean-back viewers have lower working-memory budget than active desktop shoppers. | Offload filtering to contextual AI (weather/city/budget) and visual overlays instead of multi-step filter trees. |
| **Zero-Typing Ergonomics** | 5-way D-pad makes text input 8–12× slower than mobile keyboards. | **100% D-pad directional focus rings** + **QR mobile handoff** for payment/address/sizing. |
| **Visual Priming & Editorial Framing** | Hard-sell banners trigger immediate ad blindness and ambient opt-outs. | Dark obsidian cinema canvas (`#080A0F`), magazine-grade 16:9 composition, frosted glass UI, soft styling rationale. |
| **Loss Aversion / Frictionless Closure** | Unsaved impulse items are forgotten by next morning. | Pairing code + simulated *"Reserve for 15 min on Phone"* preserves intent without forcing immediate account creation. |

---

## 6. Cold-Start Personalization & AI Agent Architecture

On day one, a living-room TV lacks purchase history. The AI agent solves cold start via a **3-tier signal ladder**:

1. **Tier 0 — Zero-PII Contextual Signals (Day 0):** Coarse metro weather (`54°F Rainy`), time of day, local daypart (weekday commute vs. weekend evening), and coarse household opt-in style mood.
2. **Tier 1 — Implicit Behavioral Feedback (Sessions 1–5):** TV dwell time (`>3s` active hold), rapid D-pad skips (`<1.2s`), drawer opens, and `Budget Swap` activations (strong price-sensitivity signal without asking income).
3. **Tier 2 — Opt-In Companion App Sync (Retention Loop):** Mobile QR scan unlocks explicit size preferences, saved wardrobes, AI virtual try-on avatars, and purchase-history feedback—syncing back into a unified taste vector while keeping personal photos off the shared TV unless explicitly toggled.

---

## 7. North Star Metric, Funnel KPIs & Guardrails

### North Star Metric
> **Qualified Cross-Device Shopping Handoffs per Weekly Active TV (WATV)**  
> *(A handoff is "qualified" when a viewer opens a look/scene, selects at least one item, triggers QR/pairing handoff, and completes mobile page load within 60 seconds.)*

### Funnel Metrics
1. **Ambient Reach → Active Dwell Rate:** `% of ambient impressions held > 3s` (target: `18–25%`).
2. **Active Dwell → Look Open Rate:** `% of dwelled looks opened via Shop This Look / hotspot` (target: `12–18%`).
3. **Budget/AI Swap Rate:** `% of opened looks where user toggles Accessible vs. Designer` (informs pricing mix).
4. **Look Open → QR Handoff Trigger Rate:** `% of engaged sessions triggering phone checkout` (target: `15–22%`).
5. **QR Trigger → Completed Mobile Purchase:** Tracked via companion app attribution (target: `6–10%` of triggers).

### Guardrail Metrics (Must Not Regress)
- **Ambient Opt-Out Rate:** `< 3%` per 30 days (ensures screensavers feel inspiring, never spammy).
- **Pause-to-Resume Latency:** `< 200ms` overlay dismissal (protects core entertainment UX).
- **Remote Navigation Latency:** `< 100ms` focus ring response on low-end OEM chipsets.
- **Return / Refund Rate:** Tracked especially for AI-similar & virtual try-on orders to guard against expectation mismatch.

---

## 8. Prioritized A/B Experiment Roadmap

| ID | Hypothesis | Control vs. Variant | Primary Metric | Guardrail |
| :--- | :--- | :--- | :--- | :--- |
| **EXP-01** *(Live in Prototype)* | Showing a single high-contrast hero item + concise rationale reduces decision fatigue vs. displaying a 3–4 item thumbnail rail on the ambient canvas. | **Variant A:** Multi-Card Rail (`3–4 pieces`) vs. **Variant B:** Single-Hero Editorial Spotlight | `Look Open Rate` & `Time-to-First-Click` | `Ambient Skip Rate (<1.2s)` |
| **EXP-02** | Surfacing an explicit **"AI Similar Under $120"** toggle directly in the Pause-to-Shop drawer lifts handoff conversion among price-sensitive viewers without cannibalizing luxury GMV. | Exact-match SKU only vs. Exact + Accessible Swap | `QR Handoff Trigger Rate` & `AOV` | `Gross Margin / Order` |
| **EXP-03** | Displaying a **2-second grace delay** on pause overlays prevents annoyance during quick pauses while preserving high intent on extended pauses (`>5s`). | Immediate hotspots (`0s`) vs. Delayed fade-in (`2s`) | `Hotspot CTR` & `Quick-Resume Dismissals` | `Pause-to-Shop Opt-Out Rate` |

---

## 9. Phased Rollout Plan & Risk Mitigations

### Rollout Phases
- **Phase 0 — MVP (Months 1–2):** Ambient Idle Lookbooks + curated US partner SKUs (Shopify/retail feeds) + QR mobile checkout handoff. Launch on opt-in cohort of Android TV / Google TV devices in 3 metro areas (NYC, LA, Austin).
- **Phase 1 — V1 (Months 3–5):** Pause-to-Shop AI computer-vision garment detection on partner streaming catalogs + Companion App virtual try-on + cold-start weather/vibe personalization.
- **Phase 2 — V2 (Months 6–9):** Native voice & 1-click saved-wallet TV checkout for repeat high-trust households, plus brand-sponsored editorial capsules with strict quality caps.

### Key Risks & Mitigations
| Risk | Severity | Mitigation |
| :--- | :--- | :--- |
| **Shared Living-Room Privacy** | High | Never display personal body photos, sizes, or past order history on idle TV by default. Keep personalized try-on strictly on the mobile companion app or behind a user PIN. |
| **Inventory / Price Drift** | Medium | Sync retailer feeds via webhook/hourly cache; lock price & stock validity during the 15-minute QR reservation window and gracefully pivot to top-ranked AI similar item if sold out. |
| **Perceived Ad Intrusiveness** | High | Strictly opt-in ambient mode, zero audio autoplay, zero interruption during active playback, and frequency capping on sponsored capsules. |
| **Low-End OEM TV Latency** | Medium | Hardware-light CSS transforms, preloaded compressed 16:9 imagery, minimal DOM depth, and graceful static fallbacks on 2 GB RAM smart TVs. |

---

*Built as an interactive 0-to-1 Product Management portfolio prototype by **Ayush Dwivedi**.*
