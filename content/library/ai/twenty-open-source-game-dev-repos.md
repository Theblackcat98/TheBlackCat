---
title: "20 open-source game-dev repos for AI agents"
contenttype: bookmark
description: "Leo's roundup of twenty open-source repos that together cover an AI game studio — agent skill packs, engine MCPs, engines, art and music generation, and automated playtesting — with stars, language, licence and last-push facts read from GitHub rather than from the post."
source: "https://x.com/double_burger_2/status/2128762823241277481"
topics:
  - programming
  - ai
tags:
  - game-development
  - agents
  - mcp
  - open-source
  - github
  - godot
related:
  - /library/ai/claude-code-game-studios
status: filed
created: 2026-12-04
updated: 2026-12-06
---

## Why I saved this

A 20-repo list from @double_burger_2 (Leo, Dec 3 2026, in Chinese) framed as a
complete free AI game studio to hand to Claude Code, Codex or Antigravity: the
premise is that models already produce a runnable demo fast, and the quality
gap to a professional studio sits in process, engine control, art and music,
and automated playtesting — so the list is organised as studio skills, engine
MCPs, engines, asset generation, and playtesting. Kept with live GitHub facts;
the post's own star counts are unreliable (see Notes).

## Notes

Facts below are from the GitHub API on 2026-12-04. The post's star counts are
stale or inflated for most entries — dsh-game-studio is claimed at 9.3k against
an actual 1.1k, Rapier 14.3k against 6.2k, while Playwright is claimed at
48.9k against an actual 101.8k — so every number here is GitHub's, not the
post's. Three repos are already on this site: Claude Code Game Studios has its
own page in the library, and Godot and three.js appear in earlier catalogues.
The post's video is a montage of game clips with no repo names in it. The
author's replies could not be checked (the thread does not fully load
logged-out), so any links added in replies are not captured here.

**Game-dev skills and workbenches**

1. [Donchitos/Claude-Code-Game-Studios](https://github.com/Donchitos/Claude-Code-Game-Studios)
   — ★42.1k, Shell, MIT. "Turn Claude Code into a full game dev studio": 49 AI
   agents, 75 workflow skills, and a coordination system mirroring a real
   studio hierarchy. Already on this site as its own library page. Last push
   Nov 9.
2. [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills)
   — ★13.4k, Python, Apache-2.0. 79 game-dev skills plus a router for Godot,
   Unity, Unreal, Roblox, three.js, Phaser and 6 more engines, checked on the
   real engines. Pushed Dec 4.
3. [htdt/godogen](https://github.com/htdt/godogen) — ★7.5k, Python, MIT.
   Listed in the post as "GameDev Skills": skills for Claude Code, Codex and
   Antigravity to build games, "and anything else a game engine renders well".
   Last push Nov 21.
4. [WhiteTowerAI/ohmygame](https://github.com/WhiteTowerAI/ohmygame) — ★5.4k,
   TypeScript, Apache-2.0. A one-person game studio in one app: game canvas,
   design, code and publishing, bring your own key. Pushed Dec 4.
5. [majidmanzarpour/threejs-game-skills](https://github.com/majidmanzarpour/threejs-game-skills)
   — ★3.4k, Python, MIT. Agent skills for building playable, polished Three.js
   browser games: gameplay, graphics, UI, QA, and optional AI-generated 3D,
   image and audio assets. Last push Nov 27.
6. [ZSeven-W/dsh-game-studio](https://github.com/ZSeven-W/dsh-game-studio) —
   ★1.1k, JavaScript, MIT. Describe a small game in one sentence, play it in
   the DeepSeek Harness sidebar, swap in AI art, and publish to GitHub Pages or
   Cloudflare in one click. The post's WeChat mini-game framing is not what the
   repo describes. Pushed Dec 4.

**Engine MCPs**

7. [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) —
   ★37.3k, Python, GPL-3.0. Community plugin to control Blender with any LLM;
   not affiliated with the Blender Foundation. Pushed Dec 4.
8. [CoplayDev/unity-mcp](https://github.com/CoplayDev/unity-mcp) — ★16.4k, C#,
   MIT. A bridge between AI assistants and the Unity Editor: manage assets,
   control scenes, edit scripts, automate tasks. Last push Nov 17.
9. [hi-godot/godot-ai](https://github.com/hi-godot/godot-ai) — ★3.9k,
   GDScript, MIT. MCP server and AI tools for the Godot engine. Pushed Dec 4.
10. [EpicGames/unreal-engine-skills-for-claude-code-plugin](https://github.com/EpicGames/unreal-engine-skills-for-claude-code-plugin)
    — ★2.1k, Shell, MIT. Epic's own Unreal Engine skills plugin for Claude
    Code. The repo carries no description; the post credits it with 30+
    official toolsets via MCP. Last push Oct 27.

**Engines and 3D generation**

11. [godotengine/godot](https://github.com/godotengine/godot) — ★121.5k, C++,
    MIT. The Godot engine: multi-platform 2D and 3D. Already catalogued on
    this site. Pushed Dec 3.
12. [mrdoob/three.js](https://github.com/mrdoob/three.js) — ★120.3k,
    JavaScript, MIT. The JavaScript 3D library behind most web 3D. Already
    catalogued on this site. Pushed Dec 5.
13. [phaserjs/phaser](https://github.com/phaserjs/phaser) — ★41.0k,
    JavaScript, MIT. A 2D game framework for HTML5 games on desktop and
    mobile browsers, Canvas and WebGL. Pushed Dec 4.
14. [dimforge/rapier](https://github.com/dimforge/rapier) — ★6.2k, Rust,
    Apache-2.0. 2D and 3D physics engines focused on performance. Last push
    Nov 1.
15. [microsoft/TRELLIS.2](https://github.com/microsoft/TRELLIS.2) — ★13.4k,
    Python, MIT. Microsoft's 3D generation model: native and compact
    structured latents, generating game-ready assets from text or images.
    Last push Jul 10.

**Art and music generation**

16. [arjun988/blender-skills](https://github.com/arjun988/blender-skills) —
    ★6.0k, TypeScript, MIT. 94 specialist Blender skills for Cursor, Claude
    Code, Kiro and Codex: an MCP-powered production pipeline from blockout to
    engine export. Last push Nov 6.
17. [patch-gg/pixelfx](https://github.com/patch-gg/pixelfx) — ★11.2k,
    JavaScript, MIT. 244 pixel-art effects, every one a small piece of code,
    plus a Claude Code skill to make your own. Last push Nov 13.
18. [ACE-Music/ACE-Step-1.5](https://github.com/ACE-Music/ACE-Step-1.5) —
    ★15.5k, Python, MIT. A local music generation model supporting Mac, AMD,
    Intel and CUDA devices. Last push Nov 8.

**Automated playtesting and modding**

19. [microsoft/playwright](https://github.com/microsoft/playwright) —
    ★101.8k, TypeScript, Apache-2.0. Microsoft's web testing and automation
    framework: Chromium, Firefox and WebKit through one API. In the post as
    the web-game playtesting driver. Pushed Dec 5.
20. [rehan-remade/universal-modder](https://github.com/rehan-remade/universal-modder)
    — ★10.0k, Python, MIT. "Point Claude at any game": skills, tools and the
    fal MCP that let Claude Code mod almost any PC game — recon, reverse
    engineering, generated art/3D/audio, in-game testing, showcase videos.
    More a modding toolkit than the automated playtester the post files it
    as. Pushed Dec 5.
