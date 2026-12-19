---
title: "IBM Carbon Design System"
description: "No updated dates were visible on fetched pages (footer copyright 2026)."
---

- **Organisation:** IBM
- **Official hub:** https://carbondesignsystem.com/
- **Status:** ◐ Structure mapped. Rule extraction pending.

## Documentation map

- Home https://carbondesignsystem.com/
- **Getting started** https://carbondesignsystem.com/getting-started/about-carbon
  - Designing overview `/getting-started/designing/overview` · Design resources `/getting-started/designing/design-resources`
  - Developing overview `/getting-started/developing/overview` · Carbon Core `/getting-started/developing/carbon-core` · React tutorial `/getting-started/developing/react-tutorial` · Web Components tutorial `/getting-started/developing/web-components-tutorial` · Additional resources `/getting-started/developing/additional-resources`
  - Carbon MCP: overview `/getting-started/carbon-mcp/overview` · concepts `/getting-started/carbon-mcp/concepts` · onboarding and setup `/getting-started/carbon-mcp/onboarding-and-setup` · prompts `/getting-started/carbon-mcp/prompts` · token conservation `/getting-started/carbon-mcp/token-conservation`
  - Contributing: overview `/getting-started/contributing/overview` · Product Development Lifecycle `/getting-started/contributing/product-development-lifecycle` · Component checklist `/getting-started/contributing/component-checklist` · Enhancing components `/getting-started/contributing/enhancing-components` · Carbon Labs `/getting-started/contributing/carbon-labs`
  - Migrating: guide `/getting-started/migrating/guide` · FAQs `/getting-started/migrating/faqs`
- **Building blocks**
  - Foundations: 2x Grid `/building-blocks/foundations/2x-grid` · Accessibility `/building-blocks/foundations/accessibility` · Carbon for AI `/building-blocks/foundations/carbon-for-ai` · Color `/building-blocks/foundations/color` · Content `/building-blocks/foundations/content` · Icons `/building-blocks/foundations/icons` · Pictograms `/building-blocks/foundations/pictograms` · Motion `/building-blocks/foundations/motion` · Spacing `/building-blocks/foundations/spacing` · Themes `/building-blocks/foundations/themes` · Typography `/building-blocks/foundations/typography`
  - Components overview `/building-blocks/core/components/overview` (44 components; e.g. Accordion `/accordion`, Button `/button`, Data table `/data-table`, Modal `/modal`, Tabs `/tabs`, Tile `/tile`, Toggle `/toggle`)
  - Patterns overview `/building-blocks/core/patterns/overview` (18 patterns; e.g. Dialogs `/dialogs`, Empty states `/empty-states`, Filtering `/filtering`, Forms `/forms`, Loading `/loading`, Search `/search`)
  - Data visualization overview `/building-blocks/data-visualization/overview`
    - Simple charts `/simple-charts` · Flow charts `/flow-charts` · Spatial charts `/spatial-charts` · Gantt charts `/gantt-charts` · Chart anatomy `/chart-anatomy` · Axes and labels `/axes-and-labels` · Color palettes `/color-palettes` · Legends `/legends` · Dashboards `/dashboards`
- **Building experiences** https://carbondesignsystem.com/building-experiences/overview
  - Discover `/discover` · Learn `/learn` · Try `/try` · Buy `/buy` · Onboard `/onboard` · Use `/use` · Get help `/get-help` · Expand `/expand` · End use `/end-use`
- Carbon next (v12) https://carbondesignsystem.com/carbon-next
- **Support**: contact `/support/contact-us` · FAQs `/support/faqs` · Certificate of Originality `/support/certificate-of-originality` · Feedback https://github.com/carbon-design-system/carbon/discussions/22333

No updated dates were visible on fetched pages (footer copyright 2026).

## Extracted guidance

Labels: [standard] = Carbon states a requirement; [recommendation] = best practice. URLs on carbondesignsystem.com.

### 2x Grid https://carbondesignsystem.com/building-blocks/foundations/2x-grid/
- [standard] Everything builds on the 8 px mini unit; columns, rows, margins and padding are multiples of it.
- [standard] Padding is 16 px at all standard breakpoints; align type to the padding edge, never on it.
- [standard] Five breakpoints (320/672/1056/1312/1584 px); test designs at each.
- [recommendation] Fluid columns when content should scale; fixed boxes to show more items; constrain boxes to approved aspect ratios (1:1, 2:1, 2:3, 3:2, 4:3, 16:9).

### Typography https://carbondesignsystem.com/building-blocks/foundations/typography/
- [standard] IBM Plex Sans, Serif or Mono, sized from the IBM type scale (12–92 px).
- [recommendation] Productive (`-01`) set for product UI; expressive (`-02`) for editorial and marketing.
- [recommendation] Light, Regular and SemiBold digitally; SemiBold for section headers, never long text.
- [recommendation] Keep running text neutral; blue only for links and primary actions; italics only for emphasis.

### Color https://carbondesignsystem.com/building-blocks/foundations/color/
- [standard] Apply tokens, not hex values; roles stay constant while themes swap values.
- [standard] Every interactive element needs a focus state passing 3:1 contrast.
- [standard] Contrast: 4.5:1 for small text (under 24 px), 3:1 for large text and graphics.
- [recommendation] Neutrals dominate; core blue is the primary action colour; other colours sparingly. Light themes alternate White/Gray 10 layers; dark themes step one shade lighter per layer.

### Spacing https://carbondesignsystem.com/building-blocks/foundations/spacing/
- [standard] Use spacing tokens (2–160 px, multiples of 2, 4 and 8) instead of off-scale values.
- [recommendation] Proximity signals relationship: more space weakens it and also signals greater importance.
- [recommendation] Let the parent layout (e.g. Stack) manage gaps rather than margins on components.
- [recommendation] Tokens are not responsive, but you may jump a step at breakpoints.

### Motion https://carbondesignsystem.com/building-blocks/foundations/motion/
- [standard] Use the motion package's easing tokens or its documented cubic-bezier values.
- [recommendation] Standard easing for elements visible throughout; exit easing when something leaves permanently (side panels use standard).
- [recommendation] Productive motion for task work; expressive only for occasional, significant moments.
- [recommendation] Longer distance or scale means longer duration; micro-interactions ~90–120 ms with ease-out.
- [standard] Always provide reduced or static alternatives for impaired motion perception and weak devices.

### Themes https://carbondesignsystem.com/building-blocks/foundations/themes/
- [standard] Style through tokens; themes change values only, never roles.
- [standard] White is default; Gray 10/90/100 are configured via the Sass module with `with`.
- [recommendation] Customise by overriding token values, not individual components.
- [recommendation] Keep roles stable across themes so components work in every theme.

### Accessibility https://carbondesignsystem.com/building-blocks/foundations/accessibility/
- [standard] Meet the IBM Accessibility Checklist, based on WCAG AA, Section 508 and European standards.
- [standard] Support keyboard interaction with logical reading and focus order.
- [recommendation] Test with a screen reader; ensure visual information is effectively translated to text.
- [recommendation] Avoid colour-only meaning, autoplaying/flashing content and complex language; caption meaningful audio.

### Data visualization overview https://carbondesignsystem.com/building-blocks/data-visualization/overview/
- [standard] Use only implemented chart types: parallel coordinates, choropleth, connection and proportional symbol maps are design-only.
- [recommendation] Route support, bug and feature requests to the Carbon Charts core team.
- (Page is a chart catalogue; no further design rules.)

### Chart anatomy https://carbondesignsystem.com/building-blocks/data-visualization/chart-anatomy/
- [standard] Rectangular charts include title, axes, ticks, axis title, legend, toolbar, zoom bar, graph frame and tooltip as applicable.
- [recommendation] Titles descriptive, qualitative and reflecting the main insight.
- [recommendation] Label data directly on the chart when possible to avoid long legends; keep the frame uncluttered.
- [standard] Pie/donut slices under 1 degree aren't rendered and aren't accessible by keyboard or tooltip; a data table is the only way to see that data.

### Color palettes https://carbondesignsystem.com/building-blocks/data-visualization/color-palettes/
- [standard] Apply categorical colours strictly in the documented sequence; it maximises contrast between neighbours.
- [recommendation] Categorical for discrete uncorrelated categories, sequential for trends/relationships, diverging for polarity.
- [recommendation] Sequential monochrome: darkest = largest in light themes, lightest = largest in dark themes.
- [recommendation] Red-cyan diverging for hot-vs-cold data; purple-teal when there's no temperature association.
- [standard] Never use a gradient in place of a sequential palette; avoid multiple gradients. Alert colours: red danger, orange serious warning, yellow warning, green success.

### Legends https://carbondesignsystem.com/building-blocks/data-visualization/legends/
- [recommendation] Avoid legends and label directly; no legend needed for a single category or colour.
- [recommendation] Clear language, no acronyms.
- [recommendation] Bottom by default; top/bottom when space is scarce, right when plentiful, left for type alignment.
- [standard] Geospatial overlay legends need 80% background opacity; legends default to two lines and must not exceed 30% of chart height (then scroll).
- [recommendation] Add texture beside colour for accessibility; hiding legends is discouraged and inaccessible.

### Forms pattern https://carbondesignsystem.com/building-blocks/core/patterns/forms/
- [standard] Ask only for information that is absolutely necessary, respecting privacy regulations.
- [recommendation] Group related tasks under section titles in a logical, predictable order.
- [standard] Every input needs a one-to-three-word, sentence-case label with no colon.
- [recommendation] If most fields are required, mark only the optional ones (and vice versa), consistently across the product.
- [recommendation] Prefer single-column layouts; two to three inputs per row only when they logically belong together.
- [standard] Wrap the form in a `<form>` element, keep it tab-navigable, label required fields and provide validation messages.
- [standard] Buttons at the bottom, never pinned to the top; task-specific labels.
- [recommendation] Validate inline on blur; disable submit only on short forms, since long-form errors may be off-screen.

### Empty states pattern https://carbondesignsystem.com/building-blocks/core/patterns/empty-states/
- [standard] The empty state replaces the element that would ordinarily show (no table headers or footer underneath).
- [standard] Don't cover multiple options in one empty state; pick the most important action.
- [standard] Don't lead into a dead end: include useful next steps.
- [recommendation] Title as a short, positive statement ("Start by adding data assets").
- [standard] Decorative images are skipped by screen readers; prefer an empty `alt` over `role="presentation"`.
- [recommendation] If several empty states can appear at once, use a tertiary button for the call to action.

### Loading pattern https://carbondesignsystem.com/building-blocks/core/patterns/loading/
- [standard] Skeleton states only on container-based (tiles, structured lists) or data-based (tables, cards) components.
- [standard] Never use skeletons for toasts, overflow menus, dropdown items, modals or loaders.
- [recommendation] If a process takes more than a moment or two, use a progress indicator instead of a loading indicator.
- [standard] Full-screen loading when an action temporarily disables the app; inline loading when one component processes.
- [standard] Notify screen readers when the app is loading, busy, stuck or has failed.

### Search pattern https://carbondesignsystem.com/building-blocks/core/patterns/search/
- [standard] Avoid dead ends: on "No results", suggest a follow-up action.
- [standard] Always show the number of results, including zero.
- [standard] No label on the search field; the search icon plus useful placeholder is enough.
- [standard] A scope filter always includes an "All"/"Any" option, selected by default.
- [recommendation] Loading indicator if search takes longer than a moment.

### Dialogs pattern https://carbondesignsystem.com/building-blocks/core/patterns/dialogs/
- [recommendation] Dialogs sparingly; they are disruptive.
- [standard] User-initiated, never system-generated.
- [standard] Never nest modals; never recreate a full app page in a dialog.
- [standard] Cancel is the leftmost button; only one primary action per dialog.
- [recommendation] Descriptive action words (Add, Delete, Save), not Done or OK.

### Data table component https://carbondesignsystem.com/building-blocks/core/components/data-table/
- [standard] For organising and displaying data; not a spreadsheet replacement.
- [standard] Header row height always matches row height.
- [standard] Column titles one or two words, sentence case; wrap long ones to two lines, then truncate with a tooltip.
- [recommendation] Up to five actions in the toolbar; the rest in an overflow menu.
- [recommendation] Skeleton states instead of spinners when load time is expected.

### Modal component https://carbondesignsystem.com/building-blocks/core/components/modal/
- [recommendation] Sparingly, for short and infrequent tasks.
- [standard] Never nest modals; if it needs more space than a large modal, use a page.
- [recommendation] Title as a brief verb phrase; reuse the triggering button's label when opened from one.
- [standard] Validate before closing; otherwise keep it open with an inline error.
- [standard] Initial focus on the first input; trap focus until closed.
- [standard] Body scrolls vertically, never horizontally.

### Tabs component https://carbondesignsystem.com/building-blocks/core/components/tabs/
- [standard] Group related information; don't use when users must compare across groups.
- [standard] Content switcher for filtering the same content; progress indicator for linear step-by-step processes.
- [standard] Horizontal tabs never wrap or stack; they scroll.
- [standard] Line tabs (not contained tabs) inside components like modals.
- [recommendation] Automatic tablists when panels load quickly; manual when loading is slow.

### Button component https://carbondesignsystem.com/building-blocks/core/components/button/
- [standard] One primary button per page (exceptions: header, modal, side panel).
- [standard] Buttons are not navigation; use links to go to a new page.
- [standard] Secondary buttons only alongside a primary, for the negative action (Cancel, Back): never alone, never for a positive action.
- [standard] Danger buttons for actions that could destroy user data.
- [recommendation] {verb} + {noun} label, sentence case; wrap labels, never truncate.
- [recommendation] Don't mix sizes in a group; give grouped buttons the same width.

## What still needs doing

- Extract foundation rules: 2x grid maths, type scale, colour tokens and themes (White/Gray 10/90/100), spacing scale, motion curves.
- Extract component and pattern guidance, especially data-table and dashboard patterns (Carbon's enterprise strength).
- Read the data-visualisation guidance fully (chart anatomy, axes, palettes, legends).
- Document governance: contribution model, component checklist, release phases.
