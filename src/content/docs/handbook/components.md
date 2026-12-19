---
title: "Part 07 — Component Design"
description: "A component is a reusable unit of interface with a defined purpose, anatomy, behaviour and states."
sidebar:
  order: 7
---

## Preamble

A component is a reusable unit of interface with a defined purpose, anatomy, behaviour and states. This part covers the *method* of designing components; the per-component reference (purpose, usage, variants, specs for each control) lives in the Component & Pattern Encyclopedia (`04-component-pattern-encyclopedia.md`).

Two failure modes dominate component work: **solving a component problem with a new component** (when an existing one, or no component, would do), and **shipping a component that only handles the happy path** (no error, empty, loading, long-content, RTL or large-text states).

---

## 7.1 Anatomy

**Definition.** The internal parts of a component and the rules that bind them: container, label, icon (leading/trailing), helper text, state layer, indicator, actions.

**Rules.**
- Name the parts, their order and their optionality before styling.
- Text parts must survive translation (long German compounds), large text and truncation.
- Decide hit area separately from visual size: the whole row is tappable even if the affordance is a small icon.
- Icon meaning must not depend on colour alone; pair with a label or accessible name.
- Slots should be explicit (`leadingIcon`, `footer`) rather than unbounded nesting.

**Sources & confidence.** [Recommendation] across design systems (Material's component specs, Carbon's component anatomy, Polaris).

## 7.2 Variants and properties

**Definition.** The controlled axes along which a component changes: emphasis (primary/secondary/tertiary), size (sm/md/lg), tone (neutral/danger/success), state, and content slots.

**Rules.**
- Model variants on semantic axes, not enumerated combinations: `emphasis × size × tone`, not `bigRedButton`.
- Keep the combinatorics sane: every axis multiplies test cases. Three emphasis levels and two sizes are 6 combinations to verify.
- Choose the *minimum* set that covers real usage; delete unused variants.
- Same name, same role across components (`emphasis="primary"` means the same thing on buttons and chips).
- Document defaults and which combinations are invalid.

**Sources & confidence.** [Recommendation]; this is how mature token/API-driven systems (Material, Fluent 2, Atlassian, Carbon) structure component APIs.

## 7.3 States

Every interactive component needs, at minimum:

| State | Rule |
|---|---|
| Default | Rest state, meets contrast. |
| Hover | Pointer only; must never be the only way to discover an action. |
| Focus | Always visible for keyboard, distinct from selected, at least 3:1 against adjacent colours [Standard, WCAG 2.4.11]. |
| Pressed | Immediate, brief feedback. |
| Selected | Persistent, shows current choice; distinct from focus. |
| Disabled | Use sparingly; if used, keep text readable and explain *why* when it isn't obvious. Prefer read-only or inline validation. |
| Loading | Preserve layout, block double submission, keep an accessible name ("Saving…"). |
| Error | Message next to the element, not colour alone; icon plus text. |
| Read-only | Distinct from disabled: content is visible and copyable but not editable. |

**Rules.**
- States compose: selected + focused, hovered + selected. Never let one erase another.
- Transition states (enter/exit, loading → success) should be animated with restraint (Part 09).
- Define states for every theme (light/dark/high contrast).

**Sources & confidence.** [Standard] for focus/contrast; [Recommendation] for the state model (Atlassian and Material document it explicitly).

## 7.4 Choosing the right component

Decision rules that recur across systems:

- **Button vs link**: button for actions that change state; link for navigation to another page/URL. A link styled as a button is still a link and must behave like one.
- **Dialog vs sheet vs page**: dialog for short, focused decisions; bottom sheet for contextual actions on mobile; a page for anything long or reference-worthy.
- **Toast vs banner vs inline**: toast for transient, non-critical confirmation; banner for persistent page-level status; inline for field-specific problems.
- **Tabs vs segmented control**: tabs switch content views; segmented controls pick one value among a few.
- **Checkbox vs switch**: checkbox for multi-select or confirmation; switch for immediate on/off settings.
- **Accordion vs disclosure vs details**: same idea, different scope; avoid hiding critical information by default.
- **Tooltip**: supplementary, non-essential text only; never the only source of an error, label or action.

**Rule of thumb.** If the content needs to be found again, copied, or read by a screen reader, it must not live only in a tooltip or transient toast.

**Sources & confidence.** [Recommendation]/[Convention].

## 7.5 Accessibility per component

**Requirements.**
- Correct semantic role (native element first: `button`, `a`, `input`, `select`, `dialog`).
- Accessible name from a visible label where possible.
- Keyboard operability: every action reachable and operable, logical focus order, no keyboard traps [Standard, WCAG 2.1.1].
- Focus management on open/close of overlays: move focus in, return it to the trigger [Standard practice].
- State exposed to assistive tech (`aria-expanded`, `aria-selected`, `aria-checked`, `aria-invalid`), ideally handled by the design system.
- ARIA only when native semantics cannot do it; bad ARIA is worse than none.
- Test with a screen reader and keyboard, not just automated checks.

**Sources & confidence.** [Standard] (WCAG 2.2, WAI-ARIA Authoring Practices).

## 7.6 Platform differences

The same concept has different native expressions:

| Concept | iOS | Android | Web/desktop |
|---|---|---|---|
| Primary navigation | Tab bar | Navigation bar | Sidebar/top nav |
| Back | Navigation bar back / edge swipe | System back / predictive back | Browser back / breadcrumb |
| Picker | Wheel / menu / sheet | Dialog / dropdown | Select / combobox |
| Date | Inline calendar/wheel | Date picker dialog | Calendar popover / input |
| Destructive confirm | Action sheet | Alert dialog | Modal / undo |
| Switch | UISwitch | Material switch | Checkbox or toggle |

**Rule.** Match platform expectations for core controls; keep brand and content consistent. Don't ship an iOS-style segmented control on Android, or a Material FAB on iOS web apps used by Apple customers, without reason.

**Sources & confidence.** [Recommendation]; grounded in Apple HIG, Material, Fluent and Windows guidance.

## 7.7 Common implementation mistakes

- `div`/`span` with click handlers instead of native buttons/links.
- Nested interactive elements (button inside link, checkbox inside a clickable card).
- Icon-only buttons without an accessible name.
- Custom select/menu that drops keyboard and screen-reader support.
- Modal without a focus trap, with an invisible close, or that closes on accidental backdrop tap while losing data.
- Hover-only menus that vanish when the pointer moves.
- Disabled submit as the only error strategy.
- Placeholder used as the label.
- Fixed-height controls that clip at 200% text size.
- Toast as the only indication of an error.
- Missing empty/loading/error states.
- Motion-only feedback with no reduced-motion alternative.

## 7.8 Component lifecycle and governance

**Lifecycle.** Propose → alpha → beta → stable → deprecated → removed. Mature systems (Polaris, GOV.UK, Carbon, Atlassian) publish status per component and a contribution process.

**Rules.**
- A new component needs evidence: at least two real product use cases that existing components cannot serve.
- Document: purpose, when to use/not, anatomy, variants, states, accessibility, content, specs, code examples, changelog.
- Version semantically and announce breaking changes.
- Deprecate explicitly: mark, document the replacement, set a removal date, migrate consumers.
- Audit usage regularly; unused variants are debt.

**Sources & confidence.** [Recommendation]; see GOV.UK's component lifecycle statuses and Carbon's contribution checklist as concrete models.
