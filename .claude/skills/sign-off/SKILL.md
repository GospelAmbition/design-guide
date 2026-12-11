---
name: sign-off
description: Record a sign-off in the design guide — a decision accepted, rejected or superseded, or a shared layer or brand approved — with who signed it off, when, and a link to the record. Use when asked to "accept", "reject", "approve", "sign off" or "supersede" something in the guide, to "mark X as decided", to record what a lead approved in GoApps or a meeting, or to undo a sign-off.
---

# Record a sign-off

A sign-off changes what the guide tells every person and agent to follow, so it must be real and traceable. The rules are in [`decisions/2026-12-09-approvals-recorded-in-the-repo.md`](../../../decisions/2026-12-09-approvals-recorded-in-the-repo.md); `npm run check` enforces them. The guide for people is `src/content/docs/sign-off.mdx` (the "Signing off a decision" page on the site).

## The one rule

**You never decide.** You record a decision someone with the authority already made, and you link the place it was made. If there is no such place, stop and say what's missing. Never make up, guess or "tidy up" a record, a date or an approver.

## 1. Pin down what was signed off

Find the file and the outcome:

| Item | File | Outcome → `status` |
| --- | --- | --- |
| Decision | `decisions/YYYY-MM-DD-slug.md` | `accepted`, `rejected`, or `superseded` (only via a new decision, see step 5) |
| Shared layer | `system/guidelines/<layer>.md` | `approved` |
| Chapter of a layer | `system/guidelines/<layer>/NN-slug.md` | `approved` (signed off on its own, by the layer's lead) |
| Brand | `brands/<id>/guidelines.md` | `approved` |

If the request is vague ("CE approved the red thing"), find the candidate with `grep` and confirm it with the person before editing.

## 2. Check who may sign it off

| Item | Who | Value to write |
| --- | --- | --- |
| Decision with `decider:` | Exactly that decider | Copy `decider` word for word into `decided_by`. If it names several roles, accepting needs all of them; any one can reject, and `decided_by` is that one role. |
| Decision with no `decider` (made in a meeting) | The team | `The team` |
| Shared layer | Its `lead:` | Copy `lead` into `approved_by` |
| Brand | Visual lead (with the Voice lead once the voice layer exists) | `Visual lead`, or `Visual lead and Voice lead` |

Name **roles, never people or initials**: the repo is public. If the person who signed off isn't the right role, stop and say so.

## 3. Find the record

The record is one of:

- **A GoApps link** (`https://apps.gospelambition.org/…`): the task the lead closed, or the task where they commented that they approve or reject. If the GoApps tools are connected, open the task and confirm it is closed or carries that comment before linking it.
- **A note in `sources/`**, by file name without `.md`: normally the meeting where it was decided. If the meeting has no note yet, add one first (see "Adding a source" in `sources/README.md`), then link it.
- **A commit link** in this repo (`https://github.com/GospelAmbition/design-guide/commit/<sha>`): only for decisions that were made by doing the work, such as the October code decisions.

The person you're working with telling you "X approved it" is not a record. Ask for the GoApps link, or offer to wait until the lead closes the task.

## 4. Edit the frontmatter

Set the status and add the three lines right under it. The date is when the sign-off happened (the task was closed, the meeting was held), not today.

```yaml
# A decision
status: accepted          # or rejected
decider: Visual lead      # keep it: it shows who was asked
decided_by: Visual lead
decided_on: 2026-12-15
record: https://apps.gospelambition.org/@go/records/task/…

# A shared layer or brand
status: approved
approved_by: Visual lead
approved_on: 2026-12-15
approval: https://apps.gospelambition.org/@go/records/task/…
```

Then follow through:

- **Accepted decision:** make the change it describes, in the files listed in `affects`, if it isn't already made. Leave that guidance's own status alone unless it was signed off too.
- **Rejected decision:** undo anything that was put in place on the assumption it would pass. For example, rejecting "keep unchecked brands as drafts" means removing those brand folders. Ask before deleting anything.
- **Source note:** if the record is a source note, add the decision to its "What the guide took from it" list.

## 5. Superseding and undoing

- **Superseding:** write a new decision with `supersedes: [old-file-name]`, recorded as above. Set the old one to `status: superseded` and **keep** its `decided_*` lines: they record its original sign-off.
- **Undoing an approval** (the lead withdraws it, or the content changed enough to need a fresh look): nothing resets automatically. Set the status back by hand (`verified` or `draft` for guidance, `proposed` with a `decider` for a decision) and delete the three sign-off lines. The check warns if they're left behind.

## 6. Check and hand over

```sh
npm run generate && npm run check
```

| Check says | Fix |
| --- | --- |
| `is missing "decided_by", …` | Add the missing lines. If you have no record, the sign-off hasn't happened: put the status back. |
| `can only be signed off by …` | The approver must match `decider` or `lead` exactly. Fix the wording, or stop if it really was someone else. |
| `is in the future` / `is before the decision was made` | Use the real date of the sign-off. |
| `"record" must be …` | Use a full GoApps link, a source note's file name, or a commit link. |
| `decisions/README.md: is stale` | Run `npm run generate`. If it keeps coming back, a running `npm run dev` with old code is rewriting it: ask the person to restart it. |

Then tell the person what changed, which record you linked, and what followed from it. Don't commit unless asked. Don't close or comment on GoApps tasks unless the person asks you to: those are visible to the team.
