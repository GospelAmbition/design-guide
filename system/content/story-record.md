---
title: Story record
layer: voice
status: draft
lead: Voice lead
summary: "Template for capturing a story or testimony as a human narrative that is also searchable, checkable evidence."
---

# Story record

A [content model](README.md). Stories stay human narratives while also becoming evidence that can be searched and checked. A [pitch block](pitch-block.md) cites a story by its Story ID, and a [pitch library](pitch-library.md) keeps an index of them.

Real story records are never stored in this repository. See [templates here, real records elsewhere](README.md#templates-here-real-records-elsewhere).

## Capture process

1. Keep the raw narrative unchanged.
2. Record where, when and from whom it came.
3. Fill in the structured fields without inventing missing details.
4. Ask focused follow-up questions.
5. Check the facts, the accuracy of quotations, permission and security.
6. Write short versions only after it is checked.
7. Store the raw narrative and the structured record together.
8. Cite the Story ID from pitches and evidence records.

## Template

```markdown
# Story Record: [Story ID]

## Status
- Status: Working draft | Approved | Retired
- Project/version:
- Capture date:
- Captured by:
- Source person or organization:
- Source channel:
- Verification owner:
- Verified on:

## Permission and security
- Public permission: Approved | Anonymized only | Internal only | Unknown
- Name permission:
- Organization permission:
- Quotation permission:
- Photo/media permission:
- Security-sensitive details:
- Required anonymization:

## Structured narrative
- Setting:
- People involved:
- Situation before:
- Catalyst or invitation:
- Action taken:
- Observable outcome:
- Spiritual or strategic significance stated by the source:
- Unexpected or memorable detail:
- Related metrics or factual claims:

## Raw narrative
[Preserve the original narrative verbatim.]

## Direct quotations
> [Exact quotation]

## Missing information and follow-up questions
- [...]

## Approved derivatives
- One-sentence proof point:
- Short testimonial:
- 50–100 word version:
- Longer public version:
- Anonymized version:

## Retrieval tags
- Relevant audiences:
- Relevant problems:
- Relevant outcomes:
- Relevant pitch IDs:
```

## Prompt for AI

> Preserve the submitted narrative verbatim. Extract only information supported by the source. Do not fill gaps with inference. Create a structured Story Record, identify missing information, flag claims requiring verification, flag permission or security risks, and draft derivatives only when the record is approved for that use.
