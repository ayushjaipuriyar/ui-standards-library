---
title: "Document 7 — Design Systems Handbook"
description: "A practical playbook for building, running and scaling a design system."
sidebar:
  order: 7
---

A practical playbook for building, running and scaling a design system. Part 14 of the Master Handbook covers the concepts; this document is the operating manual.

Sources informing it: the documented practices of Atlassian, Carbon, Polaris, GOV.UK, Material, Fluent and Apple HIG, plus general design-ops practice. Statements about specific systems are grounded in their organisation docs; general process advice is [Interpretation].

---

## 1. Assess the starting point

Before building anything:

- **Inventory.** List every colour, type size, spacing value, component instance and one-off pattern across your products. Tools: Figma library audit, CSS grep, component usage analytics.
- **Cluster.** Group duplicates ("12 shades of grey", "7 button styles that are the same button").
- **Interview consumers.** Designers and engineers: what slows them down, what they avoid, what they rebuild.
- **Measure the baseline.** Adoption %, number of unique styles, time to ship a standard screen, accessibility defects.
- **Decide the scope.** A content style guide, a token set, a component library and a governance model are separate deliverables; pick what solves the actual problem.

**Output:** a one-page problem statement and baseline metrics.

## 2. Plan the system

- **Team model.** Who owns it, who contributes, who supports. Minimum viable: one designer + one engineer + a product owner, even part-time.
- **Users.** Internal designers, engineers, content designers, PMs, external partners.
- **Success metrics.** Adoption, coverage, drift (one-off styles), velocity, satisfaction, accessibility pass rate.
- **Principles.** 3–5 decision heuristics, each falsifiable against a screen (e.g. "accessible by default", "content is part of the component"). Avoid slogans.
- **Roadmap.** Foundations → core components → docs → governance → adoption. Ship something usable early.

## 3. Build foundations (tokens)

**Layers.**
1. Primitive: `blue-500`, `gray-100`, `space-200`, `font-size-300`.
2. Semantic: `text-primary`, `surface-raised`, `action-primary`, `focus-ring`, `danger`.
3. Component (optional): `button-primary-label`.

**Naming.**
- Role first, context second: `color.text.subtle`, `space.inline.md`, `radius.container.lg`.
- No brand or product names in primitives.
- No values in semantic names (`primary-button-blue` is wrong; `action.primary` is right).
- Stable names: a rename is a breaking change.

**Pipeline.**
- One source of truth (JSON/YAML or the token package).
- Transforms for each target: CSS variables, Tailwind config, iOS, Android/Compose, React Native.
- Validate contrast pairs automatically in CI.
- Doc site renders the token table with usage and pairings.

**Themes.**
- Semantic layer is the theme switch (`light`, `dark`, `high-contrast`, brands).
- Components never branch on theme.
- Test every theme's pairs, including data-viz palettes.

## 4. Build components

**Selection criteria.** A component earns a place when: at least two products need it, the pattern is stable (not experimental), and accessibility/behaviour is non-trivial enough to centralise. Prefer patterns (composition of existing components) over new components.

**API design.**
- Props/slots map to semantic axes: `emphasis`, `size`, `tone`, `isLoading`, `leadingIcon`.
- Defaults are the common case; invalid combinations are impossible or documented.
- Children/content is a slot, not a string prop, where composition is needed.
- Escape hatches are explicit (`className` should not be the primary customisation route).

**Accessibility.**
- Native semantics first.
- Keyboard, focus, screen-reader announcements designed and tested.
- ARIA only when native can't do it, following a documented pattern.
- Automated + manual tests in CI and in review.

**Definition of done (per component).**
- [ ] Purpose and when to use / not use
- [ ] Anatomy and variants documented
- [ ] All states designed in all themes
- [ ] Keyboard and screen-reader behaviour specified
- [ ] Content guidance and example strings
- [ ] Responsive and long-content behaviour
- [ ] Code with tests (unit, visual regression, accessibility)
- [ ] Figma component matching the code API
- [ ] Changelog entry and version

## 5. Figma library structure

- One file per layer (foundations, components, patterns) or one well-organised library; avoid a single unmaintainable mega-file.
- Page per category; component naming identical to code (`Button/Primary/Medium` or `Button` with properties).
- Use component properties for content and booleans; variants only for true alternatives.
- Publish with version notes; consumers pin or update deliberately.
- Keep deprecated components visible but marked, with the replacement named.

## 6. Documentation site

**Page template.** Title/status → what it is → when to use → when not → examples (all states) → behaviour → accessibility → content → anatomy/specs → code → changelog.

**Rules.**
- Do/don't examples must share context so the difference is legible.
- Every example should be copyable code or a linked Figma frame.
- Search must work; the doc site is a product with its own IA.
- Show real content, not lorem ipsum, for key examples.
- Link to platform guidance where behaviour differs.
- Version the docs with the library.

## 7. Contribution and governance

**Intake.** A form/template: problem, products affected, evidence, proposed solution, who maintains it.

**Triage.** Criteria: multiple use cases, stability, accessibility, alignment with principles, maintenance owner. Reject with a reason; suggest patterns or local solutions.

**RFC.** For substantial changes: proposal, alternatives, impact, migration, decision record (ADR).

**Contribution route.** Product team builds with support from the core team → review → core team owns maintenance, or the product team owns it with a service-level agreement.

**Support.** Channel, office hours, response expectations, issue templates, deprecation notices.

**Governance bodies.** A core maintainers' group with decision authority; a broader working group for input. Document who decides.

**Metrics.** Adoption per product, requests fulfilled, time to resolve, exception count. Review quarterly.

## 8. Release management

- Semver: major (breaking), minor (additive), patch (fix).
- Changelogs in human language, per package.
- Deprecation: announce → mark → document replacement → set removal date → migrate → remove.
- Codemods for renames and API changes where feasible.
- Align Figma releases with code releases; note the pairing in the changelog.
- Communicate through release notes, a channel post, and the doc site.

## 9. Adoption

- Make the right path the easiest: templates, starter kits, linting that enforces tokens, codemods.
- Onboard new teams with a short workshop and a "how to use this system" guide.
- Champions in product teams; feedback loops back to the core.
- Track exceptions: a spreadsheet of one-offs and reasons. Frequent exceptions = missing feature.
- Celebrate migrations; make adoption visible.
- Measure drift, not just downloads.

## 10. Multi-brand and multi-platform architecture

- **Brand layer** on top of shared foundations: brand colours/type as theme overrides, not forks of the system.
- **Platform layer**: semantic tokens map to platform values; components are platform-specific implementations of the same API.
- Don't force one platform's controls onto another: consistent intent, native form (Part 15).
- Document what is shared (tokens, content, accessibility) vs adapted (navigation, controls, gestures).

## 11. Measuring success

| Metric | How | Healthy sign |
|---|---|---|
| Adoption | % screens/products using library | Rising, high coverage on core flows |
| Coverage | % of UI needs covered by system | Gaps shrinking |
| Drift | Unique colours/sizes/components | Falling |
| Velocity | Time to build a standard screen | Falling |
| Accessibility | Automated + manual pass rate | Rising, blockers at zero |
| Satisfaction | Quarterly survey, NPS-like | Stable/rising |
| Contribution | Requests resolved, time to resolution | Predictable |

## 12. Anti-patterns

- Building components nobody asked for while docs and support rot.
- Figma and code drifting apart.
- A "system" that is a folder of styles with no governance.
- Governance that blocks more than it enables.
- Major versions without migration guides.
- Accessibility as a follow-up ticket.
- Measuring downloads instead of usage.
- One designer maintaining everything with no engineering ownership.
- Tokens that are just renamed hex values with no semantic layer.
- Copying another company's system wholesale: the structure can inspire, the content must fit your products.

## 13. Templates

### RFC template
```
# RFC: <title>
Status: draft | review | accepted | rejected
Problem: <evidence, products affected>
Proposal: <what and why>
Alternatives considered:
Impact: breaking? migration? accessibility?
Owner + review date:
```

### Component request template
```
Component/pattern:
Problem it solves:
Products and screens:
Existing workarounds:
Evidence (screens, research):
Accessibility considerations:
Who can maintain it:
```

### Token naming cheat sheet
```
color.<property>.<role>.<state?>      color.text.subtle.hover
space.<relationship>.<size>          space.inline.md / space.stack.lg
radius.<element>.<size>              radius.container.md
font.<role>.<property>               font.body.size / font.heading.weight
motion.<element>.<phase>             motion.popup.enter
```
