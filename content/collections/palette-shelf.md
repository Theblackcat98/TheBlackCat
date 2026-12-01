---
title: "Palette shelf — 90 palettes from seven design posts"
contenttype: collection
description: "Seven palette posts kept as one shelf: 90 palettes and 810 colours — metal ramps, five-stop gradients, semantic token ramps, Flexoki cards, OKLCH hue scales, twenty hue families and duotone gradient ramps — with what each set is and how it is built."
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
updated: 2026-12-01
collect:
  items:
    - /library/tools/metal-gradient-library
    - /library/tools/gradient-color-palettes
    - /library/tools/semantic-token-ramps
    - /library/tools/flexoki-token-cards
    - /library/tools/oklch-hue-scales
    - /library/tools/hue-families
    - /library/tools/duotone-gradient-ramps
---

Seven posts that arrived in one batch, each a set of spec cards rather than a
screenshot of a brand. Read together they cover the four ways a palette gets
built: by hand as a fixed ramp, generated from a formula, named by the role it
plays, or made of gradients instead of flat swatches.

The interesting part is not the colours — it is that every set declares its own
construction. Flexoki pins hue and moves lightness; seanaiux fixes three
lightness anchors in OKLCH and lets chroma and hue do the work; HoussamDesigner
does the opposite, holding lightness and drifting hue down the ramp;
volkanakielle names the slots (canvas, ink, accent, danger) instead of the
colours. Houssam's twenty ramps are the clearest demonstration that a ramp is a
model, not a lighten function.

## The seven sets

| Set | Palettes | Swatches | Shape |
| --- | --- | --- | --- |
| [Metal gradient library](/library/tools/metal-gradient-library) | 10 | 4 stops | One continuous ramp per card, four labelled stops, hex + RGB + CMYK |
| [Gradient color palettes](/library/tools/gradient-color-palettes) | 20 | 5 | Corner-to-corner gradients with FROM / VIA / TO |
| [Semantic token ramps](/library/tools/semantic-token-ramps) | 10 | 10 | 50–900 ramps, each tagged with its UI role |
| [Flexoki token cards](/library/tools/flexoki-token-cards) | 10 | 10 | Published palette (MIT) re-cut as design tokens with usage notes |
| [OKLCH hue scales](/library/tools/oklch-hue-scales) | 10 | 9 | Generated in OKLCH, printed as `oklch()` with no hex |
| [Hue families](/library/tools/hue-families) | 20 | 9 | Lightness fixed, hue drifting across the ramp |
| [Duotone gradient ramps](/library/tools/duotone-gradient-ramps) | 10 | 10 | Every step is its own two-tone gradient, two hexes per row |

710 swatch positions and 810 colours: the seven sets add up to 710 stops, and the
duotone ramps carry two hexes per row, which is where the last hundred come from.
Lightness is not comparable across sets — a "500" means different things in a
Flexoki card, an OKLCH scale and a hue family.

## Notes on reading them

- **The hue-scales and hue-families sets print no hex.** Any hex for those 30 ramps is a
  conversion from the printed OKLCH values or a sample off the swatch, not a
  quote. Treat them as recipes.
- **The Flexoki cards are not the poster's palette.** They are Steph Ango's
  Flexoki, MIT, re-specified as tokens; use the upstream values if you need the
  canonical ones.
- **Upload order is not card order.** Every set arrived with the highest index
  first, so sort by the index printed on the card before reading a sequence.
- **One decorative block to ignore.** The duotone cards print FROM / TO / ANGLE,
  but all three rows are the same colour in hex, RGB and OKLCH.

The extracted values live in my local palette archive as JSON (one file per
post, plus a merged file and a CSS custom-property sheet); this page is the
index to the originals.
