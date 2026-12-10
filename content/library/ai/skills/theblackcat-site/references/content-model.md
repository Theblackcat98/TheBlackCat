# Content Model & Front Matter Recipes

The repo's own canon: `AGENTS.md` (contract, front matter reference, how the
site works) and `docs/CONTENT_MODEL.md` (7 contenttypes + metadata rules). This
file is the agent-side recipe sheet. Check any file you touch with
`python3 scripts/lint_content.py <file>`; it enforces the rules below.

## Reserved front matter keys — the #1 content-push CI killer

| Key | Reserved meaning | Failure mode if misused |
|---|---|---|
| `url` | Page permalink override | Absolute URL → build error "URLs with protocol (http*) not supported". Use `source` for external links. |
| `type` | Hugo content-type/layout routing | Silently breaks the contenttype taxonomy + library nav. Use `contenttype` (hugo.yaml maps `contenttype: contenttype`). Only `type: section` in `_index.md` files. |
| `draft` | Draft flag | `true` → page silently missing from production (this is the blog flow's intended mechanism). |
| `date` | Page date | Garbage strings break ordering silently. Always real time via `date` command. |
| `slug`, `weight` | URL slug / ordering | Unexpected URLs/order. (`weight` is also how docs/blog chapters are ordered, after which the first number in the file name decides.) |
| `source` | Canonical external URL (ours, not Hugo's) | Absolute http(s) only. `local://…` or a path renders a dead link: omit `source` instead. |

## Status and dates

- `status`: `inbox` (published but unlisted: noindex, hidden from search, home,
  library, tag pages and collections), `filed` (triaged), `active`, `draft`.
  Only `inbox` changes site behaviour; `draft: true` (the Hugo flag) is what
  hides a page entirely.
- `created` / `updated`: `YYYY-MM-DD`, real (`date +%F`). `hugo.yaml` maps
  them to Hugo's date/lastmod, so `created` is the sort date and the home page
  ("Recently added") and RSS use it. An item with no date never appears on
  the home page. Blog posts use `date:` with a time instead; either works.

If a build fails right after a content push: grep the changed files' front
matter for reserved keys first. Case study: `references/theblackcat-reserved-key-incident.md`.

## Recipes

### Bookmark (goes to `content/inbox/<slug>.md`)
```yaml
title: "<Page Title>"
contenttype: bookmark
description: "<one-line summary>"
source: "<url>"          # NOT url
topics: [<domain>]       # ai, programming, psychology, engineering, design,
tags: [<kebab-tags>]     # science, business, philosophy — reuse, lowercase
status: inbox
created: <YYYY-MM-DD>
updated: <YYYY-MM-DD>
```
Body: `## Why I saved this` + `## Notes`. Optional extras the site understands:
`related: [/library/…]` (hand-picked related items), `excludesearch: true`.

### Skill item (page bundle `content/library/ai/skills/<slug>/index.md`)
Same as bookmark but `contenttype: skill`, `status: filed` after triage,
body documents the skill's behavior. One skill per folder, never loose files.

### Blog post — see `references/blog-workflow.md`
Page bundle `content/blog/<slug>/index.md`, `draft: true` first push.

### Link catalog (`contenttype: reference`, `status: filed`)

"Add these links to my site" with a pasted digest of URLs is ONE flat catalog
page — not a bookmark per link, and not an inbox entry per post. File it in the
broadest fitting domain (`design` or `ai` for tooling digests), group it under a
bold heading per source post, and give one verified link per line with live
GitHub facts (stars, language, licence, last push).

- **Look for an existing page per source post before building.** A post may
already have its own annotated bookmark page (search `content/` for the post URL
and for a few of its repo URLs). Then the catalog indexes its links one line
each and points at that page for detail — retyping twenty annotated entries into
a second file is the duplication AGENTS.md forbids.
- **A second, fuller paste of the same material EXTENDS the same page.** Diff
the new URLs against what you just wrote, append only the missing ones, and
update title/description/counts in the same commit. A second catalog for the
same digest splits the record.
- **The number in the title is a claim about the links under it.** Count
distinct `](https://` targets in the file, not entries: a post that repeats two
links yields 44 entries against 42 distinct URLs, so state that arithmetic once
in the notes instead of promising 44 and delivering 42.
- **Pasted star counts belong to the post, not the repo.** Read them per repo
(`gh api repos/<o>/<r> --jq '{stars:.stargazers_count,lang:.language,lic:.license.spdx_id,pushed:.pushed_at,desc:.description}'`),
say which source the numbers are, and note the deltas — including a repo whose
last push is months old, which the post will not mention.
- **Resolve what the post leaves out.** An entry named without a URL (a physics
engine, a skill cited only through `npx skills add`) still needs a verified
target: find the repo and mark the entry as resolved.
- **A licence gap is content.** No SPDX id from the API means read the repo
(`LICENSE`, `LICENSE.md`, `COPYING`, then the README): a genuinely absent or
custom licence is a one-clause caveat in the entry, never an omission.
- Verify every URL returns 200 before committing, and after deploy count the
rendered `href="https://github.com/…"` targets in the built page against the
source list — a render that drops links is invisible in CI.

### Other types
`article`, `note`, `project` (page bundle), `collection` (points at items,
never duplicates), `reference` — placement rules in AGENTS.md.

- **Project**: add `language: Python`, `stars: 12`, `github: <repo url>` (shown
  on the card and in the facts sidebar). `pinned: true` puts it on the home page.
- **Collection**: members come from front matter, not from the body:
  ```yaml
  collect:
    items: [/library/ai/skills/grill-me]   # explicit picks, in order
    contenttype: skill                      # and/or a live query
    tag: agents
    topic: ai
  ```
- **A collection of visual material has to show the visuals.** A palette or art
  collection whose body only names the sets is a table of contents, not an
  artefact, and the owner will say so. goldmark runs with `unsafe: true`, so the
  body can carry raw HTML: one grid `<div
  style="display:grid;grid-template-columns:repeat(auto-fill,minmax(125px,1fr));gap:15px 14px">`
  per set, one `<figure>` per item with the thing itself drawn as a
  `linear-gradient` and the caption carrying the name plus its first→last value.
  **125px is the number that matters**: it gives 5 columns in the ~707px article
  column and 2 at 390px, and any wider leaves a ten-item set with a two-card
  orphan row that reads as unfinished. Inline styles only — no CSS file, no
  template, so no approval gate — colours from the data, text from `--ink` /
  `--ink-3` so light and dark both hold. Stepped 50–900 ramps also need a
  hairline seam per step (`repeating-linear-gradient` layered over the colour
  gradient), or the near-paper first swatch vanishes into the background and the
  bar stops reading as discrete blocks. Put the full values in a `title`
  attribute rather than printing twenty hex codes under a 130px card.
- **A figure caption is single-line by convention, so a longer value string is
  silently cut.** The caption span carries `white-space:nowrap` +
  `text-overflow:ellipsis`; a screening spec such as `Round dot · 6 px · 45°` fits
  the name but ellipses away the angle. When the caption carries more than the
  first→last pair, drop the nowrap trio for that set only and let it wrap to two
  lines — then prove it in the DOM (`scrollWidth <= clientWidth` for every
  caption), because an ellipsed field reads as a design choice rather than a bug
  until it deletes the very attribute the set existed to show. When the per-item
  attribute IS the point, the caption holds the attribute and `title` holds the
  hexes; that is the reverse of the usual split and it is the right way round.
- **The counts are prose on this page too.** A new set means the collection
  `title`, `description`, the intro sentence and the closing "swatch positions /
  colours" note all change in the same commit, or a correct grid sits under a
  stale claim. Pair stops (duotone) count as two colours, not one.

## Taxonomy rules

- Hugo indexes front matter by the taxonomy's **plural** name; hugo.yaml maps
  `contenttype: contenttype` so the FM field works. Term pages live at
  `/contenttype/<value>/` (no `/types/` — that era is documented in the
  rendering incident reference).
- Reuse existing terms case-insensitively; write lowercase kebab-case.
  `python3 scripts/lint_content.py --vocab` prints every domain, topic and tag
  in use with counts.
- Library domains in use: ai, programming, tools, design (run `--vocab` for the
  live list; don't create a new domain casually). `design` is a real folder with
  content in it — a design/UI-tooling reference belongs there, not in `tools`,
  whose domain means "tools this site hosts".

## Triage (weekly, cron 95f72348ff15, Sun 23:00)

1. Sync clone; list `content/inbox/`.
2. Classify each item per AGENTS.md: broadest fitting `library/<domain>/`;
   skills → page bundles under `library/ai/skills/<slug>/index.md`.
   Uncertain → leave in inbox and say why.
3. Dedupe by `source:` URL — enrich existing canonical file instead of
   creating duplicates.
4. Promote via `git mv`, set `status: filed`, refresh `updated:` (real date).
5. Normalize front matter: add `description:` if missing; tags lowercase;
   drop any `local://` `source`.
6. Lint the moved files (`python3 scripts/lint_content.py <files>`), commit
   (only those files), push, CI-gate, spot-check live URLs.
7. Report: filed/left + reasoning + CI status.
