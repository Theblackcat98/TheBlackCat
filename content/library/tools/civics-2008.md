---
title: "Civics 2008 · The 100 Questions"
contenttype: "reference"
description: "Study app for the 2008 U.S. naturalization civics test: all 100 official questions, a 10-question test, smart practice and a right/wrong log."
topics:
  - tools
tags:
  - study
  - civics
  - quiz
  - uscis
status: filed
created: 2026-12-20
updated: 2026-12-20
tool: civics-2008
---

## What it is

A self-contained study app for the **2008 version** of the U.S. naturalization civics test — the 100-question version USCIS gives to applicants who filed Form N-400 before October 20, 2025. All 100 questions and every accepted answer are built into the page, transcribed from the USCIS study material (Form M-1778, rev. 08/21), including the 20 asterisked questions for the 65/20 exception.

## How it works

- **Test mode** draws 10 questions at random and stops the moment you reach six correct, like the interview. You answer aloud or type it, reveal the official answers, then grade yourself. A PASS or FAIL stamp closes the run with the list of missed questions.
- **Smart practice** weights the draw toward questions you have missed (6×) and are still learning, with a light sprinkle of mastered ones. Filter by section or to the 20 starred questions only.
- **Mastery grid** shows all 100 as numbered cells — new, learning, review, mastered. Two correct answers in a row promotes a question; a miss knocks it back to Learning.
- **Answer log** records every right and wrong answer with time and mode, keeps a session history, and exports progress as JSON or the log as CSV.

## Your answers

Questions whose answers depend on where you live (senators, representative, governor, state capital) and who is in office (President, Vice President, Supreme Court justices, Chief Justice, Speaker, party) are editable in the Log tab. The current-officeholder answers are pre-filled from USCIS test updates checked 2026-12-20. Progress and answers stay in the browser's localStorage — no account and no server.

## Notes

Served from `static/civics-2008/index.html`; the same single file runs on the LAN wall as a standalone page. Questions and answers are the official USCIS text; the source is cited in the page footer.
