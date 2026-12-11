# Sources

The raw material the guide is built from: documents, meetings, design files and live sites. There is one note per source. A note says what the source is, where it lives, and what the guide took from it, with links to the decisions and guidance it fed.

The source itself is never edited here. This repository is public, so a note links to internal material (a Google Doc, a meeting, a ChatGPT page) through the [Design guide deliverable in GoApps](https://apps.gospelambition.org/@go/records/deliverable/4c39cc03-033b-4938-85fb-c78084ee87b9) instead of copying it or publishing its address. Summarise what was decided; don't paste quotes.

<!-- BEGIN GENERATED: npm run generate -->
| Source | Kind | Ingested | Cited by |
| --- | --- | --- | --- |
| [Design Guide Primer](design-guide-primer.md) | reference | yes | [The guide has five layers, each with a lead](../decisions/2026-12-02-five-layers-with-leads.md) |
| [disciple.tools (live site and theme repository)](disciple-tools-site.md) | site | partly | [Keep unchecked brands, marked as drafts](../decisions/2026-12-09-keep-unchecked-brands-as-drafts.md) |
| [Design guide deliverable (GoApps)](goapps-design-guide-deliverable.md) | tracker | yes | [The guide has five layers, each with a lead](../decisions/2026-12-02-five-layers-with-leads.md), [Organise the guide as a maintained wiki with sources, statuses and lint](../decisions/2026-12-09-guide-as-maintained-wiki.md), [Leads approve in GoApps; the repo records it](../decisions/2026-12-09-leads-approve-in-goapps.md), [Content templates live in the repo; real records stay in GoApps](../decisions/2026-12-11-content-models-in-the-repo.md) |
| [Gospel Ambition home page design (Adobe XD)](gospel-ambition-xd.md) | design-file | yes | [Gospel Ambition: no red text on charcoal](../decisions/2026-10-23-no-red-on-charcoal.md), [Get Gospel Ambition right first](../decisions/2026-11-24-gospel-ambition-first.md) |
| [The LLM wiki pattern](llm-wiki-pattern.md) | reference | yes | [Organise the guide as a maintained wiki with sources, statuses and lint](../decisions/2026-12-09-guide-as-maintained-wiki.md) |
| [Prayer.Tools v3 front-end review](meeting-2026-11-24-prayer-tools-v3-review.md) | meeting | yes | [Get Gospel Ambition right first](../decisions/2026-11-24-gospel-ambition-first.md), [Brands stay separate and share principles and process](../decisions/2026-12-02-separate-brands-shared-principles.md) |
| [Go Weekly](meeting-2026-11-30-go-weekly.md) | meeting | yes | [Principles](../system/guidelines/principles.md) |
| [Design Guide meeting](meeting-2026-12-02-design-guide.md) | meeting | yes | [The guide has five layers, each with a lead](../decisions/2026-12-02-five-layers-with-leads.md), [Keep a running log of decisions, not details](../decisions/2026-12-02-keep-a-decision-log.md), [The repository is the guide's home; large files live elsewhere](../decisions/2026-12-02-repository-is-the-home.md), [Brands stay separate and share principles and process](../decisions/2026-12-02-separate-brands-shared-principles.md) |
| [Project Clarification and Pitch Methodology (Context app)](pitch-methodology.md) | doc | partly | [Content templates live in the repo; real records stay in GoApps](../decisions/2026-12-11-content-models-in-the-repo.md) |
| [Plan: how items get marked done](plan-2026-12-09-marking-items-done.md) | doc | yes | [Sign-offs are recorded in the repo and enforced by the check](../decisions/2026-12-09-approvals-recorded-in-the-repo.md), [Leads approve in GoApps; the repo records it](../decisions/2026-12-09-leads-approve-in-goapps.md) |
| [prayer.global (live site)](prayer-global-site.md) | site | partly | [Keep unchecked brands, marked as drafts](../decisions/2026-12-09-keep-unchecked-brands-as-drafts.md) |
| [Design guide principles document](principles-doc.md) | doc | no | [Principles](../system/guidelines/principles.md) |
| [Visual and brand style pages](visual-brand-pages.md) | doc | no | [Visual and brand style](../system/guidelines/visual.md) |
| [Voice and communication draft](voice-doc.md) | doc | no | [Voice and communication](../system/guidelines/voice.md) |
<!-- END GENERATED -->

## Adding a source (ingest)

1. Create `sources/<slug>.md` with this frontmatter:
   - `title`: the source's name.
   - `kind`: `doc`, `meeting`, `design-file`, `site`, `tracker` or `reference`.
   - `date`: when it was written or held (`YYYY-MM-DD`), if known.
   - `where`: how to find it (a public URL, or "linked from the GoApps deliverable").
   - `ingested`: `no`, `partly` or `yes`: how much of it the guide reflects so far.
   - `layers`: the layers it informs (`principles`, `voice`, `visual`, `code`, `workflow`).
2. In the body, say what it is and what the guide took from it, linking the decisions and guidance it changed.
3. Update the guidance it affects (as `status: draft` until the layer lead approves it), and add a decision in `decisions/` for anything it settles.
4. Run `npm run generate`. The list below, with each source's backlinks, is rebuilt.
