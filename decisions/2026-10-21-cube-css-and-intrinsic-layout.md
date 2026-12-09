---
title: CSS follows CUBE CSS with intrinsic layouts
status: accepted
decided_by: Code lead
decided_on: 2026-10-21
record: https://github.com/GospelAmbition/design-guide/commit/4665c09f1fcdb62288f45b5da51f2d7ae302ab99
layers: [code]
affects: [system/composition/, llms.txt, build-a-page.md]
---

## Context

AI-built pages tend to pile up one-off classes and viewport media queries, and every page ends up slightly different.

## Decision

The CSS profile is CUBE CSS: composition primitives from Every Layout (flow, cluster, switcher, sidebar, grid, …), then utilities, then blocks, then exceptions, in cascade layers. Layouts are intrinsic or use `@container` at the brand's thresholds, never viewport media queries. Variants are data attributes (`data-variant="primary"`) and states use ARIA, not modifier classes.

## Consequences

This is the guide's HTML/CSS implementation profile, not a rule for every platform (see [the code layer](../system/guidelines/code.md)). `scripts/check-page.mjs` enforces it on built pages.
