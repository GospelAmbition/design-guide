---
title: Content models
layer: voice
status: draft
lead: Voice lead
summary: "Reusable templates for structured content (stories, pitches, pitch libraries) that every project fills in the same way."
---

# Content models

Part of the [Voice and communication](../guidelines/voice.md) layer. A content model is a blank template: the fields a piece of structured content has, and what goes in each. Projects fill the models in; the models themselves hold no real content. Why they live here is in [this decision](../../decisions/2026-12-11-content-models-in-the-repo.md).

| Model | Use it for |
| --- | --- |
| [Story record](story-record.md) | Capturing a story or testimony so it stays a human narrative and becomes checkable evidence |
| [Pitch block](pitch-block.md) | One pitch for one audience and channel, with its own status and approval |
| [Pitch library](pitch-library.md) | The page that holds all of one project's pitches, evidence and stories |

## Templates here, real records elsewhere

This repository is public. Only blank templates and a few curated examples go here.

- **Here:** the templates, the rules for filling them in, and curated examples that are cleared for the public and labelled as examples.
- **Never here:** real stories, real pitches, source narratives, names, places or anything security-sensitive. Those stay in GoApps (the Stories records and each project's Pitch Library in the Context app), which link back to these models.

When a record and a model disagree about **how to communicate**, the model wins. When they disagree about **facts**, the project's own context wins.

## Status words

Each record carries a standing status: **Working draft**, **Approved** or **Retired**. That says whether the record can be relied on. It is separate from the delivery status of a piece of work (proposed, approved, implemented, published) and from this file's own `status` in the guide.

## Still open

- How the story record lines up with the GoApps Stories record type and with the story model in the voice draft (section 14). Tracked on the Story collection pipeline deliverable in GoApps.
- The five-part pitch structure and the message ladder are communication rules too. They are summarised in [the pitch block](pitch-block.md) and still kept in full in the Context app's pitch method.
