---
title: "34 links from three X posts: a game-dev stack and agent design tooling"
contenttype: reference
description: "Flat catalog of 34 links from three X posts — a free AI game-studio stack, Google's design specs for coding agents, and sixteen design, UI and motion libraries — with stars, language, licence and last push read from GitHub rather than from the posts."
topics:
  - design
  - ai
tags:
  - game-development
  - agent-skills
  - design
  - ui
  - web-design
  - open-source
  - github
  - mcp
  - motion-graphics
  - css
status: filed
created: 2026-12-08
updated: 2026-12-08
related:
  - /library/ai/twenty-open-source-game-dev-repos
  - /library/ai/claude-code-game-studios
  - /library/ai/ui-ux-pro-max-skill
  - /library/ai/hallmark
---

## Why I saved this

Thirty-four links off three timeline posts that arrived together: Leo's
(@double_burger_2) free AI game-studio stack, @RealMarvelX's Google design specs
for coding agents, and @m4lkxx's sixteen design, UI, motion and 3D repos. Leo's
list is already saved with full commentary on its own page — [20 open-source
game-dev repos for AI agents](/library/ai/twenty-open-source-game-dev-repos) —
so those entries here index the links and point at that detail instead of
retyping it. Every URL below was reachable on 2026-12-08.

## Notes

Stars, language, licence and last push are the GitHub API's on 2026-12-08, not
the posts'. Leo's numbers are honest in this paste — 41.8k claimed against 42.5k
actual for Claude Code Game Studios, 36.9k against 37.8k for mcp-for-blender,
Rapier exact at 6.2k — which is worth stating because the same list circulated
earlier with inflated counts (9.3k for dsh-game-studio against 1.1k, 14.3k for
Rapier). Two entries in the paste carry no URL, the Unreal plugin and Rapier;
they are resolved to their repos here and marked. Four repos are already on this
site as their own pages, and four more sit in the motion catalogues, so the
entries say where.

**Post 1 — @double_burger_2: the free AI game-studio stack (14 of its 20 repos)**

1. [Donchitos/Claude-Code-Game-Studios](https://github.com/Donchitos/Claude-Code-Game-Studios)
   — ★42.5k, Shell, MIT, Nov 9. 49 studio-role agents plus 75 workflow skills
   mirroring a real studio hierarchy, from one-page design doc to screenshot
   acceptance. Has its own page:
   [Claude Code Game Studios](/library/ai/claude-code-game-studios).
2. [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills)
   — ★13.9k, Python, Apache-2.0, Dec 7. 79 game-dev skills plus a router for
   Godot, Unity, Unreal, Roblox, three.js, Phaser and six more engines, checked
   on the real engines rather than described.
3. [htdt/godogen](https://github.com/htdt/godogen) — ★7.6k, Python, MIT, Nov 21.
   Skills for Claude Code, Codex and Antigravity covering engine selection, local
   free 3D modelling plus VO and SFX, and screenshot-or-recording acceptance.
4. [WhiteTowerAI/ohmygame](https://github.com/WhiteTowerAI/ohmygame) — ★5.8k,
   TypeScript, Apache-2.0, Dec 8. A one-person studio in one app: canvas, design
   docs, art and audio, code, auto-playtest, one-click web-multiplayer export,
   bring your own agent.
5. [majidmanzarpour/threejs-game-skills](https://github.com/majidmanzarpour/threejs-game-skills)
   — ★3.5k, Python, MIT, Nov 27. Ten skills for playable Three.js browser games:
   gameplay, graphics, UI, QA, optional AI-generated assets.
6. [ZSeven-W/dsh-game-studio](https://github.com/ZSeven-W/dsh-game-studio) —
   ★1.2k, JavaScript, MIT, Dec 4. One-sentence 2D and 3D templates, AI art swap,
   playtest, export to web or a sub-4 MB WeChat mini-game.
7. [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) —
   ★37.8k, Python, GPL-3.0, Dec 8. Community plugin that drives Blender from any
   LLM: scenes, materials, lighting, asset export. Not affiliated with the Blender
   Foundation, and GPL-3.0 is the licence to notice before vendoring.
8. [CoplayDev/unity-mcp](https://github.com/CoplayDev/unity-mcp) — ★16.5k, C#,
   MIT, Nov 17. Bridge between AI assistants and the Unity Editor: assets, scenes,
   C# scripts, tests, packaging.
9. [hi-godot/godot-ai](https://github.com/hi-godot/godot-ai) — ★4.0k, GDScript,
   MIT, Dec 7. MCP server and tools for the Godot editor with one-click config for
   the three agent CLIs.
10. [EpicGames/unreal-engine-skills-for-claude-code-plugin](https://github.com/EpicGames/unreal-engine-skills-for-claude-code-plugin)
    — ★2.1k, Shell, MIT, Oct 27. Epic's own Unreal skills plugin for Claude Code,
    credited with 30+ official toolsets over MCP; the repo carries no description.
    (No URL in the post; resolved here.)
11. [godotengine/godot](https://github.com/godotengine/godot) — ★121.7k, C++,
    MIT, Dec 8. The engine itself. Pure-text scenes and scripts are why agents cope
    with it better than with binary scene formats.
12. [mrdoob/three.js](https://github.com/mrdoob/three.js) — ★120.6k, JavaScript,
    MIT, Dec 7. Browser 3D; a playable prototype often fits in one HTML page. Also
    in the motion catalogues on this site.
13. [phaserjs/phaser](https://github.com/phaserjs/phaser) — ★41.0k, JavaScript,
    MIT, Dec 7. HTML5 2D framework with physics, animation and input out of the
    box, over Canvas and WebGL.
14. [dimforge/rapier](https://github.com/dimforge/rapier) — ★6.2k, Rust,
    Apache-2.0, Nov 1. High-performance 2D and 3D physics for web, Godot and Bevy.
    (No URL in the post; resolved here.)

**Post 2 — @RealMarvelX: design specs built for coding agents (4)**

1. [google-gemini/demolab](https://github.com/google-gemini/demolab) — ★5.2k,
   Apache-2.0, Nov 27. The Gemini team's own skills, prompts and scripts for
   building and reproducing model demos; home of the `gemini-frontend-design`
   skill the post credits with polished, non-generic frontend output.
2. [google-labs-code/design.md](https://github.com/google-labs-code/design.md) —
   ★29.7k, TypeScript, Apache-2.0, Dec 7. A format specification for handing a
   visual identity to a coding agent: Markdown plus YAML tokens (colour,
   typography, spacing, components) and the human-readable rationale beside them.
3. [design.md worked example: atmospheric-glass](https://github.com/google-labs-code/design.md/tree/main/examples/atmospheric-glass)
   — a path inside the repo, not a separate project: a complete DESIGN.md for a
   frosted-panel glassmorphism look, tokens included, plus its Tailwind config.
   The repo's other worked examples are `paws-and-paths` and `totality-festival`.
4. [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance)
   — ★29.6k, Apache-2.0, Dec 7. Chrome's curated modern-platform guidance (CSS,
   APIs, accessibility, performance) injected into a coding agent so it stops
   reaching for stale patterns.

**Post 3 — @m4lkxx: sixteen design, UI, motion and 3D repos**

1. [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
   — ★160.7k, Python, MIT, Dec 7. A searchable design-intelligence database the
   agent queries before writing UI: styles, palettes, font pairings, UX rules and
   stack-specific advice. Has its own page:
   [ui-ux-pro-max-skill](/library/ai/ui-ux-pro-max-skill).
2. [pbakaus/impeccable](https://github.com/pbakaus/impeccable) — ★123.7k, Rust,
   Apache-2.0, Dec 8. Design vocabulary as commands — polish, bolder, critique,
   audit — with deterministic detectors for AI-slop patterns.
3. [Nutlope/hallmark](https://github.com/Nutlope/hallmark) — ★68.4k, CSS, MIT,
   Nov 11. Anti-AI-slop skill: forces a theme choice from a catalogue of
   materials, builds around the user's goal, then lints the result. Has its own
   page: [Hallmark](/library/ai/hallmark).
4. [meta/astryx](https://github.com/meta/astryx) — ★35.4k, TypeScript, MIT,
   Dec 8. Meta's open-source design system, explicitly built so a coding agent can
   follow its rules reliably.
5. [shadcn-ui/ui](https://github.com/shadcn-ui/ui) — ★130.2k, TypeScript, MIT,
   Dec 7. Accessible components copied into your project instead of installed —
   which is why agents produce consistent, editable code on top of it.
6. [tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss) —
   ★99.2k, TypeScript, MIT, Dec 7. The styling layer most of the rest of this list
   assumes.
7. [magicuidesign/magicui](https://github.com/magicuidesign/magicui) — ★24.1k,
   MDX, MIT, Dec 7. Copy-paste animated components and effects for landing pages.
8. [GLips/Figma-Context-MCP](https://github.com/GLips/Figma-Context-MCP) —
   ★16.4k, TypeScript, MIT, Nov 15. MCP server that hands live Figma layout,
   styling and structure to a coding agent for design-to-code work.
9. [remotion-dev/remotion](https://github.com/remotion-dev/remotion) — ★78.3k,
   TypeScript, Dec 7. Video rendered from React at 60 fps. The licence is a custom
   two-tier one — free for individuals and small companies, paid above a size
   threshold — and it carries no SPDX id, so read `LICENSE.md` before commercial
   use. Also in the motion catalogues here.
10. [3b1b/manim](https://github.com/3b1b/manim) — ★97.5k, Python, MIT, Sep 9.
    Mathematical animation engine behind 3Blue1Brown's explainers. Slow-moving
    upstream; the actively maintained fork is `ManimCommunity/manim`.
11. [motiondivision/motion](https://github.com/motiondivision/motion) — ★36.2k,
    TypeScript, MIT, Dec 8. Framer Motion's successor: spring physics and gestures
    for React and plain JavaScript. Already in the motion catalogues here.
12. [greensock/GSAP](https://github.com/greensock/GSAP) — ★32.0k, JavaScript,
    Nov 4. Timeline-driven animation for complex motion. There is no LICENSE file
    in the repo at all: the README points at GreenSock's own "no charge" licence,
    and every plugin is now free. Already in the motion catalogues here.
13. [excalidraw/excalidraw](https://github.com/excalidraw/excalidraw) — ★137.1k,
    TypeScript, MIT, Dec 7. Hand-drawn-style whiteboard for diagrams, architecture
    sketches and wireframes.
14. [danielgatis/rembg](https://github.com/danielgatis/rembg) — ★26.0k, Python,
    MIT, Dec 4. Background removal in one call, for cutting subjects out of assets.

The remaining two entries in the third post repeat links already above: three.js
and a Blender MCP variant (the post names `ahujasid/blender-mcp`, which now
redirects to `mcp-for-blender`).
