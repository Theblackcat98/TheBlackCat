---
title: "Shadow & Shape Generator"
contenttype: reference
description: "Layered box-shadows, elevation scales, draggable blob shapes, clip-paths and glass effects, with copy-ready CSS."
topics:
  - tools
tags:
  - web
  - html
  - javascript
  - design
status: filed
created: 2026-10-30
updated: 2026-12-01
tool: shadow-shape
---

Build soft, natural-looking depth and organic shapes without hand-tuning CSS.

## Open it

[Open the Shadow & Shape Generator](/shadow-shape/)

## Features

- **Shadows**: stack up to eight layers, each with offset, blur, spread, colour and opacity, from presets such as Layered, Floating, Crisp and Neumorphic.
- **Light source**: drag the sun to turn every layer at once; highlights face the light and shadows fall away from it. Tint all layers, or derive a tint from the background so shadows sit in their scene.
- **Elevation scale**: five levels scaled from your shadow, exportable as `--shadow-1` to `--shadow-5`.
- **Shapes**: drag four handles on the preview to sculpt an organic `border-radius` blob, or set plain corner radii, and pick from fourteen `clip-path` shapes.
- **Glass**: a frosted panel using `backdrop-filter`, with light and dark starting points and an `@supports` fallback.
- **Code**: CSS, Tailwind arbitrary values, or custom properties, on any of several preview backgrounds.

## Notes

- The page is a static HTML file served straight from the site: `static/shadow-shape/index.html`. Vanilla JavaScript, no libraries and no third-party requests.
- Several soft layers usually look more natural than one large blur.
