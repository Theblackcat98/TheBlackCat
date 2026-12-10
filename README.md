# The BlackCat

**The BlackCat is Nick's personal, Git-native knowledge library.**

It is a place to keep bookmarks, AI skills, research, notes, projects, references, and other things worth remembering — with a simple Markdown repository underneath and a static website on top.

The important distinction is that **the repository is the archive; the website is only a view of it.**

That makes the content easy to read, edit, search, version, back up, and maintain with an agent.

## What it is

The BlackCat is not primarily a blog, bookmark manager, or documentation site.

It is closer to a personal digital library:

```text
                 The BlackCat
                      │
          ┌───────────┴───────────┐
          │                       │
       Archive                Presentation
          │                       │
   Markdown + YAML            Hugo + HTML/CSS
          │                       │
          └───────────┬───────────┘
                      │
                 Git repository
```

Everything important lives in ordinary text files. Git provides history and portability. Hugo turns those files into a static site.

## Why it is structured this way

A personal archive should survive changes in software.

The content should not depend on a particular CMS, database, JavaScript application, or documentation theme. The archive should remain useful even if the website is completely redesigned later.

For that reason, The BlackCat deliberately keeps the underlying model simple:

- **Markdown** is the source of truth.
- **Front matter** stores machine-readable metadata.
- **Directories** represent broad domains.
- **Content types** describe what an item actually is.
- **Tags and topics** describe cross-cutting concepts.
- **Collections** describe relationships between canonical items.
- **Git** provides version history and a durable backup.
- **Hugo** generates the static site.
- **An agent** can maintain and enrich the archive without needing to understand a complicated application stack.

## Content lifecycle

New material begins in the inbox and becomes part of the permanent library only after it has been classified and enriched.

```text
Saved material
      ↓
   inbox/
      ↓
  agent triage
      ↓
 classify / summarize / tag / deduplicate
      ↓
 canonical content
      ↓
 library / collections / notes / projects
```

The agent is intentionally allowed to be conservative. When it is uncertain, it should leave material in the inbox rather than inventing a taxonomy or creating duplicate content.

## Content types

The type describes **what something is**, not where it came from.

### `bookmark`

A saved external resource whose primary value is the resource itself and the annotations attached to it.

### `skill`

A reusable AI or agent skill, workflow, prompt system, or operational procedure. Supporting files can live beside the main record.

### `article`

Substantial researched or authored material intended to stand on its own.

### `note`

Personal thoughts, observations, hypotheses, working knowledge, and short-form synthesis. A note can later grow into an article.

### `project`

A coherent project and its associated documentation, decisions, references, and implementation knowledge.

### `collection`

A curated view across canonical items. Collections organize relationships without duplicating the underlying content.

### `reference`

Durable factual or technical material intended primarily for future lookup: specifications, manuals, standards, API references, glossaries, cheat sheets, and similar material.

This distinction prevents the archive from collapsing everything into “bookmarks.” For example, an external AI skill can have an external `source` while still being a `skill`, and a specification can have an external `source` while still being a `reference`.

## Repository structure

```text
TheBlackCat/
│
├── content/
│   ├── inbox/          # New material awaiting triage
│   ├── library/        # Permanent knowledge archive
│   │   └── ai/skills/  # Reusable AI/agent skills
│   ├── collections/    # Curated cross-library views
│   ├── notes/          # Personal and working notes
│   └── projects/       # Project knowledge
│
├── docs/               # Repository design and maintenance documentation
├── archetypes/         # Templates for each content type
├── layouts/            # Hugo presentation layer
├── assets/             # CSS (tokens → base → layout → components → code → pages) and site.js
├── static/             # Hosted pages (tools + showcase), the workshop kit, fonts, social card
├── scripts/            # Content lint, design checks, browser tests
├── .github/workflows/  # CI checks, GitHub Pages deployment, weekly link check
├── AGENTS.md           # Rules for automated content maintenance
└── hugo.yaml           # Hugo configuration
```

The library uses broad domains rather than an aggressively deep hierarchy. A directory answers **“what broad area does this belong to?”** while the content type answers **“what kind of thing is it?”** and tags/topics answer **“what concepts does this relate to?”**.

## Machine-readable content

A typical bookmark might look like:

```yaml
---
title: "Example Resource"
contenttype: bookmark
description: "A concise explanation of why this is worth keeping."
source: "https://example.com"
topics:
  - ai
tags:
  - agents
status: inbox
created: 2026-08-28
updated: 2026-08-28
---

## Why I saved this

A short explanation of why the resource is worth keeping.

## Notes

Useful observations, excerpts, or conclusions.
```

The exact schema can evolve, but the principle is stable: **metadata belongs in front matter; human-readable knowledge belongs in Markdown.**

## Agent-maintained by design

The repository is designed so an agent can safely perform routine maintenance such as:

- importing saved URLs
- identifying the correct content type
- fetching metadata
- summarizing resources
- suggesting tags and topics
- finding duplicates
- enriching existing items
- preserving supporting files
- creating related-content links
- maintaining collections
- moving processed items out of the inbox
- identifying stale or broken resources

The agent's rules live in [`AGENTS.md`](AGENTS.md). The formal content model is documented in [`docs/CONTENT_MODEL.md`](docs/CONTENT_MODEL.md). How every thumbnail family is made is documented in [`docs/THUMBNAILS.md`](docs/THUMBNAILS.md).

The central rule is simple:

> **When uncertain, do less.**

The goal is not to maximize the number of entries. The goal is to build an archive that becomes more useful and more trustworthy over time.

## Website

The public website is generated from the repository with Hugo and deployed through GitHub Pages.

The presentation layer is intentionally custom and lightweight: no theme, no framework, no build step beyond Hugo Pipes. Types are presented according to their role (a bookmark is a dense row, a project a card, an article a reading page) rather than treating every page as the same kind of document. The design system is described in [`docs/DESIGN.md`](docs/DESIGN.md).

### Tools and the showcase

Everything this site builds lives in one of two hubs, and the difference is what a visitor does
with it.

**Tools** (`/tools/`) take input and return output. Move a slider, paste a document, drop an
image, type a colour — the result on screen changes. If there is something to operate and
something different to get back, it is a tool.

**The showcase** (`/showcase/`) holds artifacts built to be looked at. A showcase piece can be
interactive — you can orbit a building, scroll through a film, hover a surface — but the
interaction only changes the view. Nothing is asked of you and nothing is produced for you: the
artifact is the point. So a cutaway you can rotate is a showcase piece, and so is a study that
lays ten material surfaces side by side so you can compare them. That it has a copy button does
not make it a tool; copying is not input.

The one-line test: **can the visitor put something in and get something different out?** Yes —
tools. No — showcase. "It moves when you drag it" decides nothing, because both hubs do that.

Both hubs read the same registry (`data/tools.yaml`), both artifacts live at `static/<slug>/`,
and both carry the workshop chrome. Only the registry category (`showcase`), the hub that lists
them, and the write-up location differ: `content/library/tools/<slug>.md` for a tool,
`content/showcase/<slug>/index.md` for a showcase piece.

### Working on it

```bash
make serve      # live-reloading dev server (drafts on)
make check      # build (warnings are errors) + lint of changed content + CSS coverage + contrast
make test       # + browser tests (search, filters, theme, copy, no-JS) and axe accessibility
make lint       # lint the whole content tree (reports existing debt; see docs/REVIEW.md)
make help       # everything else
```

- Hugo **0.147.4 extended** is pinned in CI; use the same locally.
- `python3 scripts/lint_content.py` enforces the [`AGENTS.md`](AGENTS.md) front-matter contract. In pull requests it checks the files that changed, so agents get the same feedback a human reviewer would.
- Home-page copy and the content-type vocabulary live in `hugo.yaml` (`params.hero`, `params.contenttypes`), not in templates.
- Social preview card: edit `scripts/og.py`, run it, commit `static/og.png`.

## Philosophy

The BlackCat is built around a few ideas:

1. **The archive should outlive the interface.**
2. **Plain text is a feature.**
3. **Content type should describe the thing, not its source.**
4. **Structure should help retrieval, not become bureaucracy.**
5. **Collections should create relationships, not copies.**
6. **Automation should enrich knowledge, not manufacture noise.**
7. **Uncertainty should lead to review, not confident guesses.**
8. **Git history is part of the memory of the system.**
9. **A tool is something you operate; a showcase piece is something you look at.** Both can be interactive, and neither is the other's upgrade.

The long-term goal is a personal knowledge base that can grow for years without becoming difficult to maintain — something closer to a living digital library than a collection of bookmarks.

## Future Tool Ideas

Here are 10 functional utilities planned for the site:

1. **Prompt Templating Sandbox**: A testing ground to run and validate agent system prompts against different variable inputs.
2. **Markdown Table Generator/Formatter**: A utility to generate, format, and align Markdown tables, including importing from CSV.
3. **JSON-to-Hugo Frontmatter Converter**: Quickly convert JSON configurations or API responses into valid Hugo YAML front matter.
4. **Semantic Token Mapper**: A utility for mapping and testing design system colors against WCAG contrast rules in bulk.
5. **Regex Visualizer and Tester**: A visual debugger and tester for regular expressions, explaining each part of the match.
6. **JWT (JSON Web Token) Decoder/Debugger**: A secure, client-side tool to decode and inspect JWT payloads without sending them to a server.
7. **Cron Expression Tester**: Translates cron scheduling expressions into human-readable times and shows upcoming run dates.
8. **OpenGraph Social Card Previewer**: Previews how a link will look when shared on various social platforms (X, LinkedIn, Slack, etc.) based on its meta tags.
9. **Git Commit Message Formatter/Linter**: Standardizes commit messages according to conventional commit guidelines.
10. **CSS Grid/Flexbox Layout Generator**: A visual builder that outputs clean CSS Grid or Flexbox code for complex layouts.
