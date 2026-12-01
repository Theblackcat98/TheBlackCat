---
title: "Robots.txt & Sitemap Builder"
contenttype: reference
description: "Build robots.txt rule by rule with AI-crawler toggles and a multi-path tester, and generate sitemap.xml from a list of URLs."
topics:
  - tools
tags:
  - web
  - html
  - javascript
  - seo
status: filed
created: 2026-10-30
updated: 2026-12-01
tool: robots-sitemap
---

Write crawl rules and a sitemap in one place, and test the rules before shipping them.

## Open it

[Open the Robots.txt & Sitemap Builder](/robots-sitemap/)

## Features

- **Rule groups**: user-agents as chips and one Allow or Disallow row per rule (Enter adds the next), plus crawl-delay and sitemap lines, starting from allow-all, static site, web app or block-all.
- **AI crawlers**: tick individual training, search and user-fetch crawlers from OpenAI, Anthropic, Google, Apple, Perplexity and others to give them a `Disallow: /` group.
- **Lint and import**: live warnings beside the file, and paste an existing robots.txt to edit it.
- **Tester**: check a whole list of paths against any crawler using RFC 9309 matching (longest match wins, Allow wins ties, `*` and `$` supported), with the deciding rule shown for each.
- **Sitemap**: build `sitemap.xml` from paths or URLs with optional per-page lastmod, sort and dedupe, pull URLs out of pasted HTML or Markdown, and add its location to robots.txt.

## Notes

- The page is a static HTML file served straight from the site: `static/robots-sitemap/index.html`. Vanilla JavaScript, no libraries and no third-party requests.
- Robots.txt is advisory. It asks well-behaved crawlers to stay out and is not access control.
