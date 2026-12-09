---
title: "Vista Ridge Solar"
description: "A 10.8-second procedural reveal: a radar dome measures a suburban lot, 72,000 points erupt into a two-story villa, colour floods in, then a solid model wipes outward — leaving an interactive roof you can click face by face."
contenttype: article
tool: vista-ridge-solar
topics:
  - design
tags:
  - threejs
  - webgl
  - point-cloud
  - shader
  - procedural
created: 2026-12-09
updated: 2026-12-09
---

Most house renders arrive finished. This one assembles itself in front of you, in four moves: a radar dome sweeps the lot measure-first, the survey explodes into seventy-two thousand points, the points pick up the materials they were sampled from, and then the solid model wipes across the neighbourhood from the ridge outward — until what is left on screen is a house you can rotate and interrogate.

The whole house is procedural. There are no models, textures or photo assets: the stucco, barrel roof tiles, pool water and the aerial ground plane are all drawn into canvases at load time, and the point cloud is sampled from that geometry with an area-weighted distribution so the roof planes get the density the walls do not.

## What is inside

- **Stage 1 — measure.** A concentric radar dome of 58 rings pulses outward over the lot while a progress card counts through five real steps.
- **Stage 2 — erupt.** 72,000 points, each carrying a random seed, rise from a dense centre disc into the house geometry with a staggered per-point delay.
- **Stage 3 — colour.** White survey dots resolve to the RGB they were sampled from, sweeping from the ridge outward, so the colour arrives as a wave rather than a fade.
- **Stage 4 — solidity.** A radial wipe crosses the model while a wavefront ring of 15,000 ground points marks the leading edge.
- **Then it becomes an instrument.** Roof faces A, B and C are clickable — from the floating pins or the side panel — each with its own azimuth, pitch, area and sun share, a camera that flies to that face, and a highlight overlay on the roof plane.
- **Realistic / Model toggle** swaps every material for a single clay tone, which is the fastest way to read the massing without the texture noise.

## Notes

- Served from `static/vista-ridge-solar/index.html`; the page is one file and needs no build step.
- **No third-party requests.** `three.js r170` and `OrbitControls` are vendored under `static/vendor/three-0.170/` and resolved through a local import map, so the artifact runs offline. The site's existing exhibits share one r128 copy; this one is written against the ES-module r170 API and keeps its own pinned copy rather than being downgraded.
- The source artifact shipped with a shader bug that rendered a black screen: its wavefront-ring vertex shader declared `float active`, and `active` is a reserved qualifier in GLSL, so the program failed to compile and the reveal never completed. One identifier was renamed to `ringOn`; everything else is as authored.
- Nothing is stored and nothing is sent. No analytics, no fonts from a CDN, no model calls.

## Read it

[Open the 3D reveal](/vista-ridge-solar/) — press replay to watch the house build itself again.
