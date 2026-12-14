# Merging two self-contained pages into one

Two single-file artifacts that cover the same territory (two glossaries, two
calculators, two viewers) become one hosted page when Nik says "unify these".
The result is a page WE own, so the chrome contract of `static-tool-pages.md`
applies; the sources are read, never shipped byte-for-byte.

## Shape

- Write a builder at `~/hermes/work/experiments/<slug>/build.py` (stdlib only)
  with `sources/` beside it; regenerate to `out/index.html` and copy to
  `static/<slug>/index.html`. Deterministic: same inputs, same bytes.
- Merge by taxonomy, not by hand-mapping: if both sources share the same
  domain list, put the second file's entries into the same domain sections as
  labelled items (`Lab 1.1 …`) instead of guessing which term hosts which demo.
  Two visible groups per domain (terms, then labs) read cleanly and lose nothing.
- Base the shell on the source with the better chrome; add missing features from
  the other (search, filter, palette, inspect) to the shell rather than keeping
  two of each.

## Scoping the second stylesheet

Do not paste the second `<style>` in. Scope it with a tiny rule parser (skip
comments/strings, walk braces):

1. prefix every selector with a wrapper class you add to the second file's
   demo containers (`.lex-lab`), not to the card wrapper — element-level rules
   like `button, input {}` then cannot restyle the host card's own text.
2. drop `:root` / `html` / `body` / `*` / `[data-theme]` blocks: the host owns
   tokens. Remap the second file's token names inside the wrapper
   (`--accent: var(--primary)`, `--bg-surface: var(--surface)`, …); skip names
   the host already defines (self-reference is invalid), keep literals for the
   rest.
3. prefix any `@keyframes` name that collides with the host's (`spin`,
   `shimmer` are common) in both the keyframe and its `animation:` uses — the
   second file's JS strings (init functions, demo HTML) carry inline
   `animation:` too.
4. drop `body.inspect-mode` rules; the host's inspector wins.

## Carrying the second file's JS

- Keep its per-entry `init(stage)` functions verbatim; call them once per stage.
- Shim only the globals they touch — scan the init sources for identifiers
  (`openOverlay`, `closeOverlay`, `spawnToast`, `openCommandPalette`, `announce`,
  `calcContrast`, `clean`) and point them at the host page's toast / layer /
  palette functions. The count is usually < 10.
- Record init failures: `window.__labErrors.push(id+': '+err.message)` so
  verification is a JS read, not a screenshot guess.
- If the host has several features and the second file has its own versions,
  port the *markup* it needs (modal, drawer) with the host's classes; do not
  port its whole shell.

## Traps

- **Escape data-driven text fields.** Definitions in these files are plain
  text that *contains* `<select>`, `<header>`, `<button>` as prose. Inserted
  raw, an unclosed `<select>` flips the HTML parser into select mode and
  silently swallows the rest of the card (`Cannot read properties of null` in
  init is the tell). `html.escape(quote=False)` every non-markup field.
- **Page title** — one `<title>` only; a leftover head regex that misses leaves
  the old title in `document.title`.
- **When merging, the browser prefixes titles with its own emoji marker**
  (harness quirk): check `document.title` against the file, not the tab readout.
- **⌘K belongs to the toolkit switcher.** If the page's own palette keeps it,
  add `e.stopImmediatePropagation()` and skip when
  `document.getElementById('tk-switcher').open`; otherwise both dialogs open.
- **Theme**: delete the artifact's toggle button and its localStorage key; let
  the toolkit bar's `bc-theme` flip `[data-theme]` and the existing `[data-theme=dark]`
  block work. Set data-theme from `prefers-color-scheme` only when no attribute
  is present yet. Add `color-scheme: light` / `dark` to the token blocks.
- **Sticky offsets**: add `var(--tk-bar-h, 0px)` to header/toolbar/toc `top`
  and entry `scroll-margin-top`; the toolkit bar sits above them.
- **390px**: `.canvas{overflow-x:auto; max-width:100%}` plus `.entry{min-width:0}`
  fixes artifact demos that blow out the phone width — measure
  `documentElement.scrollWidth === clientWidth` after.
- **Duplicated `</body></html>`** at the end of an export is common; keep one.
- A lab card gets `.entry.wide` (spans the host card grid) and its `data-terms`
  from keywords + aliases + title so the host's search/filter/palette includes
  it with no extra index code. Hide the group heading when its domain has no
  visible lab left.

## Verify before commit

Local server rooted at a copy of `static/` (toolkit, fonts, favicon,
`synthesized registry.json`), then: entry count == terms + labs, `__labErrors`
empty, every `.demo-stage` non-empty and `scrollWidth <= clientWidth`, no page
horizontal overflow at 1280 and 390, both themes asserted by computed `body`
background, one palette (`Ctrl+K`) and one inspector toggle. Then the standard
ladder: CI green for your sha → live 200 → same asserts on the live URL →
`performance.getEntriesByType('resource')` has no cross-host entries.
