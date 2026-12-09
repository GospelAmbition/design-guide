---
title: Names say what things are for, not which framework they came from
status: accepted
decided_by: Code lead
decided_on: 2026-10-22
record: https://github.com/GospelAmbition/design-guide/commit/9c579736756448d2e30a111220c46b5272a6adac
layers: [code]
affects: [brands/, system/utilities.json]
---

## Context

The first Prayer.Global scrape kept Bootstrap's class names, which tied the guide to one framework and told agents nothing about intent.

## Decision

Classes and tokens are named for their purpose. A colour with a job is named for the job (`surface.dark.text`, `color.text`). Plain shades with no fixed job may use a name or number scale. No class names are borrowed from a framework.

## Consequences

Brands can move between platforms without renaming. Surfaces carry their own text and link colours, so agents pick a surface instead of picking colours.
