---
title: "Part 03 — Visual Design"
description: "Visual design is applied perception."
sidebar:
  order: 3
---

## Preamble

Visual design is applied perception. Some of its principles come from experimental psychology (Gestalt grouping, contrast sensitivity); much of the rest is professional craft with strong consensus across design systems but little controlled evidence. The labels below reflect that honestly: [Research] where perceptual science supports the claim, [Convention] where it is widely taught practice.

A useful definition: visual design makes **structure** visible. It answers, before anyone reads a word: what is this screen about, what belongs together, what comes first, and what can I do here?

---

## 3.1 Visual hierarchy

**What it is.** The deliberate ordering of elements by importance, expressed through size, weight, colour, contrast, position and spacing.

**Why it works.** Attention is limited and scanning is selective (Part 02 §2.14). A clear hierarchy lets the eye land on the most important thing first and then descend in a predictable order.

**How to apply it.**
- Decide the one thing each screen is for; give it the strongest treatment.
- Work in a small number of levels (typically 3–4: primary, secondary, tertiary, muted). More levels stop being distinguishable.
- Use multiple cues together for the top level (size + weight + position), but one dominant cue per level.
- Test by blurring or squinting: what survives the blur is your real hierarchy.

**Fails when.** Everything is emphasised (nothing is), or hierarchy is decorative rather than semantic (the biggest thing is a logo, not the task).

**Sources & confidence.** [Interpretation]/[Convention]; grounded in attention research (Part 02).

## 3.2 Contrast

**What it is.** Difference in lightness, hue, saturation, scale or weight between elements. Contrast creates legibility and emphasis.

**Why it works.** The visual system responds to differences, not absolutes. Low-contrast text is slow to read and inaccessible to many low-vision users.

**How to apply it.**
- Text contrast is a hard requirement, not a style choice: WCAG 2.2 requires 4.5:1 for normal text and 3:1 for large text (≥24 px, or ≥19 px bold) and for UI component boundaries [Standard].
- Use contrast deliberately to rank: high contrast for primary content, lower for supporting content.
- Never encode meaning in contrast or colour alone; pair with labels, icons or shape [Standard for state communication].
- Check in both light and dark themes.

**Fails when.** Grey-on-grey secondary text falls below readability; disabled states become invisible; placeholder text is used as the only label.

**Sources & confidence.** WCAG 2.2 [Standard]; perceptual basis [Research].

## 3.3 Alignment

**What it is.** Placing elements along shared edges or centres so they relate.

**Why it works.** Alignment creates invisible lines the eye follows; misalignment reads as sloppiness even when the viewer can't name it.

**How to apply it.**
- Pick one or two alignment axes per layout (usually a left edge and a baseline grid) and hold them.
- Left-align text for reading (centre-align only short strings: headings, empty states, dialogs with one or two lines).
- Align numbers right in tables, text left; align table headers with their columns.
- Optical alignment can differ from mathematical alignment (icons, round shapes and punctuation need visual adjustment).

**Fails when.** Every element is centred "to be safe"; mixed alignments within one column; labels not aligned with their fields.

**Sources & confidence.** [Convention]; the perceptual rationale is [Interpretation].

## 3.4 Proximity

**What it is.** Placing related things close and unrelated things apart.

**Why it works.** Proximity is one of the strongest grouping cues (Gestalt, Part 02 §2.9). Space communicates relationship more reliably than borders.

**How to apply it.**
- Use spacing to define groups before adding lines, boxes or dividers.
- A label belongs closer to its field than to the previous field.
- Section spacing should be clearly larger than within-section spacing: three distinct steps (tight / medium / loose) are usually enough.
- Use an 8-point (or 4-point) spacing scale for consistency.

**Fails when.** Equal spacing between everything, so the reader must rely on borders; or a card so padded that its content dissolves.

**Sources & confidence.** [Research] for grouping; [Convention] for the spacing scale.

## 3.5 Repetition and consistency

**What it is.** Reusing the same visual language for the same kind of thing: same button style for same action weight, same type ramp, same spacing scale.

**Why it works.** Users learn the system once and reuse it. Visual repetition also creates rhythm and makes exceptions meaningful.

**How to apply it.**
- Define a small set of styles (tokens) and use them; if a new style is needed, justify why.
- Keep semantic consistency: the same colour must mean the same state everywhere.
- Repetition of layout scaffolds (page header, content area, actions) speeds scanning.

**Fails when.** Ten shades of grey and four button radii; or identical styling for different meanings (danger and primary look the same).

**Sources & confidence.** [Convention]/[Recommendation] across design systems.

## 3.6 White space

**What it is.** Empty space: margins, padding, line spacing, breathing room around elements.

**Why it works.** Space separates groups (proximity), improves legibility (line length and leading), and signals priority. Generous space reads as calm and premium; tight space reads as dense and efficient. Neither is inherently better: match the product.

**How to apply it.**
- Use space to group before using lines.
- Give the primary content room; compress metadata.
- Keep line length for body text to roughly 45–75 characters and increase leading for long lines.
- Space is a layout token, not a leftover: set margins and paddings from the scale.

**Fails when.** "Whitespace as luxury" hides useful information below the fold on a data task; or cramped forms make fields hard to parse.

**Sources & confidence.** [Convention]; typographic research supports line-length/leading guidance [Research].

## 3.7 Density

**What it is.** The amount of information per unit of screen area.

**Why it works.** Different products need different densities: a consumer onboarding screen and an operations dashboard have opposite optima. Density should be a deliberate decision per context, and often adjustable (comfortable/compact modes).

**How to apply it.**
- Match the default to the task: frequent expert use → denser; infrequent or emotional tasks → airier.
- When increasing density: tighten spacing and font size before removing labels or hit targets.
- Offer density controls in data-heavy tools.
- Preserve touch-target minimums regardless of density.

**Fails when.** One density for every context; density achieved by shrinking targets and text below accessibility limits.

**Sources & confidence.** [Interpretation] drawing on Carbon/enterprise guidance; touch minimums are [Standard] per platform.

## 3.8 Balance

**What it is.** Distribution of visual weight across a composition, symmetric or asymmetric.

**Why it works.** Imbalance creates tension the viewer may read as instability. Asymmetric balance (a heavy element offset by a lighter, larger area) is often more dynamic than symmetry.

**How to apply it.**
- Think in weight, not count: an image or dark block weighs more than light text.
- For asymmetric layouts, balance a heavy left column with lighter space or a secondary element on the right.
- Centred layouts suit simple, singular content; asymmetric suit complex, multi-column content.

**Fails when.** A huge hero on one side and nothing on the other with no intent; or every screen centred regardless of content shape.

**Sources & confidence.** [Convention]/[Interpretation].

## 3.9 Composition and rhythm

**What it is.** The arrangement of elements as a whole and the repeated intervals that create pace (vertical rhythm).

**Why it works.** Repetition of spacing and type sizes creates a readable cadence; irregular intervals make scanning harder.

**How to apply it.**
- Set a baseline grid or consistent vertical step (e.g. multiples of 8) and align blocks to it.
- Vary rhythm intentionally: tight within groups, generous between sections.
- Establish a focal point per view, then secondary points.
- Prefer a few strong blocks over many small competing ones.

**Fails when.** Every section has equal weight so the page is a wall; or spacing varies randomly, breaking the cadence.

**Sources & confidence.** [Convention].

## 3.10 Grouping (Gestalt applied)

**What it is.** Using proximity, similarity, common region, continuity and closure to make relationship visible.

**How to apply it.**
- Proximity first, container (card/fieldset) second, separator lines last.
- Similarity for "same kind": same style for all destructive actions, all inputs, all chips.
- Common region for compound objects (a row with its actions inside one card).
- Continuity for alignment and flow (a single left edge through the page).

**Fails when.** Borders are the only grouping mechanism, so everything becomes a box inside a box; or styling conflicts with grouping (an unrelated element styled like part of a set).

**Sources & confidence.** [Research] for the perceptual principles; [Recommendation] for the ordering.

## 3.11 Emphasis and visual weight

**What it is.** Deliberately making one element dominate, and knowing what contributes weight: size, colour saturation, darkness, isolation, motion, imagery.

**How to apply it.**
- Exactly one primary emphasis per view (usually the main action or the key content).
- Emphasis by contrast, not by adding decoration.
- Reserve the strongest colour for the most important/rarest meaning (usually the primary action or an error).
- Motion is the strongest attention magnet; use it for change, not decoration.

**Fails when.** Multiple primaries; emphasis by animation everywhere; the loudest element is promotional rather than task-relevant.

**Sources & confidence.** [Convention], grounded in attention research [Research].

---

## Putting it together: a screen-level procedure

1. **State the screen's job** in one sentence.
2. **Inventory the content** and rank it: must-see, supporting, metadata, decorative.
3. **Choose a layout skeleton** (single column, list-detail, dashboard grid) from the content shape, not from fashion.
4. **Set the type and spacing scale** before styling individual elements.
5. **Assign hierarchy levels**, then apply one dominant treatment per level.
6. **Group** with spacing, then regions, then lines (in that order).
7. **Check** at three conditions: greyscale (hierarchy survives without colour), 200% type (layout holds), and long content / empty content (density extremes).
8. **Remove** one thing that isn't doing work.

## Common mistakes

- Decorating instead of structuring: gradients, shadows and icons added before hierarchy is decided.
- Too many type sizes and colours; a system with no limits isn't a system.
- Relying on colour alone for state (fails accessibility and greyscale).
- Equal visual weight for unequal content.
- Dense or airy by taste rather than by task.
- Inconsistent spacing (5, 7, 13, 24 px) instead of a scale.
- Centring long text.
- Improving the screenshot but not the states (loading, error, empty, long data).

## Sources

- Perceptual principles: Gestalt psychology (Part 02 §2.9); attention research.
- Contrast requirements: WCAG 2.2 (https://www.w3.org/WAI/WCAG22/Understanding/).
- Type, spacing and hierarchy practice: Apple HIG Foundations, Material 3 Styles, Fluent 2 foundations, Atlassian/Carbon/Polaris foundations (organisation docs).
- Density and enterprise layout: IBM Carbon and Atlassian.
