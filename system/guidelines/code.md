---
title: Code (tokens and components)
layer: code
status: draft
lead: Code lead
summary: "The contract every build must meet on any platform, and the profiles that say how to meet it in a given stack."
---

This layer has two parts. The **contract** is what must be true of anything we build, whatever it is built with. A **profile** says how to meet the contract in one stack. The contract is required; a profile is the recommended way, and the team that owns a platform may write its own.

## The contract

1. **Use the brand's named values only.** Colours, fonts, sizes, spacing, radii and shadows come from the brand's tokens, never typed-in raw values. If a value is missing, say so; don't invent one.
2. **Names say what a value is for** (`surface.dark.text`, `space.m`), not what it looks like or which framework it came from.
3. **Contrast meets WCAG AA:** text 4.5:1, large text 3:1, and 3:1 for the edges of controls such as form fields.
4. **Every form field has a visible label**, and every control can be reached and used with a keyboard, with a visible focus state.
5. **One primary action per block.** Secondary actions use the brand's secondary styles.
6. **Layouts respond to the space they're given** and work from 320px wide up, with no sideways scrolling.
7. **Use the brand's components and patterns as they are** before building anything new. Record anything new as a gap.
8. **Images have text alternatives**, and decorative ones are hidden from screen readers.

## Profiles

| Profile | Where it is | Status |
| --- | --- | --- |
| HTML and CSS (CUBE CSS, intrinsic layouts) | This repo: `llms.txt`, `brands/<id>/brand.css`, `build-a-page.md`, checked by `scripts/check-page.mjs` | In use |
| WordPress (`theme.json`, blocks) | Not written | — |
| Prayer.Tools v3 | Not written | — |

To add a profile, describe how the tokens become that platform's variables, where components live, and which checks run. Generate it from `tokens.json` rather than copying values.
