---
title: "Gospel Ambition: no red text on charcoal"
status: proposed
decider: Visual lead
layers: [visual]
sources: [gospel-ambition-xd]
affects: [brands/gospel-ambition/tokens.json, brands/gospel-ambition/guidelines.md]
---

## Context

The design puts the red "go." of "Let's go." on the charcoal section. Red on charcoal is 2.2:1, which fails WCAG AA even for large text.

## Decision

On the dark surface the accent colour and eyebrows are white. The guide breaks with the design here, and the design team needs to confirm it.

## Consequences

`surface.dark` defines a white accent, and the guidelines list it under **Known issues in the design**. If the team prefers another fix (a lighter red, say), change the token and supersede this decision.
