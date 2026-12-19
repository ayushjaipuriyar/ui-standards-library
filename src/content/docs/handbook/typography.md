---
title: "Part 05 — Typography"
description: "Most interfaces are text with a few controls attached."
sidebar:
  order: 5
---

## Preamble

Most interfaces are text with a few controls attached. Typography is therefore not decoration: it is the primary carrier of hierarchy, tone and readability. Three distinct goals are often conflated:

- **Legibility**: can individual characters be distinguished?
- **Readability**: can a passage be read comfortably and understood?
- **Hierarchy**: can the structure be perceived at a glance?

Optimise for all three, in that order when they conflict.

---

## 5.1 Type classification and typeface selection

**Classification.** Serif (Calligraphic, old style, transitional, modern, slab), sans serif (grotesque, neo-grotesque, humanist, geometric), monospace, display/decorative, script. For UI, most systems use a sans serif for interface text, a serif or display face for editorial/hero content, and a monospace for code and aligned numbers.

**Selection criteria for UI faces.**
- Legibility at 12–16 px: open apertures, distinguishable letters (I/l/1, O/0), good x-height.
- A usable weight range (400, 500, 600, 700) and, ideally, a variable font.
- Language coverage (diacritics, Cyrillic/Asian scripts if the product is localised) and numeral styles (tabular figures for tables).
- Licensing, loading size and rendering quality across platforms.
- Platform fit: system fonts look native and cost nothing to load; a custom face signals brand but adds latency and must be tested everywhere.

**Sources & confidence.** [Convention]; legibility factors are grounded in reading research [Research], but many "rules" (e.g. never use serif on screen) are obsolete at high display resolutions.

## 5.2 Font pairing

**Rules.**
- Use as few families as possible: one family with multiple weights is usually enough. A second face must have a job (display, editorial, code).
- Pair by contrast of role, not by random contrast of style: UI sans + editorial serif + mono is a common three-way split.
- Pair harmoniously: similar x-height and proportions if the faces sit together; deliberately different if they separate roles.
- Never mix two similar sans faces; the difference reads as a mistake, not a decision.

**Sources & confidence.** [Convention].

## 5.3 Sizes, weights, line height, tracking, paragraph spacing

**Type scale.** Use a limited scale (e.g. 12, 14, 16, 20, 24, 32, 40) generated from a ratio or hand-tuned. More than ~7–9 sizes in one product is a smell. Body text is usually 16 px on mobile and 14–16 px on desktop.

**Weights.** 400 for body, 500–600 for emphasis and labels, 700 for strong headings. Avoid using bold as the only emphasis mechanism in dense text: it disturbs the reading texture.

**Line height (leading).**
- Body: roughly 1.4–1.6.
- Headings: tighter, roughly 1.1–1.3.
- Longer lines need more leading; shorter lines tolerate less.
- WCAG 1.4.12 requires no loss of content when line height is set to 1.5× the font size [Standard].

**Letter spacing (tracking).**
- Slightly negative for large display text.
- Slightly positive for all-caps small text.
- Default for body.
- WCAG 1.4.12 tests letter spacing at 0.12em and word spacing at 0.16em [Standard].

**Paragraph spacing.** Space between paragraphs should exceed line height, typically 1.5–2× the font size; WCAG 1.4.12 uses 2× font size [Standard].

**Sources & confidence.** [Convention] for the scale; WCAG figures [Standard].

## 5.4 Text hierarchy

**Levels.** Typically 3–4 visible levels: heading, subheading, body, supporting/meta. Each level should differ on at least two properties (size + weight, or size + colour) so it survives greyscale.

**Rules.**
- Use real heading elements (`h1`–`h6`) for structure, not styled paragraphs; screen readers and document outlines depend on them [Standard for accessibility].
- One `h1` per page, no skipped levels (h2 → h4) in the document outline.
- Don't encode hierarchy only with colour.
- Section headings should be scannable: short, front-loaded, sentence case in most systems.
- Limit all-caps to short labels; long all-caps text is slow to read.

**Sources & confidence.** [Recommendation]; heading semantics are an accessibility requirement [Standard].

## 5.5 Readability and legibility

**Rules.**
- Line length for body text roughly 45–75 characters; wider measures need more leading.
- Left-align body text for left-to-right languages; avoid justified text in narrow columns (rivers, uneven spacing).
- Sufficient contrast (WCAG 4.5:1 normal text, 3:1 large) [Standard].
- Avoid light text on busy imagery without a scrim or overlay.
- Don't use text in images: it can't be scaled, selected, translated or read by assistive tech [Standard accessible alternative required].
- Give text room: padding around text blocks, not cramped against edges.
- Prefer sentence case for body and most headings; title case is a stylistic choice, not a readability improvement.

**Sources & confidence.** [Research] for reading behaviour; [Standard] for contrast and text-in-images.

## 5.6 Responsive typography, Dynamic Type and text scaling

**Requirements.**
- Users must be able to zoom text to 200% without loss of content or function (WCAG 1.4.4) [Standard].
- Layouts must reflow at 320 CSS px width without two-dimensional scrolling, except for content that inherently needs it, like tables (WCAG 1.4.10) [Standard].
- iOS Dynamic Type and Android font scaling (sp) must be honoured; clamp only where absolutely necessary and never below the user's setting.
- Use relative units (`rem`, `em`, `sp`, `pt`) for text; avoid fixed `px` where the platform scales.

**Practices.**
- Test the longest German string and the largest accessibility text size.
- Let containers grow with text; avoid fixed-height rows containing text.
- Responsive scales via `clamp()` can fluidly resize headings, but body text should not shrink below 16 px on mobile.

**Sources & confidence.** WCAG [Standard]; platform guidance [Recommendation].

## 5.7 Truncation and multiline text

**Rules.**
- Prefer wrapping to truncation; only truncate when the full value is available elsewhere.
- Ellipsis for a single line (`text-overflow: ellipsis`); line-clamp for multi-line summaries.
- Never truncate: error messages, primary actions, critical values, prices, legal text, form labels, or the distinguishing part of names (truncate the middle, keep the end, for IDs).
- Provide a way to see the full text (tooltip, expansion, detail view), and remember tooltips are inaccessible on touch without a trigger.
- Truncate at word boundaries when possible.
- Test with long words and no spaces.

**Sources & confidence.** [Recommendation]; overflow handling also affects zoom/reflow requirements [Standard].

## 5.8 Typography tokens

**Structure.** Token groups: family, size, weight, line-height, letter-spacing, paragraph spacing; then semantic composites (`heading-lg`, `body-md`, `label-sm`).

**Rules.**
- Name by role (`body-md`) not by value (`16px`).
- Keep size and line-height paired in a token so they can't drift apart.
- Define separate tokens for display/editorial vs UI text if the product has both.
- Support scaling: tokens should survive a global font-scale factor.
- Document usage per token ("body-md: default paragraph text; not for labels").

**Sources & confidence.** [Recommendation] (Material type scale, Carbon type sets, Atlassian typography tokens are concrete models).

---

## Accessibility checklist (typography)

- Contrast: 4.5:1 normal, 3:1 large text [Standard].
- Resizable to 200%; reflow at 320 px [Standard].
- Text-spacing overrides don't break layout [Standard].
- Real headings and landmark structure [Standard].
- No text baked into images [Standard].
- Accessible names for icon-only text alternatives.
- Font size not below ~12 px for secondary text and 16 px body on mobile.

## Common mistakes

- Too many sizes and weights, or hierarchy that vanishes in greyscale.
- Light grey metadata that fails contrast.
- Fixed-height rows that clip when text scales.
- Truncating the one word that identifies an item.
- All-caps long paragraphs, or letter-spacing applied to lowercase body text.
- Justified text in narrow columns.
- Using weight alone for emphasis, then bolding everything.
- Custom fonts that don't include the glyphs needed for localisation.
