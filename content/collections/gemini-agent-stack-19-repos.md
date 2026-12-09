---
title: "Gemini agent stack — 19 repos for a dev team that ships"
contenttype: collection
description: "Synapse366's everyday Gemini stack as 19 GitHub repos — Gemini CLI, agent skills, DevTools MCP, web guidance, self-improving harnesses, ADK, A2A/A2UI protocols, ARTEMIS phone control, Stitch design skills, LangExtract, TimesFM, MediaPipe, Workspace CLI and on-device gallery — with stars, licence and last-push facts read from GitHub."
source: "https://x.com/Synapse366/status/2130354843923394688"
topics:
  - ai
  - programming
  - agents
tags:
  - agents
  - ai
  - skills
  - cli
  - mcp
  - python
  - typescript
  - open-source
  - workflows
status: active
created: 2026-12-09
updated: 2026-12-09
---

A "stop chatting, start shipping" stack post: the author's exact everyday setup
for turning Gemini into a team that builds, fixes and polishes. The value is
the curation — terminal agent, skills, browser-control MCP, web best-practice
guidance, agent frameworks and protocols, phone automation, design memory,
structured extraction, forecasting, on-device vision and Workspace autopilot.
Pipeline in the post: Prompt → build → fix → polish → ship.

## The 19 repos

Facts read from each repo (2026-12-09), not from the post. Four of the post's
URLs 404 on GitHub — all four repos moved, and the links below are the live
locations with the stale URL noted.

**Terminal and skills**

1. [google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli) —
   ★109.8k, TypeScript, Apache-2.0, pushed 2026-12-09. The open-source AI
   agent that puts Gemini in the terminal.
2. [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) —
   ★123.6k, JavaScript, MIT, pushed 2026-12-03. Production-grade engineering
   skills for AI coding agents — the most-starred repo in this stack.
3. [google/skills](https://github.com/google/skills) — ★25.8k, Python,
   Apache-2.0, pushed 2026-12-08. Agent Skills for Google products and
   technologies.
4. [google-gemini/demolab](https://github.com/google-gemini/demolab) — ★5.6k,
   JavaScript, Apache-2.0, pushed 2026-12-08. Skills, prompts and scripts used
   to build and reproduce Gemini model demos. The post links
   `google-gemini/gemini-demolab`, which 404s — this is the live path.

**Browser, guidance, harness**

5. [ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) —
   ★62.3k, TypeScript, Apache-2.0, pushed 2026-12-08. Chrome DevTools for
   coding agents — the find-and-fix-bugs loop.
6. [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) —
   ★29.8k, Apache-2.0, pushed 2026-12-07. Keeps a coding agent on current web
   best practices instead of "the AI way".
7. [google-research/harness2](https://github.com/google-research/harness2) —
   ★27.5k, Python, Apache-2.0, pushed 2026-11-02. Recursive agent harnessing
   for an open world — agents that improve themselves, with paper and
   benchmark guides in-repo.

**Agent frameworks and protocols**

8. [google/adk-python](https://github.com/google/adk-python) — ★22.6k,
   Python, Apache-2.0, pushed 2026-12-09. Code-first toolkit for building,
   evaluating and deploying agents.
9. [a2aproject/A2A](https://github.com/a2aproject/A2A) — ★26.9k, Apache-2.0,
   pushed 2026-12-09. Agent2Agent: the open protocol for communication between
   agentic applications. (GitHub's top-language flag says Shell — it is a
   spec-plus-samples repo, not a Shell project.)
10. [a2ui-project/a2ui](https://github.com/a2ui-project/a2ui) — ★19.6k,
    TypeScript, Apache-2.0, pushed 2026-12-09. Generative UI framework: agents
    stream layout data, apps render it with native components (React, Angular,
    Flutter, SwiftUI, Jetpack Compose).

**Review loop, design memory, app design**

11. [google/elephant-goldfish-model](https://github.com/google/elephant-goldfish-model) —
    ★26.2k, Python, Apache-2.0, pushed 2026-12-08. Open-source plugin for
    designing and reviewing software with agents — one plans, the other
    checks. The post links `google/elephant-goldfish`, which 404s.
12. [google-labs-code/design.md](https://github.com/google-labs-code/design.md) —
    ★29.8k, TypeScript, Apache-2.0, pushed 2026-12-07. A format spec for
    describing a visual identity to coding agents — persistent design-system
    memory.
13. [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) —
    ★17.4k, TypeScript, Apache-2.0, pushed 2026-12-07. Agent Skills for the
    Stitch MCP server (one prompt → full app design), following the open
    Agent Skills standard.

**Data, forecasting, vision**

14. [google/langextract](https://github.com/google/langextract) — ★39.5k,
    Python, Apache-2.0, pushed 2026-12-07. Structured extraction from messy
    text with precise source grounding and interactive visualisation.
15. [google-research/timesfm](https://github.com/google-research/timesfm) —
    ★36.1k, Python, Apache-2.0, pushed 2026-11-13. Time-series foundation
    model for forecasting.
16. [google-ai-edge/mediapipe](https://github.com/google-ai-edge/mediapipe) —
    ★38.1k, C++, Apache-2.0, pushed 2026-12-09. Cross-platform ML for live
    and streaming media — hands, face, gestures.

**Workspace and on-device**

17. [googleworkspace/cli](https://github.com/googleworkspace/cli) — ★32.7k,
    Rust, Apache-2.0, pushed 2026-12-05. Community CLI for Workspace APIs
    (Drive, Gmail, Calendar, Sheets, Docs, Chat, Admin), dynamically built
    from the Discovery Service, with agent skills. The post links
    `googleworkspace/workspace-cli`, which 404s — the tool now lives in this
    monorepo (crate `google-workspace-cli`).
18. [google-ai-edge/gallery](https://github.com/google-ai-edge/gallery) —
    ★25.7k, Kotlin, Apache-2.0, pushed 2026-12-09. On-device ML/GenAI gallery
    for trying models locally with zero internet. The post links
    `google-ai-edge/ai-edge-gallery`, which 404s.
19. [google/artemis](https://github.com/google/artemis) — ★18.7k, Python,
    Apache-2.0, pushed 2026-10-01. Natural-language instructions into reliable
    Android automation, with logs and hooks for Antigravity, Codex and Claude
    Code; claims 99%+ on the AndroidWorld benchmark. Oldest push in the stack
    (October) — verify against your device before depending on it.

## Provenance

Posted 2026-12-08 by [@Synapse366](https://x.com/Synapse366) (~1.3k views, 29
likes, 25 bookmarks at fetch). Framing is "Gemini 4 Neon" plus a senior-dev
team that ships instead of retrying. It quotes the author's own earlier post
pointing at a linked article guide — the sales angle is theirs, the repos check
out independently, except for the four stale URLs corrected above. A 40-second
demo video ships with the post.
