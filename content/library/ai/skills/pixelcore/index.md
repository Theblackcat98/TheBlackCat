---
title: "Pixelcore"
description: "A zero-dependency WebGL2 engine shipped as an agent skill for making 2D pixel-art games and animations — computed 2D lighting, baked art with normals and depth, and a full headless QA toolchain."
contenttype: skill
source: "https://github.com/xikhar/pixelcore"
topics:
  - ai
tags:
  - skills
  - pixel-art
  - game-development
  - webgl
  - javascript
status: filed
created: 2026-12-10
updated: 2026-12-10
related:
  - /library/ai/twenty-open-source-game-dev-repos
  - /library/design/x-posts-game-dev-and-agent-design-links
---

## Why I saved this

The skill our own game, WICK, was built with. An agent skill that *is* a game engine:
zero-dependency WebGL2 with deferred 2D lighting, where baked art carries normals and
depth and every lamp is computed each frame — so a torch whose radius tracks a game
resource (health, range, damage) is one `r.addLight` call per frame, not a rebake.
It also ships the whole testing loop: `new-project`, `serve`, `shot`, `look`,
`node-run` (headless fixed-tick runs against a null renderer), `record`, and a
`round.mjs` review loop. Live GitHub facts on 2026-12-10: ★2,312 · JavaScript · MIT ·
last push 2026-12-05.

## Notes

**How it works.** A `plan.json` is the level: picture *and* collision (`cast: "slab"`
shapes become the tile grid), planes with depth/haze, materials as ramps, and a light
rig. The skill's own `SKILL.md` is the art direction: a valley of light, planes that
stay quiet behind the play plane, clustered masses over speckle, emissive accents used
sparingly (an emissive pixel contributes `albedo · emis/255 · 4 · gain`, so a wan-mid
albedo crosses a 0.95 bloom threshold near emis 175). Reference docs cover primitives,
forms ("a mass needs a lit side and a shade side"), materials, light, motion, and the
formats. A moving sprite needs no re-lighting: the layer pixels carry their normals,
so placing them is enough — `createPainted` recomposes only on whole-px moves
(measured ≈0.5 ms per creature).

**What it costs.** Node ≥ 22 and Chrome are the only requirements. A 480×270 scene
bakes in ~250 ms. The painful edges, all learned building WICK:

- A `createLamp`'s cast radius is a construction-time constant with no setter. A light
  whose radius follows a gameplay resource must be a per-frame `r.addLight`, never a lamp.
- On a software rasteriser the renderer starts on its `high` tier and one frame costs
  seconds; its auto-quality governor needs a window of frames to descend, which never
  arrives at 0.3 fps. Call `setQuality('low')` when `caps.software`, else
  `setAutoQuality({ floor: 'low', ceil: 'high' })`. Any GPU-less browser hits this.
- Never `loop.pause()` for a modal overlay — it stops `input.update()` too, so the frozen
  screen never sees the key that dismisses it. Gate the tick instead.
- Capture is blind to UI: `capture('final')` snapshots the layer stack only, no
  `drawUi`. For HUD review, read `canvas.toDataURL()` inside a rAF instead.
- A relief-painted ground bakes fine on CPU (~476 ms) but died at texture upload on a
  software GL; it's opt-in here, with detail drawn through the batch instead.

**Consumer.** WICK (`projects/active/2026-wick`) is a one-screen arena survival
platformer built on this engine: the torch is health, weapon range and score
multiplier at once, so the lighting *is* the game feel. It drove ~112 KB of API docs
extracted from the engine by four read-only agents, which is the pattern worth copying:
docs-first extraction (every signature quoted with `file:line`, plus an explicit
"does NOT exist" section), then a modular implementation wave where one agent owns one
file against a frozen `config`/`state` contract.
