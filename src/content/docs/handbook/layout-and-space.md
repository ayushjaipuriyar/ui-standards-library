---
title: "Part 06 — Layout and Spatial Design"
description: "Layout is the geometry of the interface: where things are, how big they are, how they adapt."
sidebar:
  order: 6
---

## Preamble

Layout is the geometry of the interface: where things are, how big they are, how they adapt. Good layout is invisible; bad layout makes every other decision feel wrong. This part distinguishes hard platform constraints (safe areas, reflow) from craft conventions (8-point grids, column systems).

---

## 6.1 Grids

**Definition.** A structural system of columns, gutters, margins and optionally rows or a baseline grid.

**Why.** A grid produces alignment and rhythm without per-screen decisions, and makes responsive behaviour systematic.

**How to apply.**
- Choose a column count from content shape: 4 columns mobile, 8 tablet, 12 desktop is a common default (Material's layout guidance and Carbon's 2x Grid are both concrete models).
- Margins scale with viewport; gutters stay in the spacing scale.
- A baseline grid (vertical rhythm) helps when text blocks are dense; snapping to an 8-pt or 4-pt unit is the simpler alternative.
- Grids serve content; if a screen needs to break the grid, do it deliberately, not accidentally.

**Fails when.** The grid becomes a cage (everything squeezed into 12 columns) or is ignored entirely (ad-hoc spacing).

**Sources & confidence.** [Convention]; Carbon's 2x Grid and Material's layout system are [Recommendation] implementations.

## 6.2 Containers and content width

**Definition.** The boxes that hold content: page shell, content column, cards, panels, modals, drawers.

**Rules.**
- Constrain reading width (Part 05: 45–75 characters) even on ultra-wide screens.
- Decide a small set of container widths (full-bleed, wide, reading, narrow) rather than arbitrary maxima.
- Cards are containers, not a default layout: use them when content is genuinely a discrete object, not just because "cards look modern".
- Nested containers (card in panel in page) should have distinguishable elevation/background roles, or they become visual noise.
- Modals should size to content up to a maximum, not stretch to the viewport by default.

**Sources & confidence.** [Convention]/[Recommendation].

## 6.3 Spacing scales

**Rules.**
- Pick a base unit (4 or 8 px) and use its multiples: 4, 8, 12, 16, 24, 32, 48, 64.
- Name spacing semantically (`space-inline-sm`, `space-stack-md`) or by step (`spacing-200`), and use tokens everywhere.
- Use fewer distinct values: most interfaces need ~6–8 steps.
- Spacing encodes grouping (proximity): inner group spacing < between-group spacing < section spacing.
- Don't let padding and margin compensate for each other arbitrarily; decide one spacing owner.

**Fails when.** Magic numbers everywhere; optical adjustments duplicated per screen instead of fixed once in the component.

**Sources & confidence.** [Convention] across all surveyed systems; all of them publish spacing scales.

## 6.4 Alignment and composition

See Part 03 §3.3 and §3.9 for the perceptual side. Layout rules:

- Establish one primary alignment edge per content column.
- Optical alignment for icons and round shapes (a circular icon needs a nudge to look aligned with square text).
- Hang punctuation rather than misaligning text.
- Avoid centred paragraphs; centre only short strings.

## 6.5 Safe areas and insets

**Definition.** Regions a layout must keep clear of: sensor housings, the home indicator, status bars, system navigation, rounded corners.

**Rules.**
- Respect `safe-area-inset-*` on iOS; respect system bar insets on Android.
- Backgrounds can extend edge-to-edge behind system UI, but interactive content must not.
- Account for the keyboard: inputs must stay visible when it appears; avoid fixed footers hidden behind it.
- Test on devices with notches, dynamic islands, foldables and gesture navigation.

**Sources & confidence.** [Standard] per platform documentation.

## 6.6 Responsive vs adaptive layouts

**Definitions.**
- **Responsive**: fluid grids and flexible components that reflow continuously.
- **Adaptive**: discrete layouts chosen at breakpoints or window classes.

**Rules.**
- Set breakpoints where the *content* breaks, not at device names. Test by dragging the window width until the layout looks wrong; that is the breakpoint.
- Use window size classes (compact/medium/expanded) where the platform provides them (Material 3, Windows), rather than pixel guesses.
- Prefer intrinsic layout techniques (flex-wrap, grid auto-fit, container queries) for components that must work in many containers.
- Design the extremes first: smallest phone width and largest desktop width; then the in-between states.
- Navigation adapts: bottom bar/tab bar on compact, rail on medium, drawer/sidebar on expanded.

**Sources & confidence.** [Recommendation]; Material 3 window size classes and Fluent layout guidance are the clearest published models.

## 6.7 Screen sizes and aspect ratios

**Practice.**
- Maintain a test matrix: a small phone (≈ 320–375 CSS px width), a large phone, a small tablet (≈ 768), a desktop (≈ 1280–1440), and an ultra-wide (≈ 1920+).
- Test landscape and portrait where the platform supports both.
- Consider split-screen and picture-in-picture on tablets and foldables.
- Use real device testing for touch, safe areas and performance; use emulators for breadth.

**Sources & confidence.** [Convention].

## 6.8 Density

Covered in Part 03 §3.7. Layout-specific: density is a property of the spacing scale and control heights, so implement it as a token theme (comfortable/compact) rather than per-screen tweaks.

## 6.9 Content hierarchy, scrolling and sticky elements

**Rules.**
- Order content by importance for the primary task; "above the fold" is a heuristic, not a hard truth (users do scroll), but the first screen must communicate purpose and value.
- Use a single vertical scroll per view where possible; nested scroll containers trap touch and confuse keyboard users.
- Sticky headers earn their space only for orientation or persistent actions; sticky footers only for persistent primary actions.
- Provide scroll affordances (visible content peeking below the fold, a scrollbar, or both).
- Respect scroll position on navigation (restore when returning to a list).
- Avoid horizontal scrolling except for genuinely two-dimensional content (tables, carousels), and always with a clear affordance.

**Sources & confidence.** [Convention]; scrolling research is [Research] but nuanced.

## 6.10 Edge-to-edge layouts

**Definition.** Content drawn behind system bars, with bars made transparent, common on Android and modern web.

**Rules.**
- Draw the background edge-to-edge; inset the content.
- Ensure contrast between system bar icons and the content behind them (light/dark icon modes).
- Handle gesture navigation insets, not just status bar.
- On Android 15+, edge-to-edge is enforced for apps targeting the newest SDK; design for it rather than opting out.

**Sources & confidence.** [Standard] for the platform behaviour; [Recommendation] for styling.

## 6.11 Foldables, multitasking and large screens

**Rules.**
- Support resizable windows; don't lock orientation without a strong reason.
- Use hinge/posture information where relevant (avoid content spanning the hinge unless it's a deliberate two-pane layout).
- Two-pane/list-detail layouts on tablets and desktop; single pane on compact.
- Test resizing mid-flow, not only at launch.
- Consider drag-and-drop between apps on desktop-class devices.

**Sources & confidence.** [Recommendation] (Material adaptive guidance, Apple iPadOS/multitasking guidance, Windows layout guidance).

---

## Common mistakes

- Breakpoints chosen by device model instead of content.
- Fixed heights for rows, headers or modals containing text.
- Content hidden behind the keyboard or the home indicator.
- Nested scroll areas.
- Cards used as a universal wrapper.
- Spacing values outside the scale, defeating the system.
- Ultra-wide reading columns.
- Testing only one device size.
- Sticky everything, leaving no room for content.
