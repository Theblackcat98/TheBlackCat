---
title: "Texel — A field guide to 3D graphics techniques"
contenttype: bookmark
description: "Verified field guide to 3D rendering techniques: what each one is, when to pick it, which engine ships it, plus rendered WebGL2 plates, measured GPU cost and the papers behind every entry."
source: "https://texelatlas.wrong.systems/"
topics:
  - design
  - programming
tags:
  - 3d
  - graphics
  - rendering
  - shaders
  - reference
  - threejs
status: filed
created: 2026-12-15
updated: 2026-12-20
---

## Why I saved this

A single reference for 3D rendering techniques where every claim is checked against the paper or repository it cites, rather than curated by hand.

## Notes

451 technique pages across 12 families — light transport & GI (46), visibility/shadows/AO (30), materials & BRDFs (50), stylized/NPR (33), geometry/SDF (43), procedural (34), atmosphere/water/volumes (27), simulation (46), capture & splatting (43), generative 3D (39), post/color (33), performance/LOD (27). Each entry states what it is, failure modes, where it runs per engine, and similar/alternative techniques.

What is on the site:

- **Per-technique pages** (`/t/<slug>/`, and a machine-readable `.md` at `/t/<slug>.md`) — sources, engine support, a rendered preset plate, GPU weight.
- **Compare** (`/compare/`) — side-by-side table across all 451: execution fidelity, NVIDIA T4/L4/A100 GPU weights, 8-engine support, pipeline I/O, WebGL2 previews.
- **Diagnose** (`/diagnose/`) — 16 visual symptom plates mapping 1913 failure modes to culprits and fixes.
- **Choose** (`/choose/`) — ranks techniques by engine, frame budget and look, and assembles a dataflow-ordered Render Pipeline Spec with starter scaffolds.
- **Studio** (`/studio/`) — combine techniques, check dataflow, run live WebGL2 specimens side by side.
- **TexelBench** (`/bench/`) — a WebGL2 scene benchmark for AI coding agents with synthetic defects and anti-gaming checks.
- **Crosses** (`/ideas/`) — 71 combination ideas (one technique's output feeding another's input), each with prior-art searches on the page.
- **For agents** (`/for-agents/`, `/llms.txt`, `/refs.bib`) — per-engine playbooks, JSON endpoints under `/api/v1/`, a RAG pack and a `texelatlas-mcp` server (14 tools).

Verification method (`/about/`): each source is resolved at its authority (arXiv, Crossref, DOI, GitHub, HTTP, Wayback) and the citation overwritten with what the authority returns; a technique only survives if a primary source does. Last full run 2026-12-01: 773 sources verified.

License and provenance: own text and data are CC BY 4.0, linked code and presets keep their own licenses. Source repo is [wrong-nebula/texelatlas](https://github.com/wrong-nebula/texelatlas) (public, HTML, 8 stars, last push 2026-12-08); part of [wrong.systems](https://wrong.systems/research/texelatlas/). No pricing, ads or sponsor surface found.

Caveats: the `/llms.txt` quickstart advertises `npx -y texelatlas-mcp`, but the npm package `texelatlas-mcp` returned 404 on the registry when checked (2026-12-15). `/about/` says "434 techniques kept" while the sitemap lists 451 `/t/` pages.
