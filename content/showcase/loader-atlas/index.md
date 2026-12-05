---
title: "Loader Atlas"
description: "97 procedural loading animations drawn on canvas — seven galleries merged, duplicates collapsed, in one self-contained page."
contenttype: article
tool: loader-atlas
topics:
  - design
tags:
  - javascript
  - creative-coding
  - motion-graphics
  - animation
  - html
created: 2026-12-01
updated: 2026-12-05
---

## What it is

A shelf of loading loops. Ninety-seven of them, each one a small piece of motion design drawn with nothing but the Canvas 2D API — shutters breathing open, gears meshing without slipping, a trefoil knot tumbling in depth, a jellyfish pulsing up through dark water, a black hole bending its own accretion disk.

[Open the Loader Atlas](/loader-atlas/) — click any tile to see it enlarged, or leave the wall running.

## What is inside

Every tile is a different loop — that was the whole point of building it, and the reason the page exists in this shape rather than six.

- **Spatial 3D (21)** — gimbals, torus pulses, twisting cages, Fibonacci globes, orbital triads, an icosahedron core, a loxodrome cage of spiral ribbons.
- **Optical (18)** — harmonic arc fans, Lissajous silk, cymatic rings, light caustics, moiré shimmer, a true 4D tesseract rotating through the fourth dimension, a Penrose triangle with a beam running its paradox.
- **Kinetic (11)** — a planetary gear train solved for zero slip, dominoes toppling around a perspective ring, an escapement balance wheel, a ferrofluid bristling toward a moving magnet.
- **Isometric (10)** — pillar grids, tumbling cubes, a 12-step spiral, a hibachi-lattice of glass columns around a levitating crystal.
- **Minimal (12)** — an aperture iris, an hourglass draining and flipping, a balance beam, zen ripples, a total eclipse with a diamond-ring flare.
- **Celestial (7)** — a ringed planet with a moon passing behind, moon phases, an aurora porthole, a Keplerian comet accelerating at periapsis.
- **Organic (7)** — fireflies, a fractal sakura, mycelium firing signal packets, coronal loops on a star.
- **Fluid (7)** — vector mitosis with analytical capillary necks, sliding tiles, tidal prisms.
- **Wild (4)** — a glitching cybernetic eye, pixel invaders morphing sprite to sprite, and a real-time metaball field with Fresnel shading.

Controls: category chips with live counts, name search, click-to-inspect with prev/next, 0.5×–1.5× speed, pause, and an **Ember Wave** palette that recolours every animation at once as a wave sweeps the grid.

## How it works

One self-contained HTML file, 273 KB, no CDN, no fonts, no build step. Every animation is a `draw(ctx, t, size, theme)` function over a shared clock, so the whole wall costs one `requestAnimationFrame` loop.

- **Only what is on screen draws.** An `IntersectionObserver` keeps the browser from painting 97 canvases at once, which is what makes the page usable on a phone; the same page runs at 2 columns on a phone and 8 on a desktop without a second stylesheet.
- **Ember Wave is one object, not 89 edits.** Each animation paints through a `theme` (`primary` / `bright` / `dim` / `pick`) that is either its bespoke palette or a heat-mapped ember ramp, so the alternate look costs nothing per animation.
- **Two pieces carry state.** The hex ricochet and the liquid-chrome metaballs run their own `update(dt)` — a deterministic sub-stepped collision solver and a 68×68 scalar field with analytical normals, respectively.

## Where it came from

Seven separate galleries were merged: 123 entries, of which 26 were the same animation built twice. Where a concept appeared twice the fuller implementation won and the other was dropped — `Dual Brackets` over `Pulse Brackets`, `Sacred Lotus` over `Breathing Lotus`, an eight-blade iris over the six-blade original — so the grid never shows the same loop under two names.

The seventh gallery is not mine. It is the eight state marks from [@guanmo_ai's "one shape per state" clip](https://x.com/guanmo_ai/status/2126640497376493587) — Thinking, Reasoning, Searching, Reading, Remembering, Writing, Waiting, Done — sampled off the video at 20 fps onto a 9×9 lattice and replayed rather than redrawn, so each tile carries the designer's own timing: the diamond ripple, the upward fork, the radar sweep, the line-by-line read, the spiral, the typing cursor, the falling sand and the check that blooms. Credit for the shapes stays with the original post; the atlas is showing the motion, not claiming it.

The page is versioned in the design-labs repository under `loaders/`, with the build scripts that assemble it from the source galleries.
