---
title: "Part 10 — Accessibility and Inclusive Design"
description: "Accessibility is not a feature or a final checklist: it is a quality of the whole product that determines whether people with disabilities can use it."
sidebar:
  order: 10
---

## Preamble

Accessibility is not a feature or a final checklist: it is a quality of the whole product that determines whether people with disabilities can use it. This part separates **mandatory requirements** (conformance) from **recommended practice** (going beyond the minimum), because the two are often conflated and the minimum is often lower than good design.

The primary reference is WCAG 2.2. Design-system guidance (Apple, Google, Microsoft, IBM, Atlassian, GOV.UK, Shopify) implements or exceeds it.

---

## 10.1 WCAG: structure and conformance

**The four principles (POUR):**
- **Perceivable**: information must be presentable in ways all users can perceive (contrast, text alternatives, captions).
- **Operable**: interface components must be operable (keyboard, enough time, no seizures, navigable).
- **Understandable**: information and operation must be understandable (readable, predictable, input assistance).
- **Robust**: content must work with assistive technologies (parsing, name/role/value).

**Conformance levels.** A (minimum), AA (standard target, legally referenced by many regulations), AAA (enhanced, often impractical globally). Level is per success criterion, and conformance is claimed for a whole page/process, not a component.

**Common AA requirements to memorise:**

| SC | Requirement |
|---|---|
| 1.1.1 | Non-text content has a text alternative |
| 1.3.1 | Meaningful structure is programmatically determinable |
| 1.3.5 | Identify input purpose (autocomplete) |
| 1.4.1 | Colour is not the only means of conveying information |
| 1.4.3 | Contrast 4.5:1 text, 3:1 large text |
| 1.4.4 | Resize text to 200% |
| 1.4.10 | Reflow at 320 px |
| 1.4.11 | Non-text contrast 3:1 |
| 1.4.12 | Text spacing overrides don't break content |
| 1.4.13 | Content on hover/focus is dismissible, hoverable, persistent |
| 2.1.1 | All functionality keyboard operable |
| 2.1.2 | No keyboard trap |
| 2.2.1 | Adjustable time limits |
| 2.2.2 | Pause, stop, hide moving content |
| 2.3.1 | Three flashes or below threshold (A) |
| 2.4.3 | Logical focus order |
| 2.4.6 | Descriptive headings and labels |
| 2.4.7 | Focus visible |
| 2.4.11 | Focus not obscured (AA, 2.2) |
| 2.5.3 | Label in name |
| 2.5.7 | Dragging movements have a single-pointer alternative (AA, 2.2) |
| 2.5.8 | Target size 24×24 CSS px minimum (AA, 2.2) |
| 3.2.4 | Consistent identification |
| 3.3.1 | Error identification in text |
| 3.3.2 | Labels or instructions |
| 3.3.3 | Error suggestion |
| 3.3.4 | Error prevention for legal/financial/data (reversible, checked, confirmed) |
| 4.1.2 | Name, role, value for custom components |

**Sources & confidence.** WCAG 2.2 (W3C) [Standard]. The table is a study aid, not a substitute for the specification.

## 10.2 Semantic structure

**Rules.**
- Use native HTML elements and platform semantic APIs first: headings, lists, landmarks (`header`, `nav`, `main`, `footer`), `button`, `a`, `label`, `select`.
- One main landmark and one h1 per page; headings in order, no skipped levels for styling.
- Every form control has a programmatically associated label; every image a text alternative; every table proper headers.
- Structure must be programmatically determinable, not just visually implied (WCAG 1.3.1).
- On mobile, use native views with accessibility roles rather than fake controls; on React Native, `accessible`, `accessibilityRole`, `accessibilityLabel` map to the platform.

**Sources & confidence.** [Standard]; implemented via platform guidelines.

## 10.3 Screen readers

**The tools.** VoiceOver (iOS/macOS), TalkBack (Android), NVDA/JAWS (Windows), Orca (Linux).

**What screen-reader users need:**
- Accessible **name** (what it is), **role** (what kind of thing), **value/state** (current), and **hint/description** (extra help, used sparingly).
- Logical reading and focus order.
- Announcements for dynamic changes (live regions), used sparingly so they aren't overwhelming.
- Grouped related content (fieldsets, lists, tables with headers).
- No redundant or verbose announcements.

**Testing protocol.**
- Keyboard-only pass first.
- Screen reader pass on the target platform (at minimum one mobile and one desktop).
- Test with the screen reader's own navigation modes (headings, landmarks, rotor).
- Test forms end to end, including errors.
- Verify custom widgets against the WAI-ARIA Authoring Practices pattern.

**Sources & confidence.** [Standard]/[Recommendation]; the "name, role, value" model is WCAG 4.1.2.

## 10.4 Keyboard navigation and focus

**Rules.**
- Every interactive element reachable and operable by keyboard (WCAG 2.1.1).
- Focus order follows visual/logical order (2.4.3).
- Focus indicator visible and high contrast, never removed (2.4.7, 2.4.11).
- No traps (2.1.2), except intentional ones in modals that can be escaped.
- Skip links to main content on long pages.
- Shortcuts: single-character shortcuts must be remappable, or active only on focus, or disableable (2.1.4, A).
- Manage focus on route change and on overlay open/close: move to the new content's heading or first field, and return to the trigger on close.
- Support standard keys: Tab/Shift+Tab, Enter/Space, Escape, arrows within composite widgets.

**Sources & confidence.** [Standard].

## 10.5 Contrast and colour

**Requirements.**
- Text: 4.5:1 (normal), 3:1 (large ≥ 24 px, or ≥ 19 px bold) (1.4.3).
- UI components, states and graphical objects needed to understand content: 3:1 (1.4.11).
- Focus indicator: 3:1 against adjacent colours (2.2 focus criteria).
- Never colour alone (1.4.1): add text, icon, pattern, shape, position.

**Practice.**
- Check all states, both themes, disabled and placeholder text.
- Simulate colour-vision deficiencies.
- Support forced-colours/high-contrast mode: don't remove system colours, don't rely on background images.

**Sources & confidence.** [Standard].

## 10.6 Touch targets and motor accessibility

**Requirements.**
- WCAG 2.2 AA: target size 24×24 CSS px minimum, or sufficient spacing (2.5.8).
- Platform guidance is higher: 44×44 pt iOS, 48×48 dp Android, 44×44 Fluent web.
- All functionality available via keyboard (2.1.1); pointer gestures have single-pointer alternatives (2.5.1); dragging has a non-drag alternative (2.5.7).
- Avoid path-dependent gestures (complex paths) without alternatives.
- Respect `prefers-reduced-motion`; avoid time limits or allow extension.

**Sources & confidence.** [Standard] + platform [Recommendation].

## 10.7 Text scaling and reflow

- 200% zoom without loss of content/function (1.4.4).
- Reflow at 320 CSS px equivalent (1.4.10).
- Text spacing overrides: line-height 1.5×, paragraph spacing 2×, letter spacing 0.12em, word spacing 0.16em (1.4.12).
- Support OS-level text scaling (iOS Dynamic Type, Android font scale, Windows text size) without clipping.
- Don't use `maximum-scale=1`/`user-scalable=no` on web.

**Sources & confidence.** [Standard].

## 10.8 Motion, flashing and seizure safety

- No content flashes more than three times per second above the general flash threshold (2.3.1, A).
- Pause/stop/hide for auto-playing motion (2.2.2).
- Respect reduced motion (2.3.3 AAA, but platform expectation).
- Parallax, auto-scrolling carousels and background video need controls.

**Sources & confidence.** [Standard].

## 10.9 Cognitive accessibility

**Practice.**
- Plain language, short sentences, one idea per paragraph; define jargon.
- Consistent navigation and identification across pages (3.2.3, 3.2.4).
- No unexpected context changes on focus or input (3.2.1, 3.2.2).
- Error prevention and recovery: keep entered data, explain errors, suggest fixes.
- Adjustable time limits (2.2.1), save-and-resume for long tasks.
- Reduce memory burden: recognition over recall, visible context, autofill.
- Avoid distraction: control autoplay, notifications, moving content.
- Reading level target ~12–14 years (Atlassian guidance), not a WCAG requirement.
- Use icons + text, not icons alone.
- Provide help consistently.

**Sources & confidence.** [Standard] for the WCAG criteria; [Recommendation] for the broader practices (COGA guidance from W3C).

## 10.10 Hearing accessibility

- Captions for all pre-recorded video with audio (1.2.2, A) and audio description or full text alternative for video (1.2.3/1.2.5).
- Transcripts as an addition, not a replacement for captions.
- Don't rely on audio alone for feedback or alerts: provide visual equivalents.
- Live audio needs live captions where required (1.2.4, AA).

**Sources & confidence.** [Standard].

## 10.11 Inclusive language and internationalisation

**Inclusive language.**
- Address people directly (you/your), avoid "the user" (Apple).
- Avoid gendered terms, stereotypes and culture-specific assumptions.
- Use people-first or identity-first language according to community preference; avoid euphemisms.
- Don't encode ability assumptions ("just click", "see the image below").

**Internationalisation.**
- Design for text expansion (often 30–40% longer in translation) and vertical text where relevant.
- Support RTL: mirror layout and navigation, but not media, logos or universal icons; never reverse digits (Apple).
- Use locale-aware formats for dates, numbers, currency, addresses, names (never assume first/last name structure).
- Avoid text in images.
- Externalise all strings; concatenation breaks grammar in other languages.
- Use Unicode properly; test with CJK, Arabic, Hebrew, Hindi, emoji.

**Sources & confidence.** [Recommendation]; RTL specifics [Recommendation] from Apple HIG; WCAG 3.1 (language of page/parts) [Standard].

## 10.12 Mandatory vs recommended: a practical split

| Mandatory (WCAG AA / platform) | Recommended beyond the minimum |
|---|---|
| Contrast ratios, keyboard access, labels, alt text, captions, error identification, focus visible, reflow, target size 24 px | 44–48 px targets, plain language, reduced motion, captions on live events, reading level, consistent help, accessible authentication, testing with disabled users |
| Semantic HTML/roles | Rich screen-reader hints, landmark optimisation |
| No seizure-inducing flashes | Full motion opt-out |

## 10.13 Testing protocol

1. **Automated**: axe/Lighthouse/Accessibility Insights. Catches roughly a third of issues; zero false "all clear".
2. **Keyboard**: unplug the mouse, traverse the whole flow.
3. **Zoom/reflow**: 200%, 320 px, text spacing overrides.
4. **Screen reader**: VoiceOver/TalkBack/NVDA on real flows.
5. **Contrast/colour-blind simulation**: all states, both themes.
6. **Motion**: reduced-motion setting.
7. **User testing**: with people with disabilities, including assistive-technology users. This is the only way to find experience-level failures.
8. **Document**: accessibility statement (GOV.UK model), known issues, contact route.

**Sources & confidence.** [Recommendation]; automated-tool coverage is a well-documented limitation [Research].

---

## Common mistakes

- Treating automated checks as complete testing.
- Missing labels on icon-only buttons.
- Removing focus outlines for aesthetics.
- Colour-only status indicators.
- Custom widgets without roles/states.
- Dialogs that don't trap or return focus.
- Placeholder-as-label.
- No captions or alt text.
- Testing only the happy path with a screen reader.
- Assuming "built with an accessible design system" = accessible product (GOV.UK states the opposite).
