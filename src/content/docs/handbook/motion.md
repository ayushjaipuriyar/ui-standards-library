---
title: "Part 09 — Motion and Animation"
description: "Motion in interfaces does four jobs: it explains change (where something came from and went), gives feedback (your action registered), guides attention (look…"
sidebar:
  order: 9
---

## Preamble

Motion in interfaces does four jobs: it **explains change** (where something came from and went), **gives feedback** (your action registered), **guides attention** (look here), and **expresses character** (brand). Anything else is decoration, and decoration costs frames, battery and attention.

A useful test for every animation: if it were removed, would the user lose information or context? If not, remove it.

---

## 9.1 Motion principles

The surveyed systems converge on a short list:

- **Purposeful** (Apple): motion communicates, it doesn't perform.
- **Functional, natural, consistent, appealing** (Fluent 2).
- **Clarity, not decoration; accessible; performant; human** (Atlassian).
- **Productive vs expressive** (Carbon): routine task motion is fast and quiet; expressive motion is reserved for significant moments.
- **Spatial continuity** (Material): transitions should preserve the sense of where things came from.

**Synthesis [Interpretation].** Motion should (1) preserve spatial relationships, (2) be fast for frequent actions, slower for rare large transitions, (3) never block the user, (4) be optional, and (5) be one focal point at a time.

## 9.2 Duration

Durations differ slightly across systems but the ranges agree closely:

| Context | Typical duration | Notes |
|---|---|---|
| Hover/press feedback | 50–150 ms | Must feel instant |
| Toggle, checkbox, small state change | 100–200 ms | |
| Small enter/exit, tooltip, menu | 150–250 ms | |
| Modal, sheet, page transition | 200–400 ms | Longer for larger elements |
| Large/expressive transition | 300–500 ms | Rare, significant moments |

**Rules.**
- Exits are faster than entrances (Carbon, Atlassian).
- Longer distance or larger element → longer duration (Fluent, Carbon), but cap it: >500 ms feels sluggish.
- High-frequency interactions (used dozens of times a day) should be near-instant or removed (Atlassian).
- Never make the user wait for an animation to finish before they can act (Apple).

**Sources & confidence.** [Recommendation]; the ranges are documented per system (Atlassian motion, Carbon motion, Fluent motion). They are conventions tuned by practice, not experimental constants.

## 9.3 Easing

**Rules.**
- Entrances: decelerate (ease-out): arrive quickly, settle gently.
- Exits: accelerate (ease-in): leave quickly.
- Moving/scaling within the screen: ease-in-out.
- Linear: only for continuous or rotational motion (progress rings, spinners, marquees).
- Springs are good for interactive, interruptible motion (drag, sheets); bezier/easing tokens for simple state transitions.
- Use the system's easing tokens rather than ad-hoc cubic-beziers.

**Sources & confidence.** [Recommendation] (Atlassian, Carbon, Fluent, Material all publish easing sets).

## 9.4 Spatial relationships and transition patterns

Material names the canonical transition families:

- **Container transform**: an element expands into a new surface (card → detail page, FAB → sheet). Best when there is a clear parent-child relationship.
- **Shared axis**: forward/back navigation slides along an axis; use for steps in a flow and hierarchy.
- **Fade through**: unrelated content swaps with a fade (tabs, bottom navigation).
- **Fade**: simple appearance/disappearance.

**Rules.**
- Match the transition to the relationship: parent-child → container transform; sequential → shared axis; sibling → fade through.
- Direction matters: forward enters from the direction of progress; back reverses it.
- Keep the moving element continuous (shared element) so the eye can track it.
- Don't animate between screens that have no relationship as if they did.

**Sources & confidence.** [Recommendation]; Material 3 motion documents the taxonomy.

## 9.5 Transitions

**Page/route transitions.** A short crossfade or shared-axis slide; keep it under ~300 ms; avoid heavy parallax.

**Modal transitions.** Sheet slides from the edge it belongs to; dialog fades/scales in; exit faster.

**Expand/collapse.** Animate height only for short content; use content-aware techniques; don't jank with long lists.

**List transitions.** Animate insert/remove/move with FLIP-style techniques; keep duration minimal in long lists.

**Rules.**
- Transitions must not delay content availability.
- Interruptible: if the user acts mid-animation, finish gracefully rather than blocking.
- Respect reduced motion (see 9.11).

## 9.6 Micro-interactions

**Examples.** Button press depression, toggle knob, checkbox tick, chip selection, input focus ring, copy-to-clipboard confirmation, save checkmark.

**Rules.**
- Brief (≤ 200 ms) and precise.
- Provide feedback at the moment of action, not after a delay.
- On repeated, high-frequency actions, skip the animation.
- Pair with haptics on touch where the platform supports it (subtle impact for toggles, success notification for completion).
- Never animate essential text (e.g. error messages) in a way that delays readability (NN/g form-errors guidance).

## 9.7 Loading animations

**Choosing:**
- **< 1 s**: tiny indicator or none; keep the layout.
- **1–10 s**: skeleton or spinner, with context preserved.
- **> 10 s**: determinate progress, explanation, and ideally a way to continue working in the background.

**Skeleton screens.**
- Mirror the final layout's structure (same blocks, same approximate sizes).
- Use a subtle pulse/opacity animation, not an aggressive shimmer sweeping the screen.
- Don't show skeletons for content that loads instantly (flicker).
- Never lie: if data may fail, the skeleton must resolve into an error state too.
- Respect reduced motion (static placeholder).

**Rules.**
- Spinner = indeterminate; progress bar = determinate when progress is measurable.
- Show text for long waits ("Preparing your report…").
- Keep the rest of the page interactive where possible (Apple).

**Sources & confidence.** [Recommendation]; response-time thresholds are conventional (Part 08 §8.13).

## 9.8 State transitions

**Rules.**
- Changes in place (a value updating, a row status changing) should be noticeable but not disruptive: brief highlight or crossfade, not a full-screen animation.
- Number changes can animate but must remain readable throughout.
- Success/error state changes: colour + icon + text, with a short, calm transition; avoid shaking error fields (can be distracting and inaccessible).
- Optimistic updates need a visible reconciliation if the server rejects them.

## 9.9 Feedback animations

- Brief, precise, tied to the action (Apple).
- Haptic + visual where available.
- Never the only feedback channel, and never blocking.

## 9.10 Haptics

**Rules.**
- Use the platform's semantic haptics (success, warning, error, selection, impact light/medium/heavy) rather than arbitrary vibration.
- Pair with visual change; haptics supplement, never replace.
- Respect system haptic settings (iOS/Android expose them).
- Avoid haptics on every touch; they fatigue and drain battery.

**Sources & confidence.** [Recommendation] (Apple Playing haptics; Android haptics guidance).

## 9.11 Reduced motion

**Requirements.**
- Respect the OS/browser setting (`prefers-reduced-motion` on web; Reduce Motion on iOS; Remove animations on Android) [Standard: WCAG 2.3.3 Animation from Interactions, AAA; platform guidance treats it as expected].
- When reduced: replace movement with opacity changes, remove parallax, auto-playing background video and large sweeps; keep small, essential feedback.
- Never make motion the only way to convey information [Standard] (Apple).
- Provide in-app motion controls for essential motion (e.g. immersive content).
- Flash threshold: no more than three flashes per second for large areas [Standard: WCAG 2.3.1, Level A].

**Sources & confidence.** [Standard] for seizure safety; [Recommendation] for reduced-motion substitution (WCAG 2.3.3 is AAA, but platform and design-system guidance expects it).

## 9.12 Performance

**Rules.**
- Animate `transform` and `opacity` (GPU-friendly); avoid animating layout properties (`width`, `height`, `top`, `margin`).
- Target 60 fps on mid-range devices; test on the worst device you support, not just the laptop.
- Avoid jank from long JS tasks during animation; offload where the platform supports it (native driver in RN, compositor-friendly CSS).
- Use `will-change` sparingly and remove it after.
- Keep simultaneous animations to a minimum (one focal point).
- Cancel animations when elements leave the screen.

**Sources & confidence.** [Recommendation]; performance limits are [Research] from frame timing (16.7 ms per frame at 60 fps).

---

## Common mistakes

- Decorative animation on every element, competing for attention.
- Slow transitions the user must wait for.
- Animating layout properties, dropping frames.
- Ignoring reduced motion.
- Parallax/auto-play video with no off switch.
- Shimmer skeletons shown for milliseconds (flicker) or forever (lying).
- Exit animations slower than entrances.
- Motion conveying meaning with no static alternative.
- Haptics on every interaction.
- Direction-less transitions that break spatial continuity.
