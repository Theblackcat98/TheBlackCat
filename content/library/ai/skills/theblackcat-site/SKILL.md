---
name: theblackcat-site
description: "Operate Nik's TheBlackCat site: save bookmarks, write blog posts (draft-flag flow), weekly triage, and maintain the Hugo repo safely."
version: 1.14.4
author: Hermes Agent
license: MIT
platforms: [linux]
metadata:
  hermes:
    tags: [GitHub, bookmarks, blog, Hugo, TheBlackCat, knowledge-base]
    related_skills: [github]
---

# The BlackCat Site

Operates Nik's public knowledge library **Theblackcat98/TheBlackCat** —
local clone at `~/hermes/repos/Theblackcat98/TheBlackCat` (branch `main`).
Hugo site, deployed by GitHub Actions (`.github/workflows/pages.yaml`)
on every push to `main`. Live at https://theblackcat98.github.io/TheBlackCat/

⚠️ **The repo is PUBLIC.** Only public information goes in. If the user
includes personal/private context, confirm before writing it into the repo.

## Triggers

- "bookmark this" / "add to my bookmarks/library/BlackCat" → bookmark workflow
- "save this to [the] website/site" with links and no HTML file means the
  **public BlackCat library**, not a LAN artifact: one inbox entry per post via
  the bookmark workflow. The sites hub is only for a page/artifact explicitly
  asked for on the LAN; building that first and being redirected wastes a build.
- "add this to my website" / "put this on the site" / "add it to the site"
  **with an HTML file** → the PUBLIC site, every time. The LAN wall is never the
  default for an artifact Nik sends in chat; it is only right when he names the
  LAN/wall/`:8899` or asks for a preview artifact. Build the wall card first and
  you get redirected and rebuild the whole thing — "I asked for the site, not
  the wall". Take the destination from his own words: **"showcase(s)" is the
  literal `/showcase/` section** (registry row with `category: showcase` plus
  `content/showcase/<slug>/index.md`), "tools"/"workshop" is `/tools/`, and
  neither is a library entry. Only an artifact with no destination named lands
  as `static/<slug>/` + a `contenttype: article` library entry.
- A **rendered 3D/Canvas scene** is showcase material by default (built to be
  looked at), a calculator/converter/editor is a tool. When the artifact is
  genuinely both, file it as showcase — the tools hub filters showcase out, so
  a mis-filed art piece litters the workshop.
- "make a film / poster / page **about** the site" → the site is the SUBJECT,
  not the destination. Unless Nik names the repo, the artifact lands on the LAN
  wall (`lan-sites-hub`) and the reply carries the `:8899` link; nothing about
  the site goes into the public repo just because the site is what it is about.
- "add this tool to my website" **with a URL to someone else's interactive
  tool** → hosted copy: build our own page under `static/<slug>/`, never a
  vendored bundle — see `references/static-tool-pages.md`
- "write a blog post about X" / "blog this" → blog workflow (draft)
- "publish X" / "publish <slug>" → blog workflow (publish step)
- Editing this skill itself (SKILL.md or any reference) → do the edit in the
  skill store AND refresh the in-repo mirror (see "Standing: repo mirror")
- Weekly triage (cron 95f72348ff15, Sun 23:00) → triage section
- Site bugs, rendering issues, config/menu changes → site-model reference,
  then **propose, never push fixes without Nik's approval**. Report in the
  shape he expects: the cause **once**, the fix, the proof, then stop
  restating it from other angles — repeating the same diagnosis in four
  framings reads as padding and he will say so. Frame it as the card
  affordance problem, not a mystery: "the title was never a link" beats three
  paragraphs of what it is not.

## Router — load the reference before acting

| Task | Load |
|---|---|
| Save a URL as a bookmark | `references/bookmark-workflow.md` |
| Weekly inbox triage / promote inbox items | `references/bookmark-workflow.md` (triage section) |
| Write or publish a blog post | `references/blog-workflow.md` |
| Site facts: layouts, config, taxonomy, CSS, menu, deploy, data pages (dashboard + its nightly sync) | `references/site-model.md` |
| Front matter recipes, reserved keys, placement rules | `references/content-model.md` |
| Dead links, the weekly link-check issue, lychee/CI link checking | `references/link-check.md` |
| Projects section, GitHub-repo sync, generated project pages | `references/projects-sync.md` |
| Publish an HTML artifact as a live page (sent file → `static/<slug>/`) | `references/live-artifact-pages.md` |
| Unify two self-contained HTML artifacts into one hosted page (scoped CSS, shimmed inits, token remap) | `references/merging-self-contained-pages.md` |
| Build a hosted page we own — new tool, reimplementation, spec sheet, or a rework (registry, thumbs, generator, hub moves tools⇄showcase, local test loop) | `references/static-tool-pages.md` |
| Past build/rendering incidents (context for debugging) | `references/theblackcat-*.md` |
| Build/preview the site locally, or debug a template/section/CSS change before pushing | `references/local-preview.md` |
| Fix and verify a hand-written page under `static/` (worktree, click-through, both themes) | `references/local-preview.md` § hand-written static pages |

## Hard rules (every task)

1. **Sync first**: `git -C ~/hermes/repos/Theblackcat98/TheBlackCat pull --ff-only`
2. **Never push fixes without Nik's approval** — diagnose read-only, propose,
   wait. Pre-authorized exceptions: bookmark saves, blog draft/publish per
   workflow, triage per its section, skill-mirror refreshes per the standing
   section below. Everything else (templates, CSS, config,
   menu, deletions) needs an explicit OK. Deliver a site fix as a **pull request
   against `main`** (branch + PR, CI-gated), not a direct commit on `main`: that
   is Nik's standing choice when both routes are offered. The approval gates the
   merge, not the work — build and verify first, then ask. **`AGENTS.md` carries an additional
   host-level approval prompt on every write**, separate from the push gate:
   read it once, then send ONE `write_file` carrying the whole edited file. Each
   `patch` call is another prompt, and an unanswered prompt blocks that edit
   outright, so a four-hunk doc change made as four patches is four chances to
   lose the work. Follow the full-file write with `git diff --unified=0 <file>` —
   re-typing a 300-line document is where an unrelated sentence gets rewritten by
   accident. If it is refused, do
   not route around it through terminal or execute_code — put the same note in
   this skill's references (pre-authorized) and tell Nik the contract file is
   waiting on an approval.
3. **Reserved front matter**: the field is `source` NOT `url`; `contenttype`
   NOT `type`; `draft: true` silently hides a page; dates from `date +%F`,
   never invented. Full table: `references/content-model.md`.
4. Reuse existing tags/topics case-insensitively; write lowercase kebab-case.
5. New items start in `content/inbox/` with `status: inbox` — promotion is
   triage's job (unless Nik asks to file directly).
6. Commit only files you touched — stage explicit paths (`git add <paths>`),
   never `git add -A`/`commit -a`. The checkout can carry uncommitted edits
   from another session; leave those alone and out of your commit. Never mix
   content and non-content (layouts/CSS/config/scripts) commits.
7. **Verify after every push**: CI run whose `headSha` matches YOUR commit →
   `success`, then live URL 200. Never gate on `gh run list -L 1` alone — right
   after a push the newest visible run can still be the previous commit's green
   one, a false pass (hit 2026-10-07). Template/CSS changes additionally
   need the preview loop + pixel screenshots: `references/local-preview.md`.
8. Don't run `hugo` locally except for debugging, at CI's exact version
   (0.147.4 extended, extracted without root). CI owns deploys. Install, the
   `-b http://127.0.0.1:PORT/` trap and the minified-HTML grep traps:
   `references/local-preview.md`.
9. Never commit `public/` or `resources/` (gitignored 2026-09-04 — CI builds
   fresh; tracked build output shipped stale hextra-era files until purged).
10. **Dead references are content debt, not issue debt.** When Nik says "amend
   the issues" about a link-check report, fix the links in `content/`; the
   issue list is the symptom. One dead URL in two entries is two edits, and a
   report that reappears every Monday is a workflow bug, not a backlog item.
   Procedure, rot classes and the verified local lychee recipe:
   `references/link-check.md`.
11. **The remote can move between your sync and your push** (another agent
   pushes `main` too). Integrate with `git -c rebase.autoStash=true rebase
   origin/main` — plain `rebase` refuses on the dirty tree another session left
   behind, and `git stash`/`checkout` would disturb that session's work. Then
   re-gate on CI for the NEW `headSha` (rule 7).
   **Check the branch before you commit**: `git rev-parse --abbrev-ref HEAD`. A
   clone directory is not necessarily on `main` — another session can park it on
   a `pr/*` branch, and committing there files your bookmark under their branch.
   Safe move when it is not `main`: commit anyway, push with
   `git push origin HEAD:main` (a fast-forward when your commit's parent is
   `origin/main`), then restore their ref with `git reset --keep <their-old-tip>`
   —   `--keep` moves the branch back to their tip while preserving their
   uncommitted edits. **Never `rebase origin/main` with their branch checked
   out**: the rebase replays only YOUR commits and silently drops their unpushed
   tip commit. A detached-worktree `git push origin HEAD:main` can print a
   `remote: - Cannot update this protected ref.` warning in the same output as
   a successful `old..new  HEAD -> main` ref update; confirm the ref moved with
   `git ls-remote origin refs/heads/main` and gate on the CI run whose `headSha`
   is yours before reporting success.
12. **Long verification loops need a visible pulse.** After several minutes of
   tool calls with nothing said (hugo builds, lychee sweeps, CI waits), send one
   line: what is verified, what is left. Silence reads as a stall and Nik will
   ask what is taking so long.
13. **`content/projects/` is generated, not curated.** `scripts/sync_projects.py`
   owns it; a page it created is rewritten every run and deleted when the repo
   stops qualifying, while a hand-written page keeps its body and only has
   `stars` refreshed. Never hand-add a page for a public repo (the sync will
   make one), and never rewrite a curated `language` with GitHub's value.
   Rules, manifest and verification ladder: `references/projects-sync.md`.
14. **A standalone HTML artifact becomes `static/<slug>/index.html` plus its
   entry in ONE commit** — the asset is the content, so the content/non-content
   split (rule 6) does not apply to that pair, and two commits would ship a live
   page whose link 404s. The entry is a `contenttype: article` library page when
   no destination was named, and a `data/tools.yaml` row with
   `category: showcase` plus `content/showcase/<slug>/index.md` when it is art
   (hard rule 15 carries the rest of that contract). Copy the artifact
   byte-identical except for a defect that stops it rendering at all — a broken
   artifact is not "as authored", it is a black page; fix the minimum, and say
   what you changed in the write-up. **A 200 is not proof a canvas page works**:
   screenshot the completed state and check pixels (mean luminance, distinct
   colours) — a shader that fails to compile serves a black screen at 200. Keep the md5 to prove what Pages serves, and
   never tidy anything else. Recipe, browser-render checks and the
   unquoted-attribute grep trap: `references/live-artifact-pages.md`.
15. **A tool URL is not a bookmark.** When Nik sends a link to someone else's
   interactive tool and says "add this to my website", the default is a page
   under `static/<slug>/`, not an inbox entry. But "host the tool" and "save
   the link" differ by hours, so settle which with ONE question before
   building — unless the request names the destination outright ("add this to
   my bookmarks"), which is an answer, not an ambiguity: run the bookmark
   workflow and do not make Nik re-confirm it. Never copy a production bundle — no license and no public repo
   means no right to the code; read the original for behaviour, then write our
   own implementation on the site's tokens. When the ask is a whole suite
   ("add all these tools"), the host-versus-bookmark question is already
   settled — don't re-ask it, plan instead: catalogue the modules, phase the
   build (engine first, then cheap high-traffic tools, dependency-heavy ones
   last) per `references/static-tool-pages.md` § Porting a whole tool suite,
   and put a dependency that would break the site's no-third-party rule
   (an AI model from a CDN, say) to Nik as a decision instead of absorbing it.
   A new tool is additive and ships
   direct to `main` in ONE commit (page + write-up + `data/tools.yaml` row +
   both thumbnails) because `scripts/check_tools.py` fails on any missing
   piece. Contract, checks and the Hugo-less thumbnail fallback:
   `references/static-tool-pages.md`.

16. **A "synced nightly" line on a page is a claim, not a fact.** Before you
   trust or extend a generated page, prove the producer runs
   (`gh run list --workflow=<file>`) and that its input can see what it claims
   to see — cross-check the summary fields against ground truth
   (`gh api /user/repos`, `gh api repos/...`). A committed JSON plus a green
   deploy only proves the file was committed. Mechanism, file map and the
   token trap: `references/site-model.md` § Data-driven pages.

17. **Diagnose against `origin/main`, not the local checkout.** Another session
   can leave the clone parked on a `pr/*` branch with uncommitted edits, so the
   working tree is not necessarily what is live. Two moves settle it: `curl` the
   live page and diff it against `git show origin/main:<path>` (equality kills
   the "deploy lag" theory in one call), and do the fix in a **detached worktree
   off `origin/main`** — `git worktree add --detach ~/hermes/work/scratch/<name>
   origin/main` — so the other session's tree is never touched. `git log` on that
   worktree also reveals features that exist live and are missing locally (or
   vice versa); never report a live page's behaviour from the local file alone.
   **"Is there a page for X?" is answered by the live sitemap, not the tree**:
   `curl -s https://theblackcat98.github.io/TheBlackCat/sitemap.xml | grep -oE
   '<loc>[^<]+' | sed 's/<loc>//'` lists every published URL, including pages a
   stale checkout has never seen. When the page Nik names is not in that list,
   say so plainly and stop — do not silently build it here. The sibling
   The sibling `design-labs` repo owns the palette shelf and the **Loader Atlas**
   (`loaders/index.html`, one page of procedural loaders), so "add this to that
   page" can mean a different repo entirely: name both destinations and ask
   which, because building in the wrong PUBLIC repo is not a cheap mistake.
   **Palettes are the one public case that spans both**: the JSON archive is
   `design-labs/palettes/` (per-post files + `build.py`), and the public pages are
   **nine collections**: `collections/palette-shelf.md` is the index (intro, a
   link list per set, the reading notes) and each set has its own page
   (`collections/metal-gradient-library.md`, `…/gradient-color-palettes.md`,
   `…/semantic-token-ramps.md`, `…/flexoki-token-cards.md`, `…/oklch-hue-scales.md`,
   `…/hue-families.md`, `…/duotone-gradient-ramps.md`, `…/halftone-palettes.md`,
   which carries both halftone sets). Each holds a plate per palette; there are no
   inline strip grids any more. A new palette post means: per-post JSON →
   `build.py` → plates → one collection page → a row in the index list → its
   library entry, and the counts in all of them.
   **Every set also has a landscape plate.** `design-labs/palettes/plates.py`
   draws the ten halftone cards (one plate per palette, real screen at the
   card's own shape/cell/angle), `setplates.py` draws one 1440x900 plate per
   other set (brushed bands for metal, glow bands, 50-900 blocks, duotone
   slices). Both read the JSON and write webp; the published copies live at
   `static/palette-shelf/{halftone,sets}/<slug>.webp`. Raw HTML in a content
   file cannot use `relURL`, so a plate is referenced as
   `src="../../palette-shelf/halftone/<slug>.webp"` — relative to the page URL,
   which survives the `/TheBlackCat/` prefix. Absolute `/palette-shelf/...` in
   raw HTML 404s on Pages; only markdown image syntax gets the base path added.

## Roundup reorgs (multi-post link batches)

- Before building group/collection pages, check the tree for a concurrent
  session's overlapping work (`ls content/collections/`, grep the link
  targets): another agent may already own one of your groups in `collect:`
  form. Verify theirs and extend it — never build a competing flat page over
  it.
- Deleting a superseded page is a two-sided edit: remove the page AND its
  path from every `related:` block pointing at it (grep first). A dead
  `related:` entry renders a broken link that CI does not catch.
- After structural changes, validate every `collect:` target resolves
  (`content/<path>.md` must exist for each item) before committing.
- Migrating a flat link catalog into per-repo canonicals plus a `collect:`
  page: enumerate the catalog's targets first and rescue the ones with no
  other home as new canonical files, so the deletion loses nothing.
- Nik's standing preference: no author handles in page prose — no @handles,
  real names, or profile links in descriptions or Provenance sections. The
  `source:` URL preserves provenance, so nothing is lost.

## Repo facts at a glance

- **`AGENTS.md` and `README.md` describe a CLASS, so one new member can falsify a sentence.**
  Both said showcase artifacts were standalone Three.js pages until a single-file
  CSS study joined the section. When the item you add contradicts a descriptive
  sentence, rewrite that sentence to the invariant it was standing in for ("being a
  showcase piece says nothing about the technology") in the same pass as the item —
  a contract still describing the last example teaches the next agent the wrong rule.
  Docs edits ride in their own commit after the content/registry one.
- **Two hubs, one registry.** `/tools/` (the workshop) is for things you *use*;
  `/showcase/` is for art and visual artifacts, figures built to be *looked at*.
  The test Nik stated (2026-12-08): **can the visitor put something in and get
  something different out?** Yes → tools; no → showcase. A showcase piece may be
  fully interactive (orbit, scroll, hover) and still not be a tool, and a
  reference sheet with copy buttons is still not a tool — copying is not input.
  Both read `data/tools.yaml` — a showcase item is a normal entry with
  `category: showcase`, which `layouts/partials/lists/tools.html` filters out of
  every chip, count, featured strip and grid. `scripts/check_tools.py` still
  requires the entry, its thumbnails and its `static/<slug>/` page, so never
  "unregister" an artifact to move it. **A section index is a gallery, never an
  article** — Nik will tell you so if you get it wrong: `content/showcase/_index.md`
  holds a short intro and nothing else, `layouts/partials/lists/showcase.html`
  always renders the card grid, and the long-form prose lives one level down at
  `content/showcase/<slug>/index.md` (`tool: <slug>`, `contenttype: article`).
  The same shape applies to any section that will keep growing: cards on the
  index, writing on the item page, so the tenth artifact adds a row instead of a
  thousand pixels. New art → showcase. Anything with a job to do → tools.
  Hosting one is one call: `scripts/package_artifact.py` (shipped with this
  skill) injects the chrome block and repoints the page at the vendored
  three.js, then you shoot the thumbnails and add the registry row — but read
  the showcase section of `references/static-tool-pages.md` first: the packager
  only rewrites the r128 CDN tags, does not add `data-exhibit`, and cannot
  handle an artifact written against ES modules (vendor a pinned
  `static/vendor/three-<rev>/` instead of downgrading). Registry order is grid
  order, so place the new row near the top rather than appending it.
  Caveat: a registry `writeup:` cannot point at a section `_index.md` (the
  checker probes only `content/<w>.md` and `content/<w>/index.md`), so the item
  page is also the only valid write-up target.

- **A hand-written page under `static/` must reuse the site's card affordance,**
  never invent one. `layouts/partials/tool-card.html` is the contract: thumbnail
  link (`tabindex="-1" aria-hidden="true"`), the **title** as an anchor, and the
  `Open` button, all pointing at the same target. A card whose title is plain
  `<h2>` text looks clickable (it sits under a hover-lifting card) and is not —
  Nik reports that as "clicking the title does nothing". Check any new gallery
  page against `tool-card.html` before shipping it.
- Custom layouts only (b7661b6 redesign); `hugo.yaml` has NO theme key;
  `themes/hextra` was removed 2026-09-04. Details: `references/site-model.md`.
- Project site → every URL carries the `/TheBlackCat/` prefix (relURL trap).
- **A page under `static/<slug>/` is not free: `scripts/check_tools.py` fails CI for any
  `static/*/index.html` with no row in `data/tools.yaml`.** So "build our own version of
  this and put it on the site" is a *tool registration*, even when the page is a reference
  sheet rather than an app: the HTML must load `../toolkit/toolkit.css` and `toolkit.js`
  with `data-tool="<slug>"`, carry meta description + canonical + `og:image` + JSON-LD,
  keep a `<a class="back" href="../tools/">` fallback, avoid
  `@media (prefers-color-scheme)` (use `light-dark()` / `--tk-*` tokens) and avoid a second
  theme toggle. A page that brings its **own** fixed palette needs `data-exhibit` on
  `<html>` (the workshop token block re-declares `--paper`, `--ink`, `--muted`, `--line`
  and would half-override it) and its own sticky header made non-sticky under
  the toolkit bar — see `references/static-tool-pages.md` § Hosting an app that keeps its
  own art direction. Then the registry row (id/url/writeup/category/kind/short/desc/tags/added),
  the write-up with `tool: <slug>` in its front matter, and BOTH 640x400 thumbnails
  (`static/toolkit/thumbs/<slug>-{light,dark}.webp`) land in the same commit.
  `scripts/shoot_tools.py` needs a local Hugo build, which a small host may not have —
  shoot 1280x800 with the browser at `bc-theme` light/dark from a copy of `static/` with a
  synthesised `toolkit/registry.json` (the `data/tools.yaml` dict as JSON), then resize to
  640x400 WebP. The registry `writeup:` path may point anywhere in `content/`, so a page can
  live in the domain the user named while still satisfying the registry.
- **Domains are folders, topics are front matter** — but a *built artifact* has a hub, not a
  domain. "Add it to the design section" for a hosted page means `topics: [design]` plus
  `category: showcase` and a write-up at `content/showcase/<slug>/index.md`; a fresh
  `content/library/design/` domain for one item leaves a dead 0-count chip on `/library/` and
  gets removed again when the item moves (hit 2026-12-08). Only create a `library/<domain>/`
  folder when real *library* items — bookmarks, notes, articles about design — need it, and
  never file a design reference under `library/tools/` just because older items are there; that
  domain means "tools this site hosts".
- Taxonomies: `tag`, `topic`, `contenttype` (singular=plural mapping, see
  rendering-incident reference for why).

## Standing: repo mirror of this skill (since 2026-09-05, commit 6614d7f)

This skill is mirrored **verbatim** into the repo at
`content/library/ai/skills/theblackcat-site/` (SKILL.md + every file in
`references/`, and `scripts/` too when the skill ships runnables — byte-for-byte;
md5-checked at commit time), with a
human-readable `index.md` catalog page. Mirror the whole `references/`
directory, not a remembered count — the set grows, and a stale count in a
remembered list is how a reference silently stops shipping. The older
`library/ai/skills/blackcat-bookmark-skill/` entry points to it as the
current, full version. So:

- **Any future edit to this SKILL.md or a reference file must be followed by
  a mirror refresh in the same pass**: copy the changed file(s) into the
  bundle, commit, push, CI-gate, live-check — the standard verify loop.
  This counts as pre-authorized under hard rule 2 (it was Nik's explicit
  request, 2026-09-05) as long as ONLY the mirror changes. It binds edits made
  in ANY session, including a one-line `related_skills` change made while
  tidying up unrelated skills — the mirror does not care why the file changed.
  A tree carrying another session's uncommitted edits is not a reason to skip
  the refresh: stage only the mirror file (hard rule 6).
- **Drift check**: this skill can be edited outside a BlackCat session (skills
  reviews, curator). At the start of any BlackCat task, compare md5s of the
  skill files against the in-repo bundle; if they differ, refresh the mirror
  first — same verify loop (commit, push, CI-gate, live-check). Run this exact
  shape, from inside the skill dir:

  ```bash
  SK=~/.hermes/skills/theblackcat-site
  REPO=~/hermes/repos/Theblackcat98/TheBlackCat/content/library/ai/skills/theblackcat-site
  cd "$SK" && for f in SKILL.md references/*.md scripts/*.py; do
    [ -e "$f" ] || continue
    if [ -f "$REPO/$f" ]; then
      [ "$(md5sum <"$f")" = "$(md5sum <"$REPO/$f")" ] || echo "DRIFT: $f"
    else echo "MISSING: $f"; fi
  done
  ```

  A drift report is true only as of your `pull`: the remote can refresh the
  mirror between your pull and your push, so your refresh then rebases to an
  empty commit (every file already identical to `origin/main`). `git rebase
  --skip` it — the bundle is current — and re-run the md5 loop to confirm rather
  than reconstructing a changelog line for a refresh upstream already shipped.

  Two traps, both hit for real: the glob `references/*.md` expands against the
  **current** directory, so running the loop from the repo reports a bogus
  `MISSING: references/*.md` while silently checking nothing — `cd` into the
  skill dir first. And a `MISSING` line means the reference is newer than the
  bundle (a version gap, not a corrupt file), so copy with
  `cp "$SK"/references/*.md "$REPO/references/"` — the whole directory, then
  re-run the loop and require zero output before committing. Cheapest tripwire
  when you only want a yes/no: the `version:` line in each SKILL.md — a gap
  there means the whole bundle is stale, so mirror before writing any content,
  otherwise the refresh forces a second verify loop after your content commit.

- **Refreshing the mirror is a three-file-class change, not a one-file copy**:
  every new or renamed reference needs a row in the bundle's `index.md` table
  plus a dated version line in its `## Notes` changelog, and the bundle's own
  `updated:` bumped. A reference that ships without an `index.md` row is
  invisible to a reader browsing the catalog — the same silent-loss shape the
  whole-directory copy rule exists to prevent.

- **Commit the mirror separately from content work** (`skill mirror: refresh …`
  vs `bookmark: …`) even when both land in one push. The mirror is
  pre-authorized; a mixed commit makes that claim harder to audit, and rule 6
  already forbids mixing kinds. One push for both is fine — gate CI on the
  final `headSha`, which covers every commit in it.
- **Hugo page bundles do not serve non-index `.md`** (verified 2026-09-05):
  the mirror's SKILL.md/references are browsable on GitHub only. Never
  "fix" the index.md's GitHub-blob links into site-relative links — that
  ships live 404s.
