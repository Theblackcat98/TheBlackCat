---
title: "HTML Viewer"
contenttype: reference
description: "A browser-only HTML viewer and editor: live sandboxed preview, syntax highlighting, a one-click formatter, element folding, and import/export — nothing is sent to a server."
topics:
  - tools
tags:
  - web
  - html
  - javascript
  - editor
status: filed
created: 2026-11-30
updated: 2026-11-30
tool: html-viewer
---

A small workbench for looking at HTML: paste a fragment, open a saved page, or start from the built-in sample, and see it render next to the code while you edit.

## Open it

[Open the HTML Viewer](/html-viewer/)

## What it does

- **Live preview**: the rendered page updates as you type, in a sandboxed frame (`allow-scripts`, no same-origin access), so scripts in the preview can run without being able to touch this site.
- **Syntax highlighting**: tags, attributes, values, comments and the doctype are coloured in the editor as you type, with line numbers alongside.
- **Format**: a one-click formatter re-indents the document — block elements get their own lines, elements holding only inline content stay on one line, and `script`, `style`, `pre`, `textarea` and `title` contents are left byte-for-byte alone.
- **Folding**: click a line number with a fold marker to collapse that element to a single line, or use Collapse all / Expand all. Folding is a viewing aid — the editor pauses while anything is folded, and expanding restores the exact original text.
- **Full-page views**: Preview (full page) opens the rendered document in its own tab; Highlight (full page) opens the colourised code the same way.
- **Files in and out**: Import from file reads an `.html` file from disk (dragging it onto the editor works too), Export to file downloads the current code under the imported file's name. Sample reloads the demo document; Clear empties the editor.
- **Word wrap** toggles soft wrapping in the editor, and the status line tracks the cursor row and column.

## Notes

- The page is a static HTML file served straight from the site: `static/html-viewer/index.html`. Vanilla JavaScript, no libraries and no third-party requests.
- Everything is local: the code is processed entirely in the browser and the current draft is kept in `localStorage`, never sent anywhere.
- The highlighter and formatter are deliberately small hand-rolled parsers, not a full HTML5 parser — pathological markup (a `>` inside an unquoted attribute, badly crossed tags) can colour or indent oddly. The preview itself uses the browser's real parser, so what renders is always accurate.
