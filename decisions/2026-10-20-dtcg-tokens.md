---
title: Tokens use the W3C DTCG format
status: accepted
decided_by: Code lead
decided_on: 2026-10-20
record: https://github.com/GospelAmbition/design-guide/commit/93ce330fea3b0032e01889ed04ea002db970ba9b
layers: [code]
affects: [brands/gospel-ambition/tokens.json, scripts/generate.mjs]
---

## Context

Tokens have to become CSS today, and maybe WordPress `theme.json`, app themes or design-tool variables later.

## Decision

Tokens are stored as W3C Design Tokens Community Group (DTCG) JSON and turned into CSS variables with Style Dictionary. Each token carries a `$description` saying where its value came from and what it is for.

## Consequences

Any tool that reads DTCG can use the tokens. Modes such as dark are separate `tokens.<mode>.json` files that must define every colour.
