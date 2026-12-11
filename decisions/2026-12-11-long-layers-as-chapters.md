---
title: A layer too long for one page is split into chapters
status: proposed
decider: Code lead and Voice lead
layers: [voice, workflow]
sources: [voice-doc]
affects: [scripts/lib/brands.mjs, scripts/check.mjs, system/guidelines/]
---

## Context

The voice layer's draft is a content style guide of 17 chapters, reviewed in a tabbed Google Doc. Each layer was one file in `system/guidelines/`, and that file is copied into every brand's brief. The whole guide in one file would be very long, would fill every brief, and could not show that some chapters are approved while others are still drafts.

## Decision

A layer keeps its overview in `system/guidelines/<layer>.md`, which still goes into the briefs. Longer guidance goes in chapters, one file each in `system/guidelines/<layer>/NN-slug.md`, keeping the chapter number. A chapter has the same frontmatter as a layer file and the layer's lead, carries its own status and sign-off, and never goes into the briefs. The site lists the chapters under their layer, and `npm run check` validates them like layer files.

## Consequences

The voice guide can move in chapter by chapter once its content is settled in the Google Doc, each with its own status. The voice overview becomes a short summary that links to the chapters. Agents read only the chapters they need.
