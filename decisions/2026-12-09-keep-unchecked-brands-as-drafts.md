---
title: Keep unchecked brands, marked as drafts
status: rejected
decider: Code lead and Visual lead
decided_by: Code lead
decided_on: 2026-12-09
record: https://apps.gospelambition.org/@go/records/task/725ad4a6-193e-4877-82f7-4378ebd3bbd8
layers: [visual, code]
sources: [prayer-global-site, disciple-tools-site]
affects: [archive/brands/prayer-global/, archive/brands/disciple-tools/]
---

## Context

[Get Gospel Ambition right first](2026-11-24-gospel-ambition-first.md) said to remove the other two brands so that nobody worked from unchecked scrapes. They were never removed, and they still hold real work: tokens, icons and components taken from the live sites.

## Decision

Keep Prayer.Global and Disciple.Tools, but give every brand a `status` in its guidelines frontmatter. Both are `draft` (scraped, not checked against the designs); Gospel Ambition is `verified` (values checked against the design, guidance not yet approved). The status appears in `llms.txt`, at the top of each brief and in the viewer, and agents are told to treat a draft brand as a starting point to confirm.

## Consequences

Designers can tell at a glance what to trust. A brand becomes `verified` once someone checks it against the real design, and `approved` once the Visual lead signs off.

**Rejected** by the Code lead on 9 December 2026. Neither brand stays in the guide, but the work isn't lost: both folders moved to [`archive/brands/`](../archive/README.md), out of the generator, the check, `llms.txt` and the site.
