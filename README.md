# MBA Draw

A draw.io / Visio-style diagramming web app in a single static `index.html` — no build step or server required.

## Features
- 300+ shapes in 13 libraries: General, Basic, Arrows, Flowchart, System architecture, Entity Relation, UML, BPMN 2.0, Network, Cloud & DevOps, UI mockup, Business & organisation, Mind map.
- 145 templates, grouped by diagram type in the gallery (with search). Every template can be inserted with a "usage guide & example" card (when to use, how to fill it in, a worked example with dummy data, how to read the result), and framework templates include a case table with dummy data:
  - Flowcharts, processes & SOPs · Org structures & hierarchies · Matrices, quadrants & grids · Canvases, boards & dashboards · Tables & worksheets · Cycles & stages · Trees, cause-effect & decisions · Relationship & concept maps · Timelines & schedules · Funnels & pyramids · Software & data · Network & cloud · Wireframes
  - Topics cover strategy & MBA, marketing, operations, finance, HR & change, corporate/SOE governance, Indonesian government & civil service, office administration, business analytics
  - Decision making & negotiation (MK5), following the course material: descriptive/normative/prescriptive approaches, heuristics, System 1/2, six-step decision model, Kepner-Tregoe (Situation, Problem, Decision and Potential Problem Analysis), AFT vs VFT, fundamental vs means objectives, PrOACT-URL, SMART (eight stages, value tree, aggregate values), decision trees with rolling back, sensitivity tools, plus BATNA/ZOPA, Thomas-Kilmann, integrative techniques and other negotiation frameworks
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
