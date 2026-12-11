---
title: Content templates live in the repo; real records stay in GoApps
status: proposed
decider: Voice lead
layers: [voice, workflow]
sources: [pitch-methodology, goapps-design-guide-deliverable]
affects: [system/content/, system/guidelines/workflow.md]
---

## Context

The templates for story records, pitch blocks and pitch libraries were kept inside the pitch method in the Context app, separate from the guide. The guide is meant to be the one source for how to communicate, and this repository is public.

## Decision

- The blank templates move into `system/content/` as part of the voice layer, linked to each other and to the voice guidance.
- Real stories, pitches and pitch libraries stay private in GoApps and point back to these templates.
- The guide wins on how to communicate; a project's own context wins on facts.
- Skills and AI instructions load these files rather than keeping their own copies (see the workflow layer).

## Consequences

The Context app's pitch method and Communication Style now point here. Still open: whether the five-part pitch and message ladder also move, and how the story record lines up with the GoApps Stories fields and the voice draft's story model (tracked in GoApps).
