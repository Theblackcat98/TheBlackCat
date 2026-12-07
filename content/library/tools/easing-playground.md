---
title: "Easing & Animation Playground"
contenttype: reference
description: "Edit cubic-bezier curves or springs, compare and scrub them live, and copy CSS, Tailwind, JS or Motion code."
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
tool: easing-playground
---

Tune motion by dragging a curve instead of guessing numbers.

## Open it

[Open the Easing Playground](/easing-playground/)

## Features

- **Curve editor**: drag the handles or use the arrow keys, type the four numbers, or paste a `cubic-bezier()` or keyword. A playhead rides the curve as the preview runs.
- **Springs**: damping and frequency (with Gentle to Wobbly presets) produce a compact `linear()` easing; the settle time and overshoot are shown.
- **Preview**: race your easing against linear and any named preset, as movement, scale, rotation or fade, and scrub through it frame by frame. Overshoot always stays inside the track.
- **Presets**: 29 named curves as thumbnails, filterable by in, out and in-out.
- **Code**: CSS (variable, transition and keyframes, with a fallback for `linear()`), Tailwind, the Web Animations API, or Motion (a spring keeps the same physics). Copy a link that reopens the same curve.

## Notes

- The page is a static HTML file served straight from the site: `static/easing-playground/index.html`. Vanilla JavaScript, no libraries and no third-party requests.
- Animation starts paused when the system asks for reduced motion.
