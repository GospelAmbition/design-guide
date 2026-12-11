# Decision log

The decisions that shape the design guide, one file each, so anyone (or any AI) can see what was decided, why, and what it changed. Log decisions, not details: "brands share principles" belongs here, "the button is 2px taller" doesn't.

<!-- BEGIN GENERATED: npm run generate -->
## Waiting for a decision (4)

| Date | Decision | Layers | Who decides |
| --- | --- | --- | --- |
| 2026-12-11 | [Content templates live in the repo; real records stay in GoApps](2026-12-11-content-models-in-the-repo.md) | voice, workflow | Voice lead |
| 2026-12-09 | [Leads approve in GoApps; the repo records it](2026-12-09-leads-approve-in-goapps.md) | workflow, visual, voice | Workflow lead, with the layer leads |
| 2026-12-09 | [Organise the guide as a maintained wiki with sources, statuses and lint](2026-12-09-guide-as-maintained-wiki.md) | workflow | Workflow lead, with the layer leads |
| 2026-10-23 | [Gospel Ambition: no red text on charcoal](2026-10-23-no-red-on-charcoal.md) | visual | Visual lead |

## Accepted (12)

| Date | Decision | Layers | Decided by |
| --- | --- | --- | --- |
| 2026-12-09 | [Sign-offs are recorded in the repo and enforced by the check](2026-12-09-approvals-recorded-in-the-repo.md) | workflow | Code lead, 2026-12-09 |
| 2026-12-02 | [Brands stay separate and share principles and process](2026-12-02-separate-brands-shared-principles.md) | principles, visual, workflow | The team, 2026-12-02 |
| 2026-12-02 | [The repository is the guide's home; large files live elsewhere](2026-12-02-repository-is-the-home.md) | workflow | The team, 2026-12-02 |
| 2026-12-02 | [Keep a running log of decisions, not details](2026-12-02-keep-a-decision-log.md) | workflow | The team, 2026-12-02 |
| 2026-12-02 | [The guide has five layers, each with a lead](2026-12-02-five-layers-with-leads.md) | principles, voice, visual, code, workflow | The team, 2026-12-02 |
| 2026-11-24 | [Get Gospel Ambition right first](2026-11-24-gospel-ambition-first.md) | visual, code | The team, 2026-11-24 |
| 2026-11-19 | [Pages are built outside this repo, from the generated brand.css](2026-11-19-pages-built-outside-the-repo.md) | workflow, code | Code lead, 2026-11-19 |
| 2026-10-22 | [Names say what things are for, not which framework they came from](2026-10-22-names-say-what-things-are-for.md) | code | Code lead, 2026-10-22 |
| 2026-10-22 | [Spacing is one named scale with no in-between steps](2026-10-22-named-spacing-scale.md) | code | Code lead, 2026-10-22 |
| 2026-10-21 | [CSS follows CUBE CSS with intrinsic layouts](2026-10-21-cube-css-and-intrinsic-layout.md) | code | Code lead, 2026-10-21 |
| 2026-10-20 | [Plain files are the source of truth; the site is only a viewer](2026-10-20-plain-files-source-of-truth.md) | code, workflow | Code lead, 2026-10-20 |
| 2026-10-20 | [Tokens use the W3C DTCG format](2026-10-20-dtcg-tokens.md) | code | Code lead, 2026-10-20 |

## Rejected (1)

| Date | Decision | Layers | Decided by |
| --- | --- | --- | --- |
| 2026-12-09 | [Keep unchecked brands, marked as drafts](2026-12-09-keep-unchecked-brands-as-drafts.md) | visual, code | Code lead, 2026-12-09 |

<!-- END GENERATED -->

## Writing one

Name the file `YYYY-MM-DD-short-slug.md`, dated the day it was decided (or proposed). Frontmatter:

- `title`: the decision as a short statement.
- `status`: `proposed` (waiting for the people below), `accepted`, `superseded` (replaced by a later decision, which lists it in `supersedes`) or `rejected`.
- `layers`: the layers it belongs to (`principles`, `voice`, `visual`, `code`, `workflow`).
- `decider`: for a proposed decision, who has to accept or reject it (a layer lead or the team).
- `decided_by`, `decided_on`, `record`: required once a decision is `accepted`, `rejected` or `superseded`. Who decided, by role (never a name or initials: this repo is public), the date, and the record: a GoApps link, a note in `sources/` (such as the meeting), or a commit link in this repo. If the decision has a `decider`, `decided_by` must match it. See [this decision](2026-12-09-approvals-recorded-in-the-repo.md), and [the sign-off skill](../.claude/skills/sign-off/SKILL.md) for the steps.
- `sources`: notes in `sources/` it came from, such as the meeting where it was made.
- `affects`: the files or folders it changed or governs.
- `supersedes`: earlier decisions it replaces, by file name without `.md`. Set those to `status: superseded`.

Then three short sections: **Context** (why it came up), **Decision** (what was decided) and **Consequences** (what changes, and what is still open). The repository is public: summarise and link to GoApps for internal detail, never paste meeting quotes.

Run `npm run check`. It fails on a broken link, a missing source or affected path, or a superseded decision that nothing replaces, and `npm run generate` rebuilds the list below.
