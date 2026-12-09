---
title: Leads approve in GoApps; the repo records it
status: proposed
decider: Workflow lead, with the layer leads
layers: [workflow, visual, voice]
sources: [plan-2026-12-09-marking-items-done, goapps-design-guide-deliverable]
affects: [system/guidelines/workflow.md]
---

## Context

The deliverable has an "Approve and incorporate" task for each layer, and the leads already work in GoApps. Not every lead uses GitHub. The Code lead supports this proposal.

## Decision

- A lead approves by closing their GoApps task, or by commenting on it that they approve. Then someone, often with an agent, sets the status in the repo and links that task as the record.
- A brand is approved by the Visual lead for its values and components. Once the voice layer exists, the Voice lead also approves the brand's voice section, and the brand is approved when both have.

## Consequences

Leads approve where they already work. GoApps and the repo can drift apart if a task is closed and nobody updates the repo, so an agent should compare the two from time to time. If the team prefers GitHub review, supersede this decision and add a CODEOWNERS file naming a reviewer for each layer.
