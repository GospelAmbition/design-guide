---
title: Keep a running log of decisions, not details
status: accepted
decided_by: The team
decided_on: 2026-12-02
record: meeting-2026-12-02-design-guide
layers: [workflow]
sources: [meeting-2026-12-02-design-guide]
affects: [decisions/]
---

## Context

The guide will keep being reshaped after its first version. Without a record, the same questions get argued again, and AI has no way to know why a rule exists.

## Decision

Keep a running decision log in the design-guide repo, at the level of decisions rather than small details.

## Consequences

This folder. Its format is described in its README, and `npm run check` validates it.
