# Bookmark Workflow

Trigger: "bookmark this", "add to my bookmarks/library/BlackCat", "save this
link/URL". Not for research digests (→ `~/hermes/knowledge/research/`) or
private notes — BlackCat is public.

## Steps

1. **Sync, then check the branch**: `git -C ~/hermes/repos/Theblackcat98/TheBlackCat
   pull --ff-only`, then `git -C ~/... rev-parse --abbrev-ref HEAD`. On `main`,
   proceed. On anything else (another session parks the clone on a `pr/*`
   branch) your commit still belongs on `main`: commit as usual, push with
   `git push origin HEAD:main`, then put their branch back with
   `git reset --keep <their-old-tip>`. Never `rebase origin/main` with their
   branch checked out — it replays only your commits and drops their unpushed
   tip commit.
2. **Dedupe by URL**:
   `grep -rl '<url>' ~/hermes/repos/Theblackcat98/TheBlackCat/content --include='*.md'`
   Found → update that file's `updated:` + enrich Notes. Done.
   Match is on the exact URL in `source`; a name/slug mention inside another
   item's body is NOT a duplicate — save the new URL as its own bookmark and
   cross-link the existing item from Notes.
3. **Fetch metadata** (real title + description) via web_extract or
   `curl -sL <url>`. For GitHub repos fetch facts with `gh api repos/<owner>/<repo>`
   (description, stars, license, language, `pushed_at`, homepage) and read the
   README for what it does. Before publishing a surprising star count, cross-
   check it against the repo page (the HTML embeds `stargazerCount`) — the repo
   is public. On failure: URL-derived title + note "page fetch failed".
   **License is not what `gh api .license.spdx_id` says.** `NOASSERTION`/`other`
   also comes back for plain files GitHub cannot fingerprint (an MIT `LICENSE`
   carrying a lineage notice, Blender's `COPYING`), so read the file before you
   state a license: `gh api repos/<o>/<r> --jq .default_branch`, then
   `curl -s https://raw.githubusercontent.com/<o>/<r>/<branch>/LICENSE` (also try
   `COPYING`, `LICENSE.md`). A raw URL that hardcodes `/main/` 404s on a
   `master`-default repo — that is the wrong branch, not a missing license; and a
   repo with genuinely no `LICENSE` at all is a stated caveat (read it, do not
   vendor it), not a detail to leave out.
   **Client-routed galleries and SPA demo sites return only the shell to
   `web_extract`** — a root-page extract yields the headline tagline and
   nothing about what is actually inside, which makes a useless bookmark (the
   description just repeats the `<title>`). Enumerate the routes from the
   served HTML, then read each route's own meta:

   ```bash
   curl -sL <url> | tr '>' '>\n' | grep -oiE 'href="[^"]+"' | sort -u   # routes
   for p in <routes>; do
     d=$(curl -sL "<host>/$p" | tr -d '\n' \
         | grep -oE 'name="description"[^>]*content="[^"]*"' | sed -e 's/.*content="//' -e 's/"$//')
     echo "$p :: $d"
   done
   ```

   Per-route tags are wrapped across lines in the HTML, so `tr -d '\n'`
   before grepping — otherwise every description comes back empty. Then write
   the `description:` from the whole route list (what the site *is*, in one
   line) and enumerate the individual demos/tools under `## Notes`; a gallery
   saved without its contents listed is a link Nik has to re-open to
   remember.

   **The served-HTML route list is still a subset.** Client-rendered card
   grids, paid tiers (`/library`, `/pricing`, `/premium`) and ad/sponsor
   surfaces only exist after JS runs, so the shell's `href`s miss them. Render
   the page once and read `document.body.innerText` plus the footer links;
   then `## Notes` must carry three things — what it is, what is inside, and
   how it is monetised or distributed (paid unlock, ads, one npm package per
   component). A bookmark that lists routes but not the model gets re-opened
   the moment Nik asks a follow-up, and the enrichment is a second commit.
4. **Topics/tags**: check existing
   (`git -C <repo> grep -h -A2 '^tags:' -- 'content/*.md'`), reuse
   case-insensitively, lowercase kebab-case.
5. **Create** `content/inbox/<slug>.md` — front matter recipe in
   `references/content-model.md` (`contenttype: bookmark`, `source:` NOT
   `url:`, `description:`, `status: inbox`, real dates via `date +%F`).
   Body: `## Why I saved this` (user's reason or obvious factual one) +
   `## Notes` (short factual summary of the page).
   ⚠️ Reserved keys: `contenttype` not `type`, `source` not `url`.
   Verify every external URL cited in the body:
   `curl -sL -o /dev/null -w '%{http_code}' <url>`; use the final redirect
   target when one redirects — the weekly links job reports dead external
   links, so don't feed it new ones.
6. **Commit the files you touched** — stage explicit paths (`git add <paths>`);
   message `bookmark: <title>` (a batch may ship as one commit listing the
   titles). Never `git add -A`/`commit -a`: the checkout can carry uncommitted
   edits from another session — leave them alone and flag them in the report.
7. **Push**. On rejection: `git pull --rebase`, push again.
8. **Verify**: commit on `origin/main`
   (`git log origin/main -1 --oneline`) + file exists on origin
   (`gh api repos/Theblackcat98/TheBlackCat/contents/<path> --jq .path`).
9. **CI**: poll `gh run list -L 8 --json headSha,status,conclusion,databaseId`
   until the run whose `headSha` matches YOUR pushed commit (compare by
   prefix — `jq` gives the full sha) is `completed` (~3 min). Never gate on
   `-L 1` alone: right after a push the newest visible run can still be the
   previous commit's green one — a false pass (hit 2026-10-07).
   Treat `queued`/`in_progress` as *pending*, never as failure: a poll loop
   that breaks on "conclusion != success" exits on the first empty conclusion
   before CI has even started, and reads as a red build that never existed.
   `failure` → `gh run view <id> --log-failed`,
   diagnose, fix (with approval for anything beyond the new file), re-verify.
   Never report success with a red build.
10. **Live check — prove it rendered, not just that it returned 200**:
    `curl -s -o /dev/null -w '%{http_code}'` on the item's page (inbox items at
    `/TheBlackCat/inbox/<slug>/`), then grep the HTML body for a distinctive
    string from your Notes (`curl -s <url> | grep -c 'frame-capture'`) and for
    the rendered `<title>`. A page can be 200 and still be the previous build,
    a bare shell, or emptied by a front-matter key Hugo ate — the status code
    cannot tell those apart. The renderer emits **unquoted** `href=https://…`
    attributes, so `grep 'href="'` reports zero links on a good page; count
    links from the DOM (`document.querySelectorAll('.prose a.ext').length`) or
    a regex that allows unquoted values, and compare with the source count.
11. **Report**: file path, GitHub blob URL, CI status.

## Pitfalls

- Repo is PUBLIC — page title + description of a public page are fine;
  personal context needs confirmation first.
- **No poster handles in page prose.** Descriptions and provenance name no X
  author — no @handle, no real name, no profile link. The `source:` URL stays
  (rule 5: dedupe and traceability depend on it); commit messages may still
  name the post for traceability.
- Don't run `hugo` locally (Pi constraints; CI builds on push).
- Don't write into `public/`, `docs/`, `blog/`, or legacy sections — new
  bookmarks only go to `content/inbox/` (or `content/library/` when Nik
  asks to file directly).
- Existing legacy content has capitalized tags; write lowercase, match
  case-insensitively when reusing.
- Quote titles containing `:` or `"` in YAML.
- A route list scraped from served HTML is a subset, not an inventory —
  client-rendered grids and paid/sponsor pages are invisible to it, so a
  route-only bookmark under-describes the site.
- **A listicle post is N links behind one URL.** Still one inbox entry, but
  `## Notes` becomes an enumerated list with one verified line per item — what it
  does, stars, language, license, last push — read from each repo rather than
  from the post, plus the caveats the post omits (no `LICENSE` at the root, a
  last push years old, a package superseded by its successor). Batch the facts:
  one `gh api repos/<o>/<r> --jq '"\(.full_name) | ★\(.stargazers_count) |
  \(.language) | \(.license.spdx_id) | \(.pushed_at) | \(.description)"'` loop
  and one `curl -o /dev/null -w '%{http_code}'` loop over every URL, then write
  the notes once. A bare numbered list saved without those lines is a link Nik
  has to re-open to judge. Facet-extracted URLs arrive as `http://` — save the
  `https://` final target, not the posted form. GitHub's top-language flag is a
  guess, not a fact: a spec-and-samples repo can read `Shell`, a guidance repo
  can read null — state the language only when it is sane, otherwise omit it.
  The same enumerated shape covers non-repo roundups (inspiration sites, hosted
  tools): one verified line per item — what it is, counts from its own copy,
  how it is monetised — instead of stars/license/push.
- **A 404 on a GitHub repo URL is usually a rename, not a deletion — recover it,
  don't drop it.** A renamed repo leaves no redirect on the old `owner/repo`
  path and listicle posts keep citing it. Web-search the repo name; when the live
  path surfaces, link that and note the post's stale URL once. Several stale
  links in one post is normal, not cause to distrust the rest — but a link saved
  as-posted 404s straight into the weekly link-check issue.
- **Fxtwitter facet URLs can arrive truncated mid-path** (`…/mater…`) — the
  posted URL is unknowable from the facet, so resolve the full `owner/repo`
  from the post's label and prove it with `gh api repos/<o>/<r>`; near-miss
  spellings 404 with no redirect (underscore vs hyphen), so `curl` the exact
  path and note on the page that the link should be copied from there, not
  from the post.
- "Put those extracted links directly in the site" is one flat catalog, not
  dozens of bookmarks: a `contenttype: reference` page under the broadest
  library domain, `status: filed` when he says "directly", grouped by source
  post with one verified link per line and a short provenance note. Keep the
  annotated inbox entries as the commentary layer.
- **An explicit "in collections" names the destination — don't re-ask, don't
  inbox-stop.** A listicle roundup routed there becomes
  `content/collections/<slug>.md` directly (`contenttype: collection`,
  `status: active`, `source:` the post URL, body an enumerated verified-facts
  list in the 50-sites shape). Same `gh api` + `curl` batch and caveats as the
  listicle rule above.
- **A fuller paste follows the first one — extend the catalog, never rebuild
  it.** Digests get re-sent complete ("I might have missed some links"): re-run
  the `gh api` + `curl` batch over EVERY link on the second pass, because stars
  and `pushed_at` move within days, then diff by URL rather than by title so
  only the genuinely new links get written. Three corrections arrive with the
  second pass and each REPLACES an entry instead of appending a second one — a
  repo path where the first paste gave the repo root, a specific file where it
  gave the tree, and the maintained fork where it named the original. Same
  entry, new href; a duplicate bullet for the same project is the failure.
- **The count in the title must equal the links listed.** A post that repeats
  entries earlier in the page makes entries ≠ distinct URLs (a sixteen-item
  group with two repeats is fourteen new links): title and description carry the
  distinct count, the closing note states the arithmetic once, and every
  extension re-counts — the parser is one line (`grep -o '\(https://github[^)]*\)'`
  piped to `sort -u`), and a stale "34 links" over 42 bullets is what the next
  editor copies.
- **Check whether a whole group already has a home before writing it again.**
  One `grep -rl '<url>' content --include=*.md` per URL in the batch answers it:
  a group that already exists as its own page (or as its own bookmark) is indexed
  here with a cross-link and no re-annotation. Re-describing a twenty-repo list
  across two pages is exactly what that check prevents.
- The remote can move between that check and your push (another agent pushes
  `main` too) — re-verify `git log origin/main` is still your parent right
  before committing a large batch, and re-run the group check after any
  rebase, not just before the first commit.
- **Before a multi-page build, re-sync and check for in-flight work by other agents.** `git fetch origin main` plus a topic/slug grep across `content/` — another agent may be mid-build on the same group, landing parallel collect: pages and canonical items without warning. URL dedupe alone misses it when their pages cover the same repos under different slugs. If their group pages already exist, verify their `collect:` targets resolve and build only what is missing.
- **When repos recur across listicle posts, file per-repo canonical bookmarks once and aim `collect:` pages at them.** A flat annotated page per post duplicates facts across pages and forces a later migration. One canonical `library/<domain>/<repo>.md` per repo (bookmark, `status: filed`, stars/license/push in Notes) plus one `collect:` page per group; an overlap with an existing page becomes a pointer line, not a second copy.
- Lint before committing: `scripts/lint_content.py <files>` needs PyYAML — if
  system `python3` lacks it, run it with a Python that has it (on this host,
  the Hermes venv python: `~/.hermes/hermes-agent/venv/bin/python`). CI
  re-lints on push, but never push a known failure.

## Inbox triage (weekly, cron 95f72348ff15)

Covered in `references/content-model.md` § Triage — classify `content/inbox/`
into the library, dedupe by source URL, `status: filed`, CI-gate, report.
