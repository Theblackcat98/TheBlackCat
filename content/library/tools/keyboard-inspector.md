---
title: "Keyboard Event Inspector"
contenttype: reference
description: "Press any key to see key, code, keyCode and modifiers, with a keyboard map, key tester and ready-to-paste handlers."
topics:
  - tools
tags:
  - web
  - html
  - javascript
  - utilities
status: filed
created: 2026-10-30
updated: 2026-12-01
tool: keyboard-inspector
---

See exactly what the browser reports for a key press.

## Open it

[Open the Keyboard Event Inspector](/keyboard-inspector/)

## Features

- **Live readout**: `key`, `code`, `location`, `keyCode`, repeat and IME state for the last event, each with a copy button, plus modifier and lock state.
- **Keyboard map**: a US layout that lights each key while it is held. Tester mode keeps pressed keys marked and counts them, so you can check every key on a keyboard works. Numpad, media and other keys are listed beside it.
- **Shortcut output**: the pressed combination as a JavaScript or React handler, or as a binding for VS Code, Electron, hotkeys-js and `aria-keyshortcuts`.
- **Capture options**: log keyup and auto-repeat events or not, and block the browser's default action (Tab always moves on).
- **Log**: timed history of recent events, downloadable as JSON.

## Notes

- The page is a static HTML file served straight from the site: `static/keyboard-inspector/index.html`. Vanilla JavaScript, no libraries and no third-party requests.
- Some keys and shortcuts are reserved by the operating system or browser and never reach the page.
