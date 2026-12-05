---
title: "Palette shelf - 110 palettes from nine design posts"
contenttype: collection
description: "Nine palette posts kept as one shelf, split into a page per set: 110 palettes and 910 colours - metal ramps, five-stop gradients, semantic token ramps, Flexoki cards, OKLCH hue scales, twenty hue families, duotone ramps and twenty halftone screens - each redrawn as a landscape plate."
topics:
  - design
  - web
tags:
  - design
  - color
  - ui
  - collection
status: active
created: 2026-12-01
updated: 2026-12-05
collect:
  items:
    - /library/tools/metal-gradient-library
    - /library/tools/gradient-color-palettes
    - /library/tools/semantic-token-ramps
    - /library/tools/flexoki-token-cards
    - /library/tools/oklch-hue-scales
    - /library/tools/hue-families
    - /library/tools/duotone-gradient-ramps
    - /library/tools/halftone-ink-palettes
    - /library/tools/halftone-motion-studies
---

Nine posts, 110 palettes, one shelf - now one page per set. Each page carries a plate for every palette: the colours, the ramp or screen the card actually draws, and the metadata the poster bothered to print. The layout of each page follows its source cards rather than one house style, because the four ways a palette gets built do not look alike.

<ul style="list-style:none;padding:0;margin:1.4rem 0 0">
<li style="margin:.55rem 0"><a href="../metal-gradient-library/" style="font-weight:600">Metal gradient library</a> <span style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:.72rem;letter-spacing:-.01em;color:var(--ink-3,#655d51)">&nbsp;10 palettes · @aecyydesign</span><span style="display:block;font-size:.86rem;color:var(--ink-2,#4a453a)">Four-stop ramps spec'd in hex, RGB and CMYK</span></li>
<li style="margin:.55rem 0"><a href="../gradient-color-palettes/" style="font-weight:600">Gradient color palettes</a> <span style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:.72rem;letter-spacing:-.01em;color:var(--ink-3,#655d51)">&nbsp;20 palettes · @yahyavision</span><span style="display:block;font-size:.86rem;color:var(--ink-2,#4a453a)">Twenty five-stop gradients, sidebar cards</span></li>
<li style="margin:.55rem 0"><a href="../semantic-token-ramps/" style="font-weight:600">Semantic token ramps</a> <span style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:.72rem;letter-spacing:-.01em;color:var(--ink-3,#655d51)">&nbsp;10 palettes · @volkanakielle</span><span style="display:block;font-size:.86rem;color:var(--ink-2,#4a453a)">Product ramps named by role, 50-900</span></li>
<li style="margin:.55rem 0"><a href="../flexoki-token-cards/" style="font-weight:600">Flexoki token cards</a> <span style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:.72rem;letter-spacing:-.01em;color:var(--ink-3,#655d51)">&nbsp;10 palettes · @double_burger_2</span><span style="display:block;font-size:.86rem;color:var(--ink-2,#4a453a)">Flexoki re-specified as a spec sheet</span></li>
<li style="margin:.55rem 0"><a href="../oklch-hue-scales/" style="font-weight:600">OKLCH hue scales</a> <span style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:.72rem;letter-spacing:-.01em;color:var(--ink-3,#655d51)">&nbsp;10 palettes · @seanaiux</span><span style="display:block;font-size:.86rem;color:var(--ink-2,#4a453a)">Ten hue families generated in OKLCH</span></li>
<li style="margin:.55rem 0"><a href="../hue-families/" style="font-weight:600">Hue families</a> <span style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:.72rem;letter-spacing:-.01em;color:var(--ink-3,#655d51)">&nbsp;20 palettes · @HoussamDesigner</span><span style="display:block;font-size:.86rem;color:var(--ink-2,#4a453a)">Twenty 100-900 ramps, one per hue</span></li>
<li style="margin:.55rem 0"><a href="../duotone-gradient-ramps/" style="font-weight:600">Duotone gradient ramps</a> <span style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:.72rem;letter-spacing:-.01em;color:var(--ink-3,#655d51)">&nbsp;10 palettes · @heyyashd</span><span style="display:block;font-size:.86rem;color:var(--ink-2,#4a453a)">Ten rows per card, every step its own gradient</span></li>
<li style="margin:.55rem 0"><a href="../halftone-palettes/" style="font-weight:600">Halftone palettes</a> <span style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:.72rem;letter-spacing:-.01em;color:var(--ink-3,#655d51)">&nbsp;20 palettes · two posts</span><span style="display:block;font-size:.86rem;color:var(--ink-2,#4a453a)">Two screen-printed sets, twenty plates</span></li>
</ul>

## How to read the plates

Every plate is drawn from the extracted values, not cropped from the poster's images: the ramps are interpolated in linear light through the printed stops, the halftone fields are real screens at the card's own pitch, and the ink bars name what the card names.

- **Where the card prints no hex, the value is sampled.** The OKLCH scales and the hue families print OKLCH, not hex; their hex is a conversion, not a quote.
- **The Flexoki cards are not the poster's palette.** They are Steph Ango's Flexoki, MIT, re-specified as tokens.
- **Upload order is not card order.** Several sets arrived highest index first; every page is sorted by the index printed on the card.
- **Sixteen of these cards are Chinese.** The Flexoki set in particular is written for feeding a palette config to an AI; the notes on that page say so rather than inventing a translation.

The machine-readable versions live in the palette archive as one JSON per post plus a merged file, and the plates are regenerated from it by two scripts.

