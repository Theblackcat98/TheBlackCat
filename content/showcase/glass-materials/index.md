---
title: "Glass Materials — ten surfaces in CSS"
contenttype: article
description: "Ten UI material surfaces — eight glass treatments and two metals — rebuilt in CSS over one shared backdrop, each drawn by the declarations printed under it."
source: "https://x.com/volkanakielle/status/2129989682586849655"
topics:
  - design
tags:
  - css
  - ui
  - design
  - web
status: filed
created: 2026-12-08
updated: 2026-12-08
tool: glass-materials
---

## What it is

Ten material surfaces for UI work, drawn rather than photographed. Eight are glass — clear,
frosted, liquid, satin, smoked, amber, pearl, obsidian — and two are metals, chrome and
aluminium. Each panel is generated live by the CSS printed underneath it, over one shared
backdrop (a 24px grid, an `#E55228` band and an `#1A1A19` band), so the only thing that changes
between cards is the material.

It is not an input-and-output tool: there is nothing to type into it. The point is to see ten
surfaces side by side under identical conditions and take the declarations for whichever one
fits.

## What is in it

- **Ten cards**, each with the surface rendered over the shared backdrop, its spec line
  (`Glass · blur 18 · tint 22%`), the full declaration block, and a note on what the material is
  doing — where the border, the inset highlight or the gradient horizon carries the effect.
- **Copy per card**, plus **Copy all 10 rules**, which emits `.mat-<name> { … }` blocks for the
  whole set. Where the clipboard is blocked, the card's code block is selected so a long-press
  copy still works.
- **A fallback recipe** in the footer: `backdrop-filter` still needs a `@supports` guard, and the
  two metals need no backdrop at all.
- **Light and dark** both work — the reference backdrop stays light in either theme, because that
  is what the materials were specified against.

## Notes

Served from `static/glass-materials/index.html`, self-contained: no images, no CDN, no
third-party requests beyond the site's own toolkit CSS/JS and fonts. Nothing is stored or sent.

The ten values were read off a reference card set by
[Volkan (@volkanakielle)](https://x.com/volkanakielle/status/2129989682586849655), posted
2026-12-07. Those cards exported at 191 px wide, which is enough for backgrounds, blur radii and
saturation but not for every single-character alpha or the full stop lists of the two gradients;
where a value could not be read twice it is set to the nearest value that renders the intended
surface, and the page says so. No source image is redistributed — this is our own implementation
of the same ten materials.
