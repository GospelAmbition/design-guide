---
title: Organise the guide as a maintained wiki with sources, statuses and lint
status: proposed
decider: Workflow lead, with the layer leads
layers: [workflow]
sources: [llm-wiki-pattern, goapps-design-guide-deliverable]
affects: [sources/, decisions/, system/guidelines/, llms.txt, scripts/check.mjs]
---

## Context

The guide needs to take in a steady stream of documents and meeting outcomes, stay consistent as it grows, and show agents what is settled and what is a guess. Before this, the repo had no shared principles or voice, no record of sources, no approval state and no decision log.

## Decision

Adapt the LLM wiki pattern to a guide that sets rules:

- **Sources** (`sources/`): one note per raw source, saying where it lives and what the guide took from it. The source itself is never edited.
- **Guidance**: shared layers in `system/guidelines/` and brand folders in `brands/`. AI may draft it; the layer lead approves it. Every page has a `status` of `draft`, `verified` or `approved`, and agents treat drafts as proposals.
- **Decisions** (`decisions/`): the log.
- **Schema**: `llms.txt` describes the structure and the three operations: *ingest* a source, *answer* from the guide (filing good answers back), and *lint* with `npm run check`.
- Links are ordinary relative markdown links, so GitHub, the viewer and Obsidian all follow them.

## Consequences

`npm run check` validates statuses, links, sources and decisions, and the generator writes the backlinks into the indexes. If the team prefers a lighter structure, supersede this decision; the folders can be folded back without touching the brands.
