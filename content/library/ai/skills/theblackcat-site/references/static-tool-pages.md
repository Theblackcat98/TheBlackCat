# Static tool pages (build & rework)

How to author or rework a standalone page under `static/<slug>/` that WE own
(gallery, viewer, calculator) — where we are free to edit, generate and
vendor. For publishing a file Nik sent byte-identical, use
`references/live-artifact-pages.md` instead; its "never touch the artifact"
contract does not apply here.

Reimplementing someone else's tool also lands here: a tool URL from Nik is a
brief, not a source of code. Read it for behaviour, then write the page.

## Porting a whole tool suite (catalogue before you build)

"Add all these tools to my site" is explicit authorization to host — do not
re-ask host-versus-bookmark. It is also a multi-page project, so write the
phase plan to disk before touching the repo. Catalogue and plan live together:
`knowledge/research/<app>/feature-catalog.md` (per tool: controls with defaults,
outputs, quirks, payload numbers, observed bugs) and `port-plan.md` beside it.
When Nik says "note the features", those files are the deliverable even if no
page ever ships.

A runtime dependency that breaks the no-third-party rule goes to Nik as three
options, not a silent choice: skip the tool, vendor it under
`static/<slug>/vendor/` with a pinned sha256, or a page-scoped exception that
says so in that page's copy.

1. **Read the served modules, don't click N UIs.** Fetch the shell, grep it for
   the registry's dynamic imports (`import("./tools/<name>.js")`), then pull
   each tool module. Minified code keeps UI strings intact, so
   `grep -oE '"([^"\\]{4,120})"'` per module yields the labels, options,
   defaults and help text that would take a browser session each to reach. Use
   the browser for the look and for end-to-end proof on a few tools, not to
   enumerate 20 forms.
2. **Licence gate first.** Read the module header and the site config. An
   all-rights-reserved banner or a host guard that bricks the page off-domain
   means reimplement from behaviour and say so in the plan; MIT npm packages
   elsewhere in the product do not license the site code.
3. **Measure the target per route** (`curl -H 'Accept-Encoding: gzip'` on its
   js and css). A single bundle for many routes is the shape to avoid; per-tool
   modules loaded on demand are the shape to copy.
4. **Engine first, then thin tools.** One shared engine under
   `static/toolkit/<suite>/` (decode/encode helpers, file intake, control
   builders) plus one small module per tool holding only its form and a
   `run()`. The product is the shared result screen — progress per item,
   before/after comparison, stats, download-all, and "continue with" links to
   the obvious follow-on tools — not the individual tools. Nineteen
   self-contained pages is the failure mode.
5. **Phase the build**: engine + the cheap high-traffic tools, then
document/create tools, then canvas editors, then anything needing a model or a
third-party CDN last. Each shipped tool is still one commit with page,
write-up, `data/tools.yaml` row and both thumbnails.
6. **Fix the original's bugs instead of inheriting them.** Note the defects you
   observe in the catalogue (misformatted metadata fields, mislabelled units,
   single-image tools inside a batch suite) so the reimplementation doesn't
   copy them by accident.

## Route and approval

- Small additive change → direct push (after the standard sync + CI gate).
- **A page rework, a new vendored dependency, or a rewrite of page logic →
  branch + draft PR**, even when told to "push when done" — Nik redirects
  finished direct pushes to draft PRs for anything with review surface. After
  opening the PR, `git checkout main` again: other sessions work in that tree.
- Vendoring a CDN dependency: file it under `static/<slug>/vendor/`, reference
  it relatively (`vendor/mermaid.min.js`), pin the version, and put the
  sha256 in the commit message. Prove the no-third-party claim in the browser:
  `performance.getEntriesByType('resource').filter(r => !r.name.includes(location.host))`
  must be `[]`.

## Adding a tool to the registry

`python3 scripts/check_tools.py` is the gate, and it is stricter than
AGENTS.md's four-step recipe. One commit carries all five pieces — page,
write-up, `data/tools.yaml` row, light and dark thumbnails — or the check
fails and a split commit ships a live page whose hub card 404s.

- The page loads `../toolkit/toolkit.css?v=1` and
  `../toolkit/toolkit.js?v=1` with `data-tool="<slug>"` in `<head>`, and keeps
  `<a class="back tk-fallback" href="../tools/">` as the no-JS fallback
  (toolkit.js hides it once it has drawn its own bar).
- SEO block the check requires: `<meta name="description">`,
  `<link rel="canonical">`, `<meta property="og:image">` pointing at
  `toolkit/thumbs/<slug>-light.webp`, and a `WebApplication` JSON-LD script.
- Banned inside the page: Google Fonts, `class="theme-toggle"` /
  `id="theme-btn"`, and `@media (prefers-color-scheme…)` in its `<style>` —
  the workshop themes through `light-dark()` tokens, so a hand-rolled dark
  media query is a second theme that drifts. The check also counts CSS braces,
  so an unbalanced `{` fails the build.
- Write-up at `content/<domain>/<slug>.md` (or `<slug>/index.md`),
  `contenttype: reference`, and `tool: <slug>` in the front matter — that key is
  how the registry check matches entry to page. The registry's `writeup:` path
  may point at ANY content domain, so the page belongs in the domain the user
  named (`library/design/…` for a design study) instead of defaulting to
  `library/tools/`, which means "tools this site hosts".
- `data/tools.yaml` needs every field the check demands (`id, name, url,
  writeup, category, kind, short, desc, tags, added`), `added` from
  `date +%F`, and every `related:` id must already exist.
- **Quote any `name:` / `short:` / `desc:` value containing `: `.** An
  unquoted scalar with a colon-space inside it is a mapping start, so the whole
  registry stops parsing — `mapping values are not allowed here at line N`,
  pointing at the first offender rather than the row you just added, and
  `check_tools.py` dies on the scanner error before any field is validated. A
  short line like `short: Cut open: 80 bays, three arcades` is the usual
  culprit because prose from a write-up reads naturally as a colon phrase.
- Thumbnails: `scripts/shoot_tools.py` needs BOTH a local Hugo (it builds the
  site) and the Python `playwright` package, so it often cannot run on the small
  host. Fallback with the same contract — serve a **copy** of `static/` with a
  synthesised `toolkit/registry.json` (the `data/tools.yaml` dict dumped as JSON
  at that path) so the toolkit bar actually mounts and lands in the shot; without
  it the bar never draws and the thumbnail silently ships with no chrome. Build
  the serving dir as `<tmp>/toolkit/{toolkit.css,toolkit.js,registry.json}` plus
  a `fonts` symlink to `static/fonts` and `<tmp>/<slug>/index.html`; the
  `registry.json` lives only there — `check_tools.py` fails if one appears in
  the committed `static/toolkit/`. Set the scheme with `addInitScript` before
  navigation (`localStorage.setItem('bc-theme', 'light'|'dark')`); setting it
  after `goto` races the toolkit's init read. Seed the app's own localStorage
  after the first load, reload, wait for `.tk-bar` **and** a page marker, assert
  the computed body background is the page's intended colour, screenshot
  1280×800 at DPR 1, resize to 640×400, save WebP q82 as
  `static/toolkit/thumbs/<slug>-{light,dark}.webp`, then let `check_tools.py`
  confirm both exist and are non-empty.
- **No working category fits? Add one to the registry.** `data/tools.yaml`
  opens with a `categories:` list (`id`, `name`, `blurb`); add the new entry
  there and a matching `# ── <Name> (N) ──` section comment + row block in the
  tools list. `layouts/partials/lists/tools.html` and `check_tools.py` both
  read the list dynamically (chip count, `len $cats` kicker), and a category
  with one tool renders fine. `AGENTS.md` names a fixed category set, so call
  the new category out in the reply — it is a visible chip on `/tools/` and
  Nik may prefer another home.

## Hosting an app that keeps its own art direction

An app built outside the workshop (its own paper palette, serif display face,
CSS variables) is hosted as a normal tool, but the page is its **own** design,
not the workshop's `--tk-*` system. Three things break if you treat it like a
standard tool page:

- **Add `data-exhibit` to `<html>`.** `toolkit.css` loads after the page's own
  `<style>` and its `:root:not([data-exhibit])` block re-declares `--paper`,
  `--bg`, `--surface`, `--ink`, `--muted`, `--line`, `--line2`, `--shadow`,
  `--mono` as `light-dark()` tokens. A page that already defines any of those
  names gets half-overridden: in the dark scheme `--paper`/`--ink` flip while
  the page's own `--card`/`--accent` stay light, so cards render light text on
  cream. With `data-exhibit` the whole block (and the `h1` font rule) is
  skipped while `.tk-bar` still mounts and themes — the bar reads `--tk-*`
  tokens only. This applies to tool pages too, not just showcase artifacts.
- **The page's own sticky header must stop sticking.** `.tk-bar` is
  `position:sticky; top:0; z-index:90`; a page mast at `sticky top:0` with a
  lower z-index scrolls under it and disappears. In the hosted build set
  `.mast{position:relative;top:auto;z-index:1}` so the toolkit bar is the only
  sticky bar. Verify by scrolling: bar `top` stays 0, the page mast goes
  negative.
- **Generate the hosted variant from the same source as the standalone/LAN
  file.** Keep one `template.html` + `build.py` for the standalone artifact and
  a small `build_site.py` that inlines the same data and adds the chrome block
  (meta description, canonical, OG, `WebApplication` JSON-LD, toolkit css/js
  with `data-tool`, the `tk-fallback` link, `data-exhibit`, the non-sticky mast
  override). Do not hand-fork the HTML: a later fix to the app then has to be
  applied twice. The standalone artifact stays untouched; the hosted file is
  copied into the `origin/main` worktree as `static/<slug>/index.html`.

Verification for the hosted variant of a self-styled app: on both localhost and
the live URL assert `.tk-bar` exists, the page's computed body background is
its own palette colour (not the workshop's), the app's primary flow still logs
state, the viewport has no horizontal overflow at 390 px, and the resource list
has no third-party hosts. The toolkit breadcrumb reads `The BlackCat / Tools /
<Category>` — it does not print the tool title, so an empty `.tk-crumbs__current`
is normal, not a missing registry row.

## Moving a page between hubs (tools ⇄ showcase)

Reclassification is five coordinated edits. Miss one and the page is stranded
between hubs, or the old URL keeps serving a write-up nobody links to.

1. `data/tools.yaml`: change `category` (`showcase` vs a working category) and
   `kind` (`exhibit` for showcase; `app`/`utility` otherwise), and repoint
   `writeup:`. Then fix the hand-typed counts in the section comments
   (`# ── Showcase (16) ──`) — they are prose, and a second agent adding a row
   will have made them stale before you got there; recount with
   `python3 -c "import yaml,collections; d=yaml.safe_load(open('data/tools.yaml'));
   print(collections.Counter(t['category'] for t in d['tools']))"` rather than
   trusting the number you edited last time.
2. `git mv` the write-up to the hub's convention and reshape the body, because
   the front matter type and the headings differ: a tool is
   `content/library/tools/<slug>.md` with `contenttype: reference` and
   `## Read it` / `## What is inside`; a showcase piece is
   `content/showcase/<slug>/index.md` with `contenttype: article` and
   `## What it is` / `## What is in it` / `## Notes`.
3. Grep the page for the write-up path: hand-written pages link it twice (a
   button near the hero and a footer line), and both follow the move.
4. Delete a `content/library/<domain>/` you created for that one item if it is
   now empty — an empty domain renders a 0-count shelf chip on `/library/`. The
   item keeps appearing under `/topics/<topic>/` through its `topics:` front
   matter, which is the part that actually carried the user's intent.
5. Verify per hub, not just per URL: `/tools/` must not mention the slug,
   `/showcase/` must list it with both thumbnails and a working Write-up button,
   the old content URL must 404, and the new one must 200 with the new
   breadcrumb ("The BlackCat / Showcase") drawn by the toolkit from the registry.

## Reimplementing a spec sheet (non-interactive pages)

A card set, material sheet or token deck is hosted as a page too — it is still a
registry entry — but its build rules differ from a tool's.

- **A sheet with no inputs belongs in `/showcase/`, not the workshop.** Copy
  buttons are not a control surface and copying is not input; registering a
  reference sheet as a tool splits the decision from the artifact and Nik will
  move it back. Registry: `category: showcase`, `kind: exhibit`, write-up at
  `content/showcase/<slug>/index.md` with `contenttype: article`.
- **One backdrop, one variable.** Give every card the identical stage (same grid,
  same sample bands, same pane size) so the only thing that changes is the
  material. A per-card background turns a comparison into N unrelated pictures.
- **Draw the demo with the declarations you print.** Emit the inline style from
  the same list the code block renders, or the printed CSS drifts from the pixel
  within a few edits and nobody notices.
- **Keep the sample bands inside the pane's vertical span, with a gap between
  them.** Bands pinned to the container's edges get covered by the pane's lower
  edge, and the surface reads as a flat tint instead of glass.
- **`backdrop-filter` demos need the copy fallback to be visible.** A clipboard
  write fails on a non-secure origin (LAN http) and in restricted webviews; on
  failure select the code block's text and say "Selected — copy" rather than
  reporting a failed copy.
- **Verify by computed style, then by pixels.** Per card assert
  `getComputedStyle(panel).backdropFilter` is the value you intended (all ten
  identical = the loop bound a single element), that every `pre` has
  `scrollWidth <= clientWidth` (wrap the code — no horizontal scroll on a
  phone), that `documentElement.scrollWidth === clientWidth`, and repeat in both
  `bc-theme` schemes before looking at a 390px screenshot.

## Generator pattern for large pages

- A page past ~1k lines gets a generator: `scripts/<slug>/build.py` plus a
  data JSON beside it, stdlib only, paths derived from the script's own
  directory (`os.path.dirname(os.path.abspath(__file__))`) — never absolute
  scratch paths. The generated page is committed; CI and Pages never run the
  generator.
- **`scripts/` needs approval, the scratch dir does not survive.** When the
  builder cannot live in `scripts/`, park it at
  `~/hermes/work/experiments/<slug>_build.py` and name that path in the
  write-up's Notes. `~/.hermes/cache/scratch/` is pruned within a day, so a
  builder left there dies before the second edit and the page becomes
  unreproducible hand-written HTML.
- **Prove a rebuild is faithful instead of eyeballing it:**
  `diff <(git show origin/main:static/<slug>/index.html) <(cd ~/hermes/work/experiments && python3 <slug>_build.py >/dev/null && cat index.html)`
  — only the lines you meant to change may differ. That diff is also the
  cheapest evidence for Nik that the committed page really is the generator's
  output and not a hand patch.
- **Integrity contract**: with unchanged data, regenerating must reproduce the
  committed page sha256-identically. Check it after every generator edit — a
  diff you did not intend means the template changed semantics, not just
  formatting.

## Local verification loop

1. Serve the directory: `python3 -m http.server <port>` from
   `static/<slug>/` (background terminal), test, kill when done.
2. **Serve from the branch under test.** The server reads the working tree on
   every request — after `git checkout main` (e.g. to open the PR) it silently
   serves the OLD page, and hours of debugging follow a feature that
   "vanished". `git branch --show-current` before blaming the browser.
3. Browser-harness rules that keep the loop honest:
   - Run the whole multi-probe chain in ONE browser_exec block. A call that
     ends loses its tab: the next call's `js()` can land on a fresh blank
     document, where a selector that worked minutes ago is `null` and the
     traceback blames your page. Open every block with `new_tab(url)` +
     `wait_for_load()` and assert a marker count before any click —
     `Cannot read properties of null` on a selector you know exists means
     wrong document, not broken markup.
   - A NEW session name is a fresh isolated browser: `new_tab(url)` the target
     inside that session and assert `location.href` plus a marker id that only
     the new page has BEFORE trusting any result — evaluating against a stale
     tab fails silently and looks like page bugs.
   - `js()` awaits whatever the expression returns, under a ~5s IPC cap.
     Expressions must return strings; kick off long async work (render-all
     queues) without returning the promise, then poll with follow-up
     evaluates.
   - Programmatic scrolling (`window.scrollTo`, `scrollingElement`, hash
     jumps, CDP mouseWheel) can be unavailable in a starved headless tab. Do
     not conclude a page is broken from scroll-driven behavior alone — drive
     the code path with a direct call instead.

## Testing exports without touching the filesystem

Download, copy and share-link features need a real assertion; "the button did
not throw" proves nothing. In the same browser block, stub the sinks, click,
then read the payload back:

```js
HTMLAnchorElement.prototype.click = function(){ window.__lastDl = this.download; };
const orig = URL.createObjectURL.bind(URL);
URL.createObjectURL = (b) => { window.__blobs.push(b); return orig(b); };
// then: await window.__blobs.at(-1).text()   — js() awaits a returned promise
```

- Validate generated SVG/XML with a real parser outside the browser
  (`xml.etree.ElementTree.parse`) and assert on the attributes that carry
  meaning — fills, `viewBox`, text. A string that looks right can parse and
  still draw nothing.
- **Round-trip the share link**: read the URL the page builds, `goto_url` it,
  and assert the restored state, not merely that it loaded.
- `navigator.clipboard` needs a permission grant in headless contexts; assert
  the state the page changed rather than the clipboard contents.

## Page-engine pitfalls (mermaid)

- `mermaid.render` is not concurrency-safe: N parallel calls stall all but the
  first, silently — no errors, no rejections. Serialize every render through
  one promise queue (`queue = queue.then(() => render(card))`).
- Lazy rendering on IntersectionObserver alone is unreliable (occluded or
  background tabs never deliver callbacks). Pair it with a bounded
  `setInterval` sweep (~700ms) that renders cards within viewport + ~900px and
  `clearInterval`s once nothing is left unrendered.
- Progressive enhancement still applies: ship the catalog/list HTML in the
  document, use native `<details>` for source panels, let JS only enhance
  (matches the repo's "complete HTML without JavaScript" rule).

## Generator & visual pitfalls

- **Nothing cut out of a silhouette can resolve to the background.** Eyes or
  holes painted in the page's surface colour look right in place and export as
  floating blobs; paint a background rect of the same resolved colour into the
  export. Resolve `light-dark()` tokens by reading a probe element's computed
  `color` — `getPropertyValue('--token')` returns the unresolved
  `light-dark(…)` string and gives you a wrong hex.
- **A selection ring in the accent colour vanishes on the accent swatch.** Use
  a contrast colour (`--ink`) plus a gap in the surface colour, or the default
  selection is invisible exactly where the user is looking.
- **Judge icon silhouettes at full size, not in the 44px picker grid.** A shape
  that survives the picker can still read as the wrong object when large
  (a tail sitting high, a fin too round); render the chosen shape big and look
  at the pixels before shipping.

## Packaging a self-contained artifact (Showcase)

Art goes to `/showcase/`, not the workshop: a registry entry with
`category: showcase` (the tools view filters that category out of every chip,
count and grid), the artifact at `static/<slug>/index.html`, and its write-up at
`content/showcase/<slug>/index.md` (`contenttype: article`) carrying
`tool: <slug>`.

**Not every showcase piece is a canvas scene.** A single-file HTML/CSS study
uses this whole contract too, but skips every vendoring, `data-exhibit` and
shader bullet below — those exist for third-party Three.js artifacts. Read the
section for the chrome/thumbnail/registry half and ignore the rest.

- **Vendor the library, never a CDN.** `static/vendor/three/` holds one copy of
  three.js r128 + OrbitControls for every artifact page; the originals are
  CDN-built and arrive with `cdnjs`/`jsdelivr` script tags that must be
  repointed at `../vendor/three/…`. Check with a grep for `https?://` in `src`/
  `href` afterwards — the only survivors should be the canonical URL and
  `schema.org`.
- **`check_tools.py` still applies** to a showcase page (it globs
  `static/*/index.html`), so it needs the whole chrome contract: toolkit css/js
  with `data-tool="<slug>"`, meta description, canonical, `og:image`, a
  `data-tk-ld` JSON-LD block, and the `tk-fallback` link containing
  `../tools/`. Inject before `</head>` and right after `<body>`. The toolkit
  bar overlays a full-bleed canvas fine — that is how the existing exhibits
  behave — and it draws its own breadcrumb and a Write-up button from the
  registry.
- **A packaged artifact needs `data-exhibit` on `<html>`.** `toolkit.css` loads
  *after* the page's own `<style>` and its `:root:not([data-exhibit])` block
  re-declares `--bg`, `--surface`, `--muted`, so a page that defines the same
  generic token names inherits the shell's dark palette and renders
  paper-on-paper (body `#060608` became `rgb(246,242,233)` with 236-level text).
  Add `data-exhibit` to `<html>` — that `:not()` exists for exactly this. The
  bug is invisible in the source and looks like a styling regression.
- **Thumbnails**: use the contract in § Adding a tool to the registry (1280×800,
  DPR 1, one shot per scheme → 640×400 WebP q82,
  `static/toolkit/thumbs/<slug>-{light,dark}.webp`). `scripts/shoot_tools.py`
  does it in one shot but imports the Python `playwright` package; when that
  import fails, drive the same capture through the browser harness and convert
  with PIL rather than installing a browser — that route needs nobody's
  permission and lands the identical files.
- **The packager ships with this skill**: `scripts/package_artifact.py` takes
  `--slug/--src/--name/--desc` and rewrites `static/<slug>/index.html` with the
  chrome block and the vendored-library paths, refusing to run twice on an
  already-packaged file. Re-run it whenever Nik sends a refined artifact, then
  re-shoot that artifact's thumbnails.
- **The packager only knows the r128 UMD CDN.** Its rewrite map covers the two
  `cdnjs`/`jsdelivr` script tags and nothing else, and it does **not** add
  `data-exhibit`. An artifact written against ES modules (an `<script
  type="importmap">` mapping `three` and `three/addons/`) passes through
  untouched and will still call the CDN. Two moves, in this order: rewrite the
  import map to a local copy yourself, then package, then add `data-exhibit`.
- **Pin a second three.js when the artifact needs a newer revision.** The
  shared copy is r128 UMD; an artifact using the ES-module API
  (`THREE.SRGBColorSpace`, `texture.colorSpace`, `renderer.outputColorSpace`)
  cannot be repointed at it — r128 has `sRGBEncoding` instead, so the page
  either fails to load or renders with wrong colour management. Do not
  downgrade the artifact to fit the vendor copy: fetch the matching revision
  into its own directory (`static/vendor/three-<rev>/three.module.js` +
  `addons/controls/OrbitControls.js`, OrbitControls keeps `from 'three'` so the
  import map must stay), pin both sha256s in the commit message, and leave the
  r128 copy alone for the exhibits already using it. Fetch once at packaging
  time — the committed page must never reference a CDN.
- **Registry order is grid order.** `layouts/partials/lists/showcase.html`
  ranges the registry in file order with no sort, so appending the new row puts
  the newest artifact last of fifteen. Place it near the top (directly behind a
  `featured:` entry, which is what leads the list) and keep the rest untouched.
- **A long canvas reveal is slow under software rendering — poll, do not
  `waitFor`.** An animation loop that clamps `delta` (`Math.min(clock.getDelta(),
  0.05)`) advances at ~1/5 real time when the GPU is SwiftShader, so a 10.8 s
  timeline takes ~85 s. A short `waitForFunction`/`waitForSelector` times out
  mid-reveal and you screenshot the point-cloud stage believing it is the final
  frame. Loop for the completed marker (`info-drawer.visible`, a 100% counter)
  with a few minutes of budget, then shoot. Same shots must strip
  `.tk-bar`/`.tk-fallback` first, or the chrome lands in the card.
- **A black canvas from a packaged artifact is usually a shader compile error,
  not a missing asset.** Read the console before debugging composition: a
  GLSL program that fails to compile drops the whole material, so the page
  renders pure black with one `THREE.WebGLProgram: Shader Error` line. `active`
  is a reserved qualifier in GLSL — so are `input`, `output`, `sample`, `half`,
  `common`, `partition`, `filter`, `superp`. Rename the variable, leave the
  artifact otherwise alone, and note the fix in the write-up.

### Card images (the 640x400 thumb)

The hub card shows `.tool-card__thumb { aspect-ratio: 16/10 }` with
`.tool-card__img { object-fit: cover; object-position: top center }`, so the
file you commit must already be 16:10. A 2:1 source (the repo's animated
banners are 800x400) gets silently sliced by `cover` — 160 px of width at 640,
which cuts a plate whose drawing spans 760 of its 800 px. Build at exactly
640x400: scale the source uniformly to 640x320 and fill the two 40 px bands by
mirroring the frame's own edge rows. Mirroring keeps the boundary row
identical (measured seam delta < 0.1 luminance; flat fill or a stretched row
leaves a visible line under the grain).

- **Choose the frame by measurement, not by eye.** Sample ink coverage per
  frame (`(lum < 170).mean()` across all frames). A flat curve means the loop
  is a slow drift and frame 0 is the authored view; a curve that climbs to a
  plateau means it is a build-up and you want the plateau. Do not hunt for a
  frame the numbers say is equivalent.
- **No banner yet → capture the plate, not the page.** Page screenshots carry
  the toolkit bar into the card. Load the artifact, remove
  `.tk-bar`, `.toolkit-bar`, `.back`, `.tk-fallback`, dispatch a `resize` so the
  canvas reflows to the viewport, then screenshot at exactly 640x400.
- **A capture you have not checked for a 404 is not a capture.** A preview
  build made before a rebase 404s pages another session added, and the error
  page screenshots as a white rectangle — two "renders" came out byte-similar
  because both were the 404 body. Assert a canvas or selector count before
  every shot, and treat near-identical captures as a reason to check the URL.
- **A vision read that reports text inside the image may be describing the
  card's own markup back at you.** It invented a baked-in "EXHIBIT 01/06"
  caption; a per-row ink profile showed pure paper above and below the drawing
  on every banner. Verify a claimed in-image caption with a row profile before
  "fixing" something that is not in the file.

## Verification ladder

Same ladder as live-artifact-pages: CI run whose headSha matches your commit →
live URL 200 → browser assert on the LIVE url (computed styles, svg/canvas
counts, resource list for the no-third-party claim), not only on localhost.
Then open the committed 640×400 thumbnails — they are what the hub card shows,
and their byte count says nothing about whether the avatar is legible.
