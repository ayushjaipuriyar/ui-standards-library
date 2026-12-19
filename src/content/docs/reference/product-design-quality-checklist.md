---
title: "Document 8 — Product Design Quality Checklist"
description: "A review checklist for shipping a screen, flow or feature."
sidebar:
  order: 8
---

A review checklist for shipping a screen, flow or feature. Items marked **⛔** are blocking: accessibility, data loss, security or legal failures. Everything else is quality debt if unchecked.

Use it in review, not only at the end: the earlier a box fails, the cheaper it is.

---

## 1. Product and research

- [ ] The user problem and the target user are written down.
- [ ] The decision this design supports is explicit; research was chosen to inform it.
- [ ] Findings are based on observed behaviour, not only stated preference.
- [ ] Edge-case users are considered (first-time, power, disabled, low bandwidth, low literacy, non-native language).
- [ ] Success metrics are defined (task success, time, error rate, retention), not just "ships".
- [ ] Assumptions are listed and the riskiest ones tested.

## 2. Information architecture and navigation

- [ ] The screen has a stated place in the hierarchy; the user can answer "where am I?".
- [ ] The structure matches the user's mental model and vocabulary.
- [ ] Every view is reachable, and back returns to where the user came from with state preserved.
- [ ] Deep links / URLs cover meaningful states (web), and the browser back button works.
- [ ] Top-level destinations are limited and labelled.
- [ ] No dead ends: every screen has a way forward or back.
- [ ] Search is available where content volume warrants it.

## 3. Visual design

- [ ] One clear focal point; hierarchy survives greyscale and squinting.
- [ ] At most ~3–4 hierarchy levels; every element has a rank.
- [ ] Alignment edges are consistent; nothing is off by a few pixels unintentionally.
- [ ] Grouping uses spacing before borders; unrelated items are separated.
- [ ] Spacing comes from the scale; no magic numbers.
- [ ] Density matches the task and the audience.
- [ ] Icons are consistent in style and weight; they have labels or accessible names.
- [ ] No decorative element competes with content.

## 4. Typography

- [ ] Type scale is limited and semantic; sizes match roles.
- [ ] Body text ≥ 16 px on mobile; line length ~45–75 characters.
- [ ] Line height appropriate (body ~1.4–1.6; headings tighter).
- [ ] Headings use real heading semantics and descend without skipping.
- [ ] Text contrast passes (4.5:1 normal, 3:1 large) in every theme.
- [ ] Layout survives 200% text and the OS's largest text setting.
- [ ] No critical text truncated; long words/locales tested.
- [ ] No text baked into images.

## 5. Colour and theming

- [ ] Colours are semantic tokens, not raw values.
- [ ] Meaning is never conveyed by colour alone (icon/text/shape added).
- [ ] Light, dark and high-contrast themes all pass contrast.
- [ ] State colours are used only for state, consistently.
- [ ] Focus indicator is visible and distinct (≥ 3:1 against adjacent colours).
- [ ] Chart and data colours are distinguishable, colour-blind-safe, and labelled.
- [ ] Brand colour tested in every role it occupies.

## 6. Layout and responsiveness

- [ ] Works at 320 px width and at ultra-wide; content width constrained for reading.
- [ ] Breakpoints chosen from content behaviour, not device names.
- [ ] Safe areas respected (notch, home indicator, system bars).
- [ ] Keyboard/IME does not cover inputs or actions.
- [ ] Orientation, split-screen, foldable posture and window resizing handled.
- [ ] No nested scroll containers; horizontal scroll only where intended.
- [ ] Sticky elements earn their space.
- [ ] Density and layout tested with long, short, and empty content.

## 7. Components and states

- [ ] Every interactive element has default, hover (where applicable), focus, pressed, selected, disabled, loading and error states where relevant.
- [ ] States compose correctly (selected + focused).
- [ ] Disabled states are readable and explained, or replaced by read-only/validation.
- [ ] Empty, loading, partial, error and long-content states are designed for every list, table and panel.
- [ ] Components are used as documented; deviations are justified.
- [ ] No nested interactive elements; native semantics used.
- [ ] Hit areas ≥ 44×44 pt iOS / 48×48 dp Android / 24×24 CSS px minimum on web.

## 8. Interaction and feedback

- [ ] Every action has visible feedback within ~100 ms.
- [ ] Long operations show progress, can be cancelled, and explain themselves.
- [ ] Buttons are labelled with verbs and match their outcomes.
- [ ] Loading does not block unrelated work where avoidable.
- [ ] Optimistic updates reconcile visibly on failure.
- [ ] No double-submit or double-charge possible (idempotency).
- [ ] Destructive actions are confirmed or undoable; the confirm names the object and consequence.
- [ ] Gestures have non-gesture alternatives.
- [ ] Context menus are consistent across triggers (right-click, long-press, kebab).

## 9. Motion

- [ ] Motion is purposeful and brief; none is required to understand content.
- [ ] Reduced-motion setting is respected (movement replaced by fades).
- [ ] No flashes above three per second; autoplaying motion can be paused.
- [ ] Exits are faster than entrances; frequent interactions are near-instant.
- [ ] Animations are interruptible and don't block input.
- [ ] Performance is smooth on a low-end device (60 fps target).

## 10. Forms and validation

- [ ] Every field has a persistent visible label (no placeholder-as-label).
- [ ] Required vs optional is marked consistently across the product.
- [ ] Only necessary fields are requested; sensitive fields are justified.
- [ ] Autocomplete attributes are set for known purposes.
- [ ] Paste is not blocked; `maxlength` avoided or explained.
- [ ] Appropriate input types/inputmode used (not `type=number` for phone numbers).
- [ ] Validation timing is deliberate and documented (submit vs blur).
- [ ] Errors: inline, specific, plain-language, non-blaming, with a fix; summary for long forms.
- [ ] Entered values are preserved on error.
- [ ] Server-side validation exists; HTML5 validation is not the only layer.
- [ ] Long forms: progress, save/resume, review step.
- [ ] Timeouts warn and can be extended (WCAG 2.2.1).

## 11. Content and UX writing

- [ ] Voice consistent; tone appropriate to context (especially errors).
- [ ] Terminology consistent with the rest of the product and with users' words.
- [ ] Button and link text descriptive out of context.
- [ ] Error messages say what happened, why, and what to do.
- [ ] Empty states explain and offer the next action.
- [ ] Success messages only for significant actions, and say what happens next.
- [ ] No marketing tone in errors or legal moments; no humour that could fail in translation.
- [ ] Sentence case conventions documented; punctuation consistent.
- [ ] Strings externalised, no concatenation, translator context provided.
- [ ] Reading level appropriate; jargon defined.

## 12. Accessibility (blocking)

- [ ] **⛔** Keyboard-only operation of the whole flow; logical focus order; no traps.
- [ ] **⛔** Focus visible on every interactive element, including after navigation and in overlays.
- [ ] **⛔** Overlays move focus in and return it to the trigger; Escape works.
- [ ] **⛔** All images/media have text alternatives; icons-only buttons have accessible names.
- [ ] **⛔** Headings/landmarks structured semantically; one h1; no skipped levels.
- [ ] **⛔** Contrast passes for text, components, states and focus in all themes.
- [ ] **⛔** Information is never conveyed by colour alone.
- [ ] **⛔** 200% text zoom and 320 px reflow without loss; text-spacing overrides survive.
- [ ] **⛔** Captions/transcripts for meaningful audio and video.
- [ ] **⛔** No seizure-inducing flashes; reduced motion respected.
- [ ] Screen reader tested on at least one mobile and one desktop platform, end to end.
- [ ] Custom widgets follow a documented ARIA pattern (name, role, value, state).
- [ ] Live regions used sparingly and correctly.
- [ ] Touch target minimums met; drag has an alternative.
- [ ] Automated scan run (axe/Lighthouse) and **not** treated as complete.
- [ ] Tested with people with disabilities where possible.
- [ ] Accessibility statement / known issues documented, with a contact route where required by law.

## 13. Mobile and platform conventions

- [ ] Native navigation patterns used (tab bar / bottom nav / drawer / sidebar by size class).
- [ ] System back (Android) and swipe-back (iOS) work as expected.
- [ ] Edge-to-edge handled with proper insets (Android).
- [ ] Platform-native controls for core interactions; no foreign idioms without reason.
- [ ] Permissions requested just in time, with purpose text and a denied-state path.
- [ ] Notifications: permission timing, channels/categories, deep links, user controls.
- [ ] Haptics used subtly and semantically.
- [ ] App icon, launch experience and system integration (widgets, share, files) considered.
- [ ] Offline and poor-network behaviour designed (queues, retries, conflicts).

## 14. Performance

- [ ] Measured on a low-end device and a slow network, not just the developer machine.
- [ ] Initial load shows something useful quickly (no blank screen).
- [ ] Images sized and lazy-loaded; skeletons match final layout.
- [ ] Long lists virtualised; animations GPU-friendly.
- [ ] Offline state indicated; no silent data loss.
- [ ] Every network call has timeout, retry and error handling.

## 15. Security and privacy

- [ ] Data collected is the minimum needed, explained where asked.
- [ ] Permission requests are contextual, with purpose strings.
- [ ] Sensitive data is not logged, shown unexpectedly, or left in caches/screenshots where it matters.
- [ ] Destructive and irreversible operations are protected.
- [ ] Authentication sessions expire safely and preserve work.
- [ ] Sharing/permissions defaults are least-privilege and visible.
- [ ] User consent is explicit where required; privacy policy linked.
- [ ] Clipboard/screenshot of sensitive data considered.

## 16. Design system and implementation

- [ ] Library components and tokens used; every deviation is justified and tracked.
- [ ] Token names are semantic; no hardcoded colours/spacing.
- [ ] Figma and code stay in parity (variants, states, names).
- [ ] Responsive behaviour implemented as designed, not only at one breakpoint.
- [ ] Dark theme implemented, not inverted.
- [ ] RTL/localisation tested (layout mirrors except media/logos/digits).
- [ ] Component documentation updated if a new variant/behaviour was added.
- [ ] Visual regression and accessibility tests cover the change where infrastructure exists.

## 17. Data display

- [ ] Chart type matches the data question (trend, comparison, distribution, part-to-whole).
- [ ] Axes labelled with units; scales honest (no truncated axis for bar charts).
- [ ] Legends avoided in favour of direct labels where possible; palette accessible.
- [ ] Tables: headers, sorting, alignment, empty/loading/error, responsive strategy, accessible semantics.
- [ ] Numbers formatted per locale; precision appropriate.
- [ ] "Updated at" shown where data is live.
- [ ] Drill-down and export available for dense data.

## 18. Internationalisation

- [ ] No text in images; all strings externalised.
- [ ] Layout tolerates 30–40% expansion.
- [ ] RTL mirrors layout but not media/logos/digits.
- [ ] Dates, numbers, currency, names and addresses are locale-aware.
- [ ] Pluralisation handled properly (ICU messages).
- [ ] Font covers target scripts; fallback tested.

## 19. Error handling and recovery

- [ ] Every failure mode has a message, a next step and a retry where sensible.
- [ ] Partial failures (batch operations) show per-item status.
- [ ] User input survives failures.
- [ ] Network errors distinguish offline, timeout, server and permission.
- [ ] Support route available for unrecoverable errors; error reference shown, not a stack trace.

## 20. Final QA

- [ ] Reviewed against the original problem and success metrics.
- [ ] Tested by someone who did not design it.
- [ ] All states reviewed in both themes, largest text, screen reader and keyboard.
- [ ] Content proofread (spelling, tone, truncation).
- [ ] Analytics events defined and verified.
- [ ] Rollout/feature-flag and rollback plan exist.
- [ ] Known limitations documented.

---

## Scoring suggestion

Blockers (⛔) must be zero before release. For the rest, count unchecked items per section; above ~10% unchecked in accessibility, content or interaction sections is a release conversation, not a release.
