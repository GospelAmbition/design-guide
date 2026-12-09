---
title: Spacing is one named scale with no in-between steps
status: accepted
decided_by: Code lead
decided_on: 2026-10-22
record: https://github.com/GospelAmbition/design-guide/commit/0bb2b84a3482202a9b40e19b4636c9a6e52c6a9e
layers: [code]
affects: [llms.txt, scripts/check.mjs]
---

## Context

A brand had an `s-m` step. In-between names break the promise that shared CSS means the same step in every brand.

## Decision

Every brand defines `space.xs`, `s`, `m`, `l` and `xl`, and may add steps at either end (`xxs`, `xxl`, …). A size between two steps shifts the names outwards instead. There is no numbered scale.

## Consequences

`npm run check` fails a brand missing a required step.
