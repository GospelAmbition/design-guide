---
title: Pages are built outside this repo, from the generated brand.css
status: accepted
decided_by: Code lead
decided_on: 2026-11-19
record: https://github.com/GospelAmbition/design-guide/commit/c4f7789a180e2587f72a4b3d29b9c7b8d259fcfc
layers: [workflow, code]
affects: [build-a-page.md, scripts/new-page.mjs, scripts/check-page.mjs]
---

## Context

Agents asked to "make a page for a brand" kept changing the design system to suit the page.

## Decision

The design system is a reference. A page is built in its own folder from a copy of `brands/<id>/brand.css`, plus one `site.css` that uses only the brand's variables, following `build-a-page.md`, and is checked with `scripts/check-page.mjs`. What the brand doesn't cover is listed in the page's `GAPS.md`.

## Consequences

`new-page.mjs` refuses a folder inside the repo. Gaps that pages keep hitting are the signal for what the guide should add next.
