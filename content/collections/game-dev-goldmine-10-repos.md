---
title: "AAA-style games with agents — 10 game-dev repos"
contenttype: collection
description: "Liyana's 10-repo game-dev goldmine for building AAA-style games with Claude Code and Codex — Jolt physics, Godot terrain and voxels, Material Maker, Effekseer particles, Recast navmeshes, ozz skeletal animation, The Forge engine framework, meshoptimizer and FastNoise2 — with stars, licence and last-push facts read from GitHub."
source: "https://x.com/Liyana_Coder/status/2130342998986850728"
topics:
  - programming
  - ai
  - design
tags:
  - game
  - open-source
  - tools
  - ai
status: active
created: 2026-12-09
updated: 2026-12-09
---

A "GitHub is a goldmine for game developers" roundup: ten engine-grade
libraries covering the unglamorous systems that make games feel AAA — physics,
terrain, materials, particles, destructible voxels, NPC navigation, character
animation, renderer infrastructure, mesh dieting and procedural noise. The
suggested workflow is giving Claude Code or Codex the relevant docs and asking
it to integrate the systems the project needs. All ten check out on GitHub
(verified 2026-12-09); every one is C++ except where noted.

**Physics, terrain, materials**

1. [jrouwe/JoltPhysics](https://github.com/jrouwe/JoltPhysics) — ★12.9k, C++,
   MIT, pushed 2026-12-05. Multi-core-friendly rigid-body physics and
   collision detection. The AAA claim is real: used in Horizon Forbidden West
   and Death Stranding 2.
2. [TokisanGames/Terrain3D](https://github.com/TokisanGames/Terrain3D) —
   ★5.1k, C++, MIT, pushed 2026-11-21. High-performance editable terrain for
   Godot 4: sculpt, paint, heightmaps, foliage LODs.
3. [RodZill4/material-maker](https://github.com/RodZill4/material-maker) —
   ★6.4k, GDScript, MIT, pushed 2026-12-05. Procedural texture authoring and
   3D-model painting on the Godot engine, node-based instead of
   texture-from-scratch. (The post's link text is truncated in the API to
   `RodZill4/mater…`; the live repo uses a hyphen, `RodZill4/material-maker`
   — the underscore variant `RodZill4/material_maker` 404s, so copy the link
   from this page, not the post.)
4. [effekseer/Effekseer](https://github.com/effekseer/Effekseer) — ★2.4k, C,
   MIT, pushed 2026-10-30. Particle-effect editing tool for explosions,
   spells and combat — built so the *designer*, not the programmer, authors
   effects, with runtimes and plug-ins for playback in-engine.

**Worlds you can destroy, NPCs that find you**

5. [Zylann/godot_voxel](https://github.com/Zylann/godot_voxel) — ★4.3k, C++,
   MIT, pushed 2026-12-04. Voxel module for Godot: diggable/destructible
   terrain, caves, overhangs, streaming as players explore.
6. [recastnavigation/recastnavigation](https://github.com/recastnavigation/recastnavigation) —
   ★8.6k, C++, Zlib, pushed 2026-02-27. Industry-standard navmesh toolset:
   mesh generation, pathfinding, crowd simulation with collision avoidance.
   Oldest push in this list (February) — stable and standard, not abandoned.

**Animation, engine scaffolding, performance**

7. [guillaumeblanc/ozz-animation](https://github.com/guillaumeblanc/ozz-animation) —
   ★3.3k, C++, pushed 2026-08-01. Performance-focused skeletal animation
   library and toolset: load, play, blend. Caveat: GitHub reports its licence
   as `NOASSERTION` (no machine-readable SPDX flag) — check the in-tree
   licence before vendoring.
8. [ConfettiFX/The-Forge](https://github.com/ConfettiFX/The-Forge) — ★5.9k,
   C++, Apache-2.0, pushed 2026-08-27. Cross-platform engine framework —
   graphics infrastructure, resource loading, animation — shipping on PC,
   Steam Deck, consoles, mobile and Quest. The "don't write everything
   yourself" starting point for a custom engine.
9. [zeux/meshoptimizer](https://github.com/zeux/meshoptimizer) — ★9.4k, C++,
   MIT, pushed 2026-12-08. Mesh optimisation, simplification and compression
   so detailed models stop crushing the frame budget.
10. [Auburn/FastNoise2](https://github.com/Auburn/FastNoise2) — ★1.7k, C++,
    MIT, pushed 2026-11-10. SIMD node-graph noise generation for procedural
    terrain and textures — combine patterns visually, load the setup in-game.

## Provenance

Posted 2026-12-08 by [@Liyana_Coder](https://x.com/Liyana_Coder) (Liyana;
~34.5k views, 622 likes, 996 bookmarks at fetch — the most bookmark-heavy
post in this batch, filed-for-later shape). Framing: ten "insane" repos for
AAA-style games via Claude Code/Codex, ending with "what did I miss?".
Descriptions above are read from each repo, not the post.
