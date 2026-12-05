# MBA-Draw.io

A draw.io / Visio-style diagramming web app in a single static `index.html` — no build step or server required.

## Features
- 300+ shapes in 13 libraries: General, Basic, Arrows, Flowchart, System architecture, Entity Relation, UML, BPMN 2.0, Network, Cloud & DevOps, UI mockup, Business & organisation, Mind map.
- 40 templates (SWOT, BMC, PESTEL, OKR, RACI, stakeholder map, logframe, org chart, SOP, ERD, UML, BPMN, cloud, wireframes, …).
- draw.io-like editing: menubar, Format/Data panels, connectors with anchors and bends, group/lock/rotate/flip, minimap, find, copy/paste style, auto layout, touch support (pinch, long-press menu).
- Light / dark / system theme.
- Validation engine and code export: PNG, SVG, PDF, .drawio, Mermaid, SQL, OpenAPI, Markdown, JSON.
- Copilot:
  - Inside Claude (claude.ai artifact): full AI via the Claude runtime.
  - Standalone (e.g. Vercel): **Copilot Lokal** — deterministic text parsers (numbered steps → flowchart, indented list → org chart / mind map, `Table(col, …)` → ERD, `A -> B: msg` → sequence, `A -> B -> C` → architecture), keyword dictionary and rule-based review. No API key needed.
- Storage: claude.ai account storage when available, otherwise browser `localStorage`.

## Deploy on Vercel
Import this repository in Vercel as a static project (Framework preset: *Other*, no build command, output directory: root). `index.html` is served as-is.

## Development
Source lives in `src/` (one `head.html` + ordered JS parts). After editing, rebuild:

```bash
python3 build.py
```
