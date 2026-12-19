---
title: "Part 14 — Design Systems and Design Operations"
description: "A design system is the shared language that lets many teams produce consistent products without coordinating every decision."
sidebar:
  order: 14
---

## Preamble

A design system is the shared language that lets many teams produce consistent products without coordinating every decision. It is simultaneously a **product** (used by designers and engineers), a **library** (tokens, components), a **documentation set** and an **organisation** (governance, support, contribution).

The surveyed systems show three archetypes: single-owner platform systems (Apple, Google, Microsoft), enterprise multi-product systems (Atlassian, Carbon, Fluent), and commerce/service systems (Polaris, GOV.UK). Mailchimp contributes the content-style angle; NN/g contributes the research critique.

---

## 14.1 Anatomy of a design system

| Layer | Content | Example |
|---|---|---|
| Principles | Decision heuristics, brand values | "Do less" (GOV.UK style) |
| Foundations | Colour, type, spacing, grid, icons, motion, elevation | Carbon foundations |
| Tokens | Named decisions (primitive → semantic → component) | `color.text.primary` |
| Components | Controls with anatomy, variants, states | Atlassian Button |
| Patterns | Recurring compositions and flows | GOV.UK question pages |
| Content | Voice, tone, terminology, error guidance | Mailchimp style guide |
| Documentation | Usage, do/don't, accessibility, code | Polaris docs |
| Tooling | Figma libraries, code packages, linters, Storybook | Atlassian tooling |
| People/process | Team, contribution, support, release | Carbon contribution model |

## 14.2 Design tokens

**Definitions.** Primitive (raw values: `blue-500`), semantic (`action-primary`), component (`button-primary-bg`).

**Rules.**
- UI code references semantic or component tokens, never primitives.
- Tokens are the theming mechanism: light/dark/high-contrast/brand change values, roles stay.
- Name by role, not value (`text-danger`, not `red-text`).
- Keep a single source of truth (JSON or platform package) and generate for each platform (CSS variables, iOS, Android, Compose, React Native).
- Version tokens; breaking renames are breaking changes.
- Document each token's intended use and contrast pairings.
- Validate contrast at token-pair level, not per token in isolation.

**Models:** Material (reference/system/component), Fluent (global/alias), Carbon (theme values over stable roles), Atlassian (foundations → semantic).

## 14.3 Component libraries

**Rules.**
- One API per component across platforms where possible; behaviour differs natively but names stay consistent.
- Design and code stay in parity: same variants, same states, same tokens.
- Accessibility is built in and tested, not left to consumers.
- Components are composable (slots, children) without encouraging arbitrary nesting.
- Every component documents: purpose, when to use/not, anatomy, variants, states, accessibility, content guidance, code examples, changelog.
- Prefer headless behaviour + styled layer where multiple brands exist.
- Semver releases, deprecation policy, migration guides.
- Visual regression tests and accessibility tests in CI.

## 14.4 Pattern and content libraries

- Patterns document composition: which component in which flow, with real copy.
- Content standards (voice, word list, error templates) live in the same system as components; GOV.UK and Mailchimp are content-led examples.
- Pattern pages should show an end-to-end example, not just a control.
- Patterns need the same deprecation lifecycle as components.

## 14.5 Documentation

**Every page should answer:** what is it, when to use it, when not, how it looks (all states), how it behaves, how it is accessed, what to write, how to build it, and what changed.

**Practices.**
- Do/don't examples with the same context so the difference is clear.
- Live code examples, copyable.
- Accessibility section with keyboard, screen reader, and contrast requirements.
- Content section with real strings.
- Changelog and status (alpha/beta/stable/deprecated).
- Search and good IA; documentation is a product too.
- Versioned docs for breaking changes.

## 14.6 Naming conventions

- Clear, unambiguous, consistent; use the same noun for the same thing across tokens, components and docs.
- Avoid internal codenames and brand names in primitives.
- Descriptive over clever (`inline-message` not `banner-v2`).
- Semantic names for roles; numeric scales for raw values.
- Deprecate old names explicitly with aliases.

## 14.7 Variants and component properties (Figma)

- Model on semantic axes (`variant`, `size`, `state`, `tone`) matching the code API.
- Use component properties for content slots and booleans (`has icon`), variants for mutually exclusive states.
- Avoid combinatorial explosion: split nested components instead of one mega-component.
- Keep names identical between Figma and code.
- Publish libraries with changelogs; consumers pin versions.

## 14.8 Theming

- Themes remap semantic tokens; components never branch on theme.
- Support at least light, dark and high contrast; brand themes as a layer.
- Check contrast in every theme; dark mode is not inversion.
- Provide a theme API and document which tokens are themeable.
- Test with real content and data visualisation palettes, not just UI chrome.

## 14.9 Versioning and release

- Semantic versioning: breaking = major; additive = minor; fixes = patch.
- Deprecation: mark, document replacement, announce, set a removal date, migrate.
- Release notes in human language.
- Migration guides and codemods for major changes.
- Align design library versions with code package versions.

## 14.10 Governance

**Models.**
- **Centralised**: a core team owns everything. Consistent, can bottleneck.
- **Federated**: product teams contribute, a core reviews. Scales, risks drift.
- **Hybrid** (common): central team owns foundations and core components; contributions via RFC with review.

**Practices.**
- Publish decision-making (RFCs, decision records).
- A contribution process with criteria, review and ownership transfer.
- A support channel and response expectations.
- Metrics for adoption, not just downloads.
- Review exceptions: track who deviates and why; frequent exceptions signal a missing feature.

## 14.11 Contribution models

- Intake form/problem statement → triage → design → build → review → release.
- Contribution criteria: multiple product use cases, accessibility, documentation, tests, maintenance owner (see Carbon's component checklist).
- Recognise contributors; keep the process light enough to be used.

## 14.12 Design QA and handoff

- Design-to-code parity checks against the library, not against a screenshot alone.
- Token usage enforced by linting, not by convention.
- Redlines are obsolete where tokens and components are shared; specs focus on behaviour and edge cases.
- Handoff includes: states, error/empty/loading, content, focus order, motion, breakpoints, dark theme, accessibility notes.
- Review builds on real devices, with real content.
- Visual regression and accessibility checks in CI.

## 14.13 Adoption and consistency

- Measure: percentage of screens using library components, token coverage, number of one-off styles, exception count, time from design to production.
- Publish adoption dashboards; make the right way the easy way.
- Provide migration tooling.
- Consistency is not uniformity: brand and marketing layers may differ while product foundations stay shared (Atlassian's Charlie Sans vs Atlassian Sans; Apple's platform-specific HIG).
- Cross-product consistency is achieved through shared tokens, shared content standards and shared accessibility requirements, not through identical screens.

## 14.14 Maturity model

| Level | Characteristics |
|---|---|
| 0 Ad hoc | No shared assets; each team invents. |
| 1 Styles | Colour/type documented, inconsistent code. |
| 2 Components | Library exists, partial adoption, no governance. |
| 3 Tokened system | Tokens, documented components, contribution process, versioning. |
| 4 Multi-brand platform | Themes, multi-platform, measured adoption, mature governance. |

Most organisations sit between 1 and 3; the jump to 3 is governance, not more components.

## Common failures

- A component library with no documentation or maintenance.
- Tokens that exist in Figma but not in code (or vice versa).
- Governance that blocks contributions without providing support.
- Over-designing for hypothetical products instead of real needs.
- Dark mode/theme as an afterthought.
- Accessibility retrofitted.
- Adoption measured by downloads rather than usage.
- One team owning everything forever, becoming a bottleneck.
- Brand and product styles mixed without a clear layer boundary.
