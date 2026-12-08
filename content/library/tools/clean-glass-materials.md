---
title: "Clean Glass Materials — ten glass and metal specs"
contenttype: bookmark
description: "Ten material cards from a design post: eight glass treatments and two metals, each with its spec line and the CSS that produces it."
source: "https://x.com/volkanakielle/status/2129989682586849655"
topics:
  - design
tags:
  - web
  - css
  - ui
  - design
status: filed
created: 2026-12-08
updated: 2026-12-08
---

## Why I saved this

Glass and metal surfaces with the CSS that produces each one, laid out as a
comparison sheet rather than a demo. Sits next to the Shadow & Shape generator
for anything that needs depth without hand-tuning `backdrop-filter` values from
scratch.

## Notes

Post by **Volkan** ([@volkanakielle](https://x.com/volkanakielle), 2026-12-07),
captioned "clean glass materials for your next product". Ten tall cards, no
demo, no repo — the cards *are* the deliverable. Each card is one rounded panel
over a white 24 px grid crossed by an orange (`#E55228`) band and a near-black
(`#1A1A19`) band, numbered `NN/10`, badged **GLASS** or **METAL**. The panel
carries its own label; below it sit the name, a one-line spec
(`Glass · blur 18 · tint 22%`) and the CSS block.

Glass, in order:

- **Clear** — `blur(2px)`, tint 4 %. `background: #FFFFFF0A`, inset top
  highlight (`inset 0 1px 0 #FFF`). Barely filters; the border does the work.
- **Frosted** — `blur(24px) saturate(140%)`, tint 35 %.
  `background: #FFFFFF59`. The default iOS-style panel.
- **Liquid** — `blur(4px) saturate(180%)`, near-clear fill
  (`#FFFFFF0F`), three inset highlights top and bottom. Glossy, wet-looking.
- **Satin** — `blur(48px)`, no saturate. Very soft, matte frost that barely
  tints.
- **Smoked** — `background: #14141373`, `blur(16px) saturate(120%)`, 1 px
  `#FFFFFF24` border. Dark glass that dims what is behind it.
- **Amber** — `background: #E5522838`, `blur(18px) saturate(160%)`, tint 22 %.
  Tinted to the sheet's own accent, not a neutral.
- **Pearl** — a gradient layer at ~26–32 % alpha over `blur(28px)`, so the fill
  shifts across the panel instead of sitting flat.
- **Obsidian** — a steep 165° white-to-black gradient over `blur(18px)` with an
  inset 1 px highlight; nearly opaque at one edge.

Metal:

- **Chrome** — a five-stop vertical gradient (near-white, mid grey, bright,
  dark waist at 64 %, then back up), plus an inset highlight. That dark waist
  is what reads as a reflection.
- **Aluminium** — the brushed one:
  `repeating-linear-gradient(90deg, #FFFFFF14 0 1px, transparent 1px 3px)`
  stacked over a light vertical gradient. 3 px pitch is the grain.

Two honest caveats. The cards print their own CSS, but the export is only
191 px wide — the values above are the ones legible enough to read twice
(backgrounds, blur radius, saturation, the odd complete declaration); a few
single-character alphas and the full gradient stop lists are below the
resolution of the upload, so they are described rather than quoted. And
`backdrop-filter` still needs a `@supports` fallback — Safari and Firefox have
gaps, and a frosted panel without one degrades to a transparent box.

No assets are redistributed: the cards are the poster's work, so this is the
link plus the values read off it.
