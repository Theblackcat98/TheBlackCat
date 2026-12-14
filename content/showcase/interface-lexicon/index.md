---
title: "Interface Lexicon"
description: "88 UI/UX terms and 42 live component-anatomy labs across nine domains — every entry paired with a working demo, searchable, filterable and inspectable."
contenttype: article
tool: interface-lexicon
topics:
  - design
tags:
  - design
  - ui
  - web-design
  - css
created: 2026-12-14
updated: 2026-12-14
---

## What it is

The working vocabulary of interface design as one page: 88 terms from layout to accessibility, each with a definition, a contrast note, and a demo you can operate, plus 42 broader component-anatomy labs — multi-control sandboxes for the same nine domains — moved in beside them.

It is the merge of two self-contained glossaries that covered the same territory in different resolutions. One gave every term its own page entry and a small live demo. The other grouped the same concepts into 42 wide studies with richer sandboxes, a use-when / avoid pair and a contrast call. Here both sit under one layer of chrome: the term entries, then a **Live anatomy labs** group in each domain.

## What is in it

- Nine domains, in order: Layout & Space · Color & Elevation · Typography · Buttons & Controls · Forms & Inputs · Overlays & Stacking · Navigation & IA · Data & Feedback · UX Laws & a11y.
- 89 glossary entries with their demos — including the overlay-family comparison table.
- 42 anatomy labs, each with its own controls and readout — fluid vs. fixed grids, token pipelines, contrast maths, type scale, truncation, the full state matrix, a live modal / drawer / toast / command palette, tables, skeletons, Fitts and Hick panels, and more.
- Search across all text, alias and keyword content; domain filter pills; a quick-jump palette.
- **Inspect Layout** overlays an 8pt grid, padding and margin bands on the demo canvases.
- Light and dark polarity from the site theme, 390 px to desktop, with a skip link, focus-visible rings, focus trapping on the live layers and `prefers-reduced-motion` support.

## Notes

Served as one self-contained file at `static/interface-lexicon/index.html`. No third-party requests: no CDN, no webfont download beyond the site's own — the page reads the toolkit and fonts that already ship with it. The labs' inline-styled demos keep their original token names, remapped onto the page's semantic tokens under a scoped wrapper, so one palette and one theme switch drive both halves.

Built by a Python builder kept in the workspace (`work/experiments/lexicon-unify/build.py`): both source files are parsed for entries, the second file's stylesheet is scoped and its init functions carried over verbatim, and the output is a single deterministic page. Verified: 131 entries rendered, all 42 labs initialise with zero console errors, no horizontal overflow at 390 px, both themes asserted by computed colour.
