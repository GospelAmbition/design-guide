---
title: Plain files are the source of truth; the site is only a viewer
status: accepted
decided_by: Code lead
decided_on: 2026-10-20
record: https://github.com/GospelAmbition/design-guide/commit/c59902162e43811968a8b87d140bd2994117a543
layers: [code, workflow]
affects: [llms.txt, brands/, system/, src/]
---

## Context

The guide has two kinds of reader: people browsing it, and AI agents that need exact values and rules. A docs site written by hand would drift from the code it describes.

## Decision

Every brand is a folder of plain files (markdown, DTCG JSON, CSS) that both people and agents read and edit. The Starlight site is generated from them and holds nothing of its own. A brief per brand (`brands/<id>/brief.md`) merges everything into one file for AI, and `llms.txt` is the entry point.

## Consequences

Generated files are committed and `npm run check` fails if they are stale. Adding a brand means adding a folder.
