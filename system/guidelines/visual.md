---
title: Visual and brand style
layer: visual
status: draft
lead: Visual lead
summary: "What the brands share visually and what each keeps for itself. Each brand's own look lives in its folder."
---

Each brand's look (colours, type, imagery, logos and the rules for them) lives in `brands/<id>/`: its guidelines, tokens and assets. This page covers the portfolio: what is shared and what differs ([decision](../../decisions/2026-12-02-separate-brands-shared-principles.md)).

## Shared by every brand

These are already enforced by `npm run check`:

- Text meets WCAG AA contrast on every surface: 4.5:1, or 3:1 for large text only.
- Every brand defines named surfaces (a background with the text and link colours that pass on it), so colours are picked as pairs, never one by one.
- Every brand documents each asset: what it is, where to use it, its minimum size and clear space.

## Brand status

Each brand's `guidelines.md` sets a `status`: `draft` (taken from a live site or design but not checked), `verified` (checked against the real design) or `approved` (signed off by the Visual lead). `llms.txt`, each brief and the viewer show it. Today only Gospel Ambition is verified ([decision](../../decisions/2026-12-09-keep-unchecked-brands-as-drafts.md)).

## Open questions

The input is [the visual and brand style pages](../../sources/visual-brand-pages.md).

1. Which small pieces should look alike across brands: button shape (pill or rounded rectangle), form fields, focus rings, icon style?
2. How does a product brand show it belongs to Gospel Ambition: an endorsement line, a shared footer, nothing?
3. What imagery rules hold for all brands (real people, consent, places)?
4. Which formats beyond the web need rules: slides, print, email, social?
