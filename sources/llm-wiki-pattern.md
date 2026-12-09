---
title: The LLM wiki pattern
kind: reference
date: 2026-04
where: "https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f and https://gist.github.com/ChrisChasm/1ab42e8ca2bede5287b01fa788efad4a"
ingested: yes
layers: [workflow]
---

Andrej Karpathy's "LLM wiki" idea, and ChrisChasm's starter prompt built on it. An AI keeps a set of linked markdown pages between people and their raw sources, using three operations: ingest a source, answer from the wiki (and file good answers back), and lint for contradictions, stale claims and broken links.

The guide adapts it in [Organise the guide as a maintained wiki](../decisions/2026-12-09-guide-as-maintained-wiki.md). The main change is that a design guide sets rules, so people approve what it says: AI drafts, and the layer lead signs off. The starter prompt's ideas used here are a status on every page, a system of record that the wiki never overrides, and decision pages named by date.
