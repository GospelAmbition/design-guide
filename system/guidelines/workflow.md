---
title: Workflow
layer: workflow
status: draft
lead: Workflow lead
summary: "How people and AI use the guide, and how the guide itself changes."
brief: false
---

## Using the guide

| Who | Where they start |
| --- | --- |
| An agent with the repo (Claude Code, Codex, Cursor) | `llms.txt`, then `brands/<id>/brief.md` |
| A chat assistant without the repo (Claude, ChatGPT) | The brand's **Brief for AI** page on the site: copy it into a Project, a custom GPT or the start of the chat |
| Building a page | `build-a-page.md`, checked with `scripts/check-page.mjs` |
| Reviewing a build | The brand's brief, and its **Do** and **Don't** lists; `scripts/check-page.mjs` if it was built from `brand.css` |

## Skills and AI instructions

The guide is the source. A skill, a Claude Project, a custom GPT or an instruction section in the Context app loads the guide's files (or a brand's **Brief for AI**) and adds only the steps that tool needs. It never keeps its own copy of a rule or a template, because copies drift. If a tool needs a rule the guide doesn't have, add it to the guide first, then point to it ([decision](../../decisions/2026-12-11-content-models-in-the-repo.md)).

## Trust levels

Every piece of guidance has a `status`:

- **draft**: unchecked, or inferred by AI. Treat it as a proposal and flag anything you rely on.
- **verified**: checked against the real design or source, but not yet approved.
- **approved**: the layer's lead has signed it off. Follow it exactly.

An approved file records the sign-off in its frontmatter: `approved_by` (the role, such as `Visual lead`), `approved_on` (the date) and `approval` (a link to the GoApps task, or a note in `sources/`). `npm run check` fails without them. Nothing resets on its own: an approved file stays approved until someone sets its status back by hand ([decision](../../decisions/2026-12-09-approvals-recorded-in-the-repo.md)).

## Changing the guide

The guide works like a wiki that AI helps maintain and people approve. It has three kinds of content: sources (`sources/`), guidance (`system/guidelines/` and `brands/`) and decisions (`decisions/`), described in [this decision](../../decisions/2026-12-09-guide-as-maintained-wiki.md).

1. **Ingest a source.** When a document, meeting or design arrives, add a note in `sources/`. Update the guidance it affects, leaving it at `status: draft`, and add a decision for anything it settles, marked `proposed`.
2. **Approve.** Changes to a layer come through a pull request submitted by that layer's lead. The lead approves in GoApps, by closing the layer's task or commenting that they approve ([proposed](../../decisions/2026-12-09-leads-approve-in-goapps.md)). Then the status is set in the repo, with the sign-off fields linking that record. An accepted decision gets `decided_by`, `decided_on` and `record` the same way. The steps, for people, are on the site's "Signing off a decision" page; agents follow [the sign-off skill](../../.claude/skills/sign-off/SKILL.md).
3. **Answer from the guide.** When someone asks a question, answer from the guide and cite the files. If the answer is new and useful, file it back as guidance or a proposed decision.
4. **Lint.** `npm run check` runs on every commit and in CI. It checks statuses, links, sources and decisions as well as tokens and components. Periodically, ask an agent to look for contradictions, stale claims and questions with no answer yet.

Log decisions, not details ([decision](../../decisions/2026-12-02-keep-a-decision-log.md)).
