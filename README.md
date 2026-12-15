# MBA Draw

A draw.io / Visio-style diagramming web app in a single static `index.html` — no build step or server required.

## Features
- 300+ shapes in 13 libraries: General, Basic, Arrows, Flowchart, System architecture, Entity Relation, UML, BPMN 2.0, Network, Cloud & DevOps, UI mockup, Business & organisation, Mind map.
- 131 templates in 16 categories, including:
  - Strategy & MBA: Balanced Scorecard, strategy map, value chain, BCG, GE–McKinsey, VRIO, TOWS, ERRC, McKinsey 7S, Lean Canvas, DuPont, decision tree, KPI dashboard
  - Marketing: 7P, Value Proposition Canvas, STP, sales funnel, customer journey map, empathy map, product life cycle, perceptual map
  - Operations & projects: SIPOC, DMAIC, value stream map, 5 Whys, procure-to-pay, order-to-cash, Gantt, WBS, project charter
  - HR & change: Kotter, ADKAR, hire-to-retire, performance cycle, onboarding, 9-box, Kirkpatrick
  - Corporate, SOE (BUMN) & governance: company organs (RUPS/board), SOE holding, multinational matrix, Three Lines Model, delegation of authority, GCG, ISO 31000
  - Government & civil service (ASN): ministry and regional government structures, planning & budgeting cycle, SAKIP performance tree, public procurement, mail disposition, official travel, bureaucratic reform, ASN management
  - Office administration: leave requests, expense reimbursement
  - Decision making & negotiation (MK5): six-step decision model, decision classification and styles, quantitative–qualitative continuum, System 1/2, heuristics & biases, weighted decision matrix, SMART, AHP, payoff table under uncertainty, group techniques, BATNA/ZOPA, distributive vs integrative, integrative techniques, Thomas-Kilmann, negotiator's dilemma, Getting to Yes, negotiation planning sheet, negotiation stages, multiparty negotiation
  - Business analytics: four levels of analytics, CRISP-DM, AI governance
  - Also from other courses: DISC, Tuckman, Johari window, Ikigai, CEO Excellence, capital budgeting, WACC, cash conversion cycle, Keller CBBE, SCOR, lean wastes, competitive priorities
  - plus SWOT, BMC, PESTEL, OKR, RACI, logframe, org chart, SOP, ERD, UML, BPMN, cloud, wireframes, …
- draw.io-like editing: menubar, Format/Data panels, connectors with anchors and bends, group/lock/rotate/flip, minimap, find, copy/paste style, auto layout, touch support (pinch, long-press menu).
- Light / dark / system theme.
- Validation engine and code export: PNG, SVG, PDF, .drawio, Mermaid, SQL, OpenAPI, Markdown, JSON.
- Copilot:
  - Inside Claude (claude.ai artifact): full AI via the Claude runtime.
  - Standalone (e.g. Vercel): **Copilot Lokal** — deterministic text parsers (numbered steps → flowchart, indented list → org chart / mind map, `Table(col, …)` → ERD, `A -> B: msg` → sequence, `A -> B -> C` → architecture), keyword dictionary and rule-based review. No API key needed.
- Storage: claude.ai account storage when available, otherwise browser `localStorage`.

## Deploy on Vercel
Import this repository in Vercel as a static project (Framework preset: *Other*, no build command, output directory: root). `index.html` is served as-is.

## Icons and link previews
The repository root holds `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `site.webmanifest` and `og-image.png` (1200×630). They are referenced from `src/head.html`.

The site is served at https://mba-draw.online. `og:url`, `og:image` and the canonical link in `src/head.html` use that domain; update them if the domain changes.

## Development
Source lives in `src/` (one `head.html` + ordered JS parts). After editing, rebuild:

```bash
python3 build.py
```
