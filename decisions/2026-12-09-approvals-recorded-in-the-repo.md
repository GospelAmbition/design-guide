---
title: Sign-offs are recorded in the repo and enforced by the check
status: accepted
decided_by: Code lead
decided_on: 2026-12-09
record: plan-2026-12-09-marking-items-done
layers: [workflow]
sources: [plan-2026-12-09-marking-items-done]
affects: [scripts/check.mjs, decisions/README.md, system/guidelines/workflow.md, llms.txt]
---

## Context

Statuses were changed by editing frontmatter. The check confirmed a status was a valid word, but nothing recorded who signed it off, so an agent or a person could mark something `approved` or `accepted` without anyone agreeing.

## Decision

- A shared guideline or brand with `status: approved` carries `approved_by`, `approved_on` and `approval`. A decision that is `accepted`, `rejected` or `superseded` carries `decided_by`, `decided_on` and `record`.
- The record is a GoApps link (a closed task, or the lead's comment approving it), a note in `sources/` such as a meeting, or a commit in this repo. A meeting note is enough for a decision made in a meeting.
- Approvers are named by role ("Visual lead"), never by name or initials: the repo is public, and the record shows the person. A guideline can only be approved by its own `lead`, a brand by the Visual lead (with the Voice lead once the voice layer exists), and a decision with a `decider` only by that decider. When several deciders are named, accepting needs all of them, and any one of them can reject.
- Nothing resets automatically. A changed rule stays approved until someone sets its status back by hand. Changes to a layer come through a pull request submitted by that layer's lead.
- Decisions accepted before this rule have records filled in from what is known: the meeting where they were made, or for the October code decisions, the Code lead and the commit that introduced them. They can be challenged now that they are visible in the log.

## Consequences

`npm run check` fails on a signed-off status without a complete record, a date in the future or before the decision, a record that is not a GoApps link, commit or source note, or an approver who is not the file's lead or decider. It warns when sign-off fields are left on something no longer signed off. The decision log and the site show who signed off each item and link the record.
