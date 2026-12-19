# 10-Foot AI TV Shopping ("Shop the Look") — Interactive Prototype & 0-to-1 PRD

> An independent 0-to-1 product concept exploring how **Connected TVs in the US market** can bridge the entertainment-to-commerce gap—turning idle ambient screens and paused streaming scenes into effortless, AI-curated shopping experiences.

[![Live Demo](https://img.shields.io/badge/Live_Interactive_Demo-GitHub_Pages-F5C451?style=for-the-badge)](https://ayushdwivedicodes.github.io/tv-ai-shop-prototype/)
[![PRD](https://img.shields.io/badge/Product_Spec-0--to--1_PRD-38BDF8?style=for-the-badge)](./docs/PRD.md)

![Pause-to-Shop Smart TV Preview](./assets/scene-pause.jpg)

## Why I Built This
Smart TVs excel at creating *desire*—ambient editorial imagery, prestige drama wardrobes, lifestyle inspiration—yet force viewers onto a separate phone search bar to act on it. Traditional e-commerce grids and keyboards fail on a **10-foot lean-back screen**.

This project pairs a **full 0-to-1 Product Requirements Document** with a **working, D-pad-navigable Smart TV web prototype** grounded in **Human Factors & Behavioral Psychology** (Hick's Law, Cognitive Load Theory, Zero-Typing Remote Ergonomics, and Visual Priming).

## Key Prototype Features
1. **Ambient Discovery Mode (Idle TV):** Context-aware US editorial lookbooks (`NYC · 54°F Rainy`, `LA · 76°F Golden Hour`, `Austin · 68°F Evening`) with one-line AI stylist rationales and capped 3–4 hero items per look.
2. **Pause-to-Shop Entertainment Mode ("Shop the Scene"):** Simulated paused streaming drama with **4 interactive AI garment hotspots** (Camel Wool Overcoat, Silk-Blend Knit, Leather Tote, Brushed Steel Watch) and instant toggling between **Exact Match** and **AI Similar Under $120**.
3. **10-Foot D-Pad Remote Engine:** Full keyboard navigation (`Arrow` keys, `Enter`, `Escape`) with high-contrast glowing TV focus rings—plus an on-screen clickable **Mini TV Remote** for desktop reviewers.
4. **Zero-Friction Cross-Device Handoff:** Solves remote typing via a **QR + 4-digit pairing code modal** with an interactive *"Simulate Phone Scan & Reserve"* flow confirming conversion.
5. **Live PM Telemetry & A/B Variant Inspector (`T` key):** Tracks real-time session funnel events (*Impressions → Dwell >3s → Looks Opened → Budget/AI Swaps → QR Handoffs*) and lets reviewers toggle **Variant A (Multi-Card Rail)** vs. **Variant B (Single-Hero Editorial)** live.

## TV Remote Keyboard Shortcuts
| Key | Action |
| :--- | :--- |
| `←` / `→` / `↑` / `↓` | Navigate looks, hotspots, cards, and drawer controls |
| `Enter` | Open *Shop This Look* / activate focused item or button |
| `Escape` | Close modal or drawer |
| `M` | Switch between **Ambient Discovery** & **Pause-to-Shop Scene** |
| `B` | Toggle **A/B Experiment Variant** (Multi-Card Rail vs. Single-Hero) |
| `T` | Toggle **PM Telemetry & Psychology Overlay** |

## Documentation
- **[0-to-1 Product Requirements Document (`docs/PRD.md`)](./docs/PRD.md)** — Executive summary, US personas & JTBD, core user journeys, psychology & 10-foot ergonomics matrix, cold-start personalization, North Star & guardrail metrics, prioritized A/B experiment roadmap, rollout plan, and risk mitigations.

## Local Run
No build step or dependencies required—just open `index.html` in any browser or serve statically:
```bash
python -m http.server 8080
# Open http://localhost:8080
```

## Project Structure
```text
tv-ai-shop-prototype/
├── index.html          # 10-foot Smart TV shell & semantic UI
├── styles.css          # Obsidian cinema theme, frosted overlays & D-pad focus rings
├── app.js              # State machine, D-pad engine, A/B variants & live PM telemetry
├── assets/             # Editorial 16:9 widescreen lookbook & paused-scene visuals
│   ├── look-nyc.jpg
│   ├── look-la.jpg
│   ├── look-austin.jpg
│   └── scene-pause.jpg
├── docs/
│   └── PRD.md          # Complete 0-to-1 Product Requirements Document
└── README.md
```

---

*Independent concept prototype by **[Ayush Dwivedi](https://github.com/AyushDwivediCodes)** — B.Tech CSE (Minor in Psychology), SRM University AP. Not affiliated with Glance or InMobi.*
