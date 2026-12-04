---
title: "Number Base & Bitwise Converter"
contenttype: reference
description: "Edit any base and the rest follow, paint bits, read them as float or bytes, evaluate bitwise expressions, and work out chmod and umask."
topics:
  - tools
tags:
  - web
  - html
  - javascript
  - calculator
  - utilities
status: filed
created: 2026-10-30
updated: 2026-12-01
tool: number-base
---

Move between bases at a fixed bit width and see exactly which bits are set.

## Open it

[Open the Number Base Converter](/number-base/)

## Features

- **Conversion**: type into binary, octal, decimal, signed decimal, hex or any base from 2 to 36 at 8, 16, 32 or 64 bits, and the rest update. Uses `BigInt`, so 64-bit values are exact.
- **Bit grid**: click or drag across bits to set or clear them, with the hex digit under each nibble, NOT, shifts, rotates and byte swapping, and counts such as set bits, highest bit and parity.
- **Reinterpretation**: the same bits as an IEEE 754 float (16, 32 or 64 bit), big- and little-endian bytes, ASCII, a code point and a Unix time.
- **Expressions**: evaluate things like `x >> 8 & 0xFF` with C operator precedence, where `x` is the current value, and use the result as the new value.
- **chmod and umask**: toggle permissions or type octal or `rwxr-xr-x`, see the symbolic form including setuid, setgid and sticky, and turn a umask into file and directory modes.

## Notes

- The page is a static HTML file served straight from the site: `static/number-base/index.html`. Vanilla JavaScript, no libraries and no third-party requests.
- Everything is computed locally; there are no inputs to send anywhere.
