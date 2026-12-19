---
title: "Atlassian Design System"
description: "No updated dates were visible on fetched pages."
---

- **Organisation:** Atlassian
- **Official hub:** https://atlassian.design/
- **Status:** ◐ Structure mapped. Rule extraction pending.

## Documentation map

- Design system home https://atlassian.design/design-system
- **Get started** https://atlassian.design/get-started
  - Design `/get-started/design` · Develop `/get-started/develop` · With AI `/get-started/with-ai` · Content design `/get-started/content-design` · Figma libraries `/get-started/design/figma-libraries` · About the design system `/get-started/about-atlassian-design-system`
- **Foundations** https://atlassian.design/foundations
  - Tokens `/foundations/tokens` · Accessibility `/foundations/accessibility` · Content `/foundations/content` · Spacing `/foundations/spacing` · Grid `/foundations/grid` · Color `/foundations/color` · Typography `/foundations/typography` · Motion `/foundations/motion` · Iconography `/foundations/iconography` · Illustrations `/foundations/illustrations` · Logos `/foundations/logos` · Elevation `/foundations/elevation` · Border `/foundations/border` · Radius `/foundations/radius`
- **Components** https://atlassian.design/components
  - Groups: Forms and input · Images and icons · Labels · Layout and structure · Loading · Messaging · Navigation · Overlays and layering · Status indicators · Text and data display
  - Example: Button https://atlassian.design/components/button
  - Primitives overview https://atlassian.design/components/primitives/overview
  - Libraries: CSS · CSS reset · Design tokens · Motion · Popper · Portal · Pragmatic drag and drop
  - Tooling: App provider · ESLint plugin · Storybook addon · Stylelint plugin · UI Styling Standard
  - Deprecated: Atlassian navigation · Blanket · Layout grid · Onboarding (spotlight) · Page layout · Side navigation
- **Rovo UI** https://atlassian.design/rovo-ui (AI-interface guidance)
  - About `/rovo-ui/about-rovo-ui` · AI Interaction Guidelines `/rovo-ui/ai-interaction-guidelines` · Color `/rovo-ui/color` · Elevation `/rovo-ui/elevation` · Motion `/rovo-ui/motion` · Voice and tone `/rovo-ui/voice-and-tone` · Button `/rovo-ui/button` · Generative border `/rovo-ui/generative-border` · Icon `/rovo-ui/icon` · Illustration `/rovo-ui/illustration` · Skills tag `/rovo-ui/skills-tag`
- AMP Patterns https://atlassian.design/amp
- Tools https://atlassian.design/tools
- Release phases https://atlassian.design/release-phases
- Contact https://atlassian.design/contact-us · News https://atlassian.design/news · What's new https://atlassian.design/whats-new
- Related: Atlaskit https://atlaskit.atlassian.com · Forge UI Kit https://developer.atlassian.com/platform/forge/user-interface/ · Brand kit https://orangedam.atlassian.com/

No updated dates were visible on fetched pages.

## Extracted guidance

### Tokens https://atlassian.design/foundations/tokens
- [Standard] Design tokens are the single source of truth for naming and storing design decisions.
- [Recommendation] Use tokens in code and Figma; migrate legacy values rather than mixing systems.

### Colour https://atlassian.design/foundations/color
- [Standard] Use the right colour role: neutral, brand, information, success, warning, danger, discovery, accent, inverse, input. Don't use an accent where the colour has semantic meaning.
- [Standard] Keep selected and focused states distinct: selected persists as the current choice; focus shows keyboard/input location. Use `color.*.selected` for selection, `color.border.focused` only for focus indicators.
- [Standard] Don't use link, brand or focus tokens to communicate selection.
- [Recommendation] When an element is both selected and focused, keep the selected treatment and add the focus indicator.
- [Recommendation] Pair selection colour with another cue (checkmark, underline, border, shape).
- [Recommendation] Layer hovered/pressed states onto the current state, keeping a selected item recognisable.
- [Standard] Text under 24 px must meet 4.5:1; essential UI and large text 3:1 (WCAG 1.4.3 / 1.4.11).
- [Recommendation] Use inverse tokens on bold backgrounds; there are no hovered/pressed icon tokens, so use a subtle neutral background.

### Typography https://atlassian.design/foundations/typography
- [Standard] Atlassian Sans and Atlassian Mono for in-app experiences; Charlie Sans is brand/marketing only.
- [Standard] Descending heading sequence, one h1 per page, never skip levels; heading styles are an accessibility matter, not just bold/size.
- [Recommendation] Use heading/body/code text styles and tokens, not ad-hoc sizes.
- [Recommendation] Size by context: XL/L page titles, M for large components, S/XS flags, XXS sparingly. Body L for long-form, M default, S for fine print.
- [Recommendation] Medium weight beside line icons; bold sparingly.
- [Recommendation] Tokens are in rem, so text scales with browser root size (16 px default).

### Spacing https://atlassian.design/foundations/spacing
- [Standard] 8 px base unit; use space tokens, every token a multiple of the base; suffix is a percentage (`space.200` = 16 px).
- [Recommendation] 0–8 px for compact UI, 12–24 px for larger components, 32–80 px for layout.
- [Recommendation] Group by proximity; use scale and whitespace to rank, not equal weight everywhere.
- [Recommendation] Optical adjustments stay within the scale; prefer the Bleed primitive over negative-space tokens.

### Grid https://atlassian.design/foundations/grid
- [Standard] 12 columns with gutters and margins spanning only the main content area (exclude side nav and panel).
- [Standard] Don't overflow into gutters/margins; align top-level containers to columns. Small elements (buttons, icons) use space tokens instead.
- [Standard] Breakpoints are based on full viewport width, not the main content width.
- [Recommendation] Fixed-wide 1296 px default; fixed-narrow 864 px for reading; fluid only when content has no natural max width (kanban, whiteboards).
- [Recommendation] Design at least two device sizes, always including mobile. Use auto layout, not absolute positioning. Overlays sit outside the grid.

### Motion https://atlassian.design/foundations/motion
- [Recommendation] Four principles: human (subtle, rhythmic), clarity (not decoration), accessible (respect reduced motion), performant (never add friction).
- [Standard] Respect reduced motion: motion becomes instant and the interface stays fully usable. Never flash, oscillate rapidly or sweep large screen areas.
- [Recommendation] Hover/press 50–150 ms; enter/exit/move 150–400 ms, longer for larger elements.
- [Recommendation] Ease-out for entrances, ease-in-out for scaling/repositioning, ease-in for exits.
- [Recommendation] Prefer semantic motion tokens (`motion.popup.enter`) over base values.
- [Recommendation] High-frequency motion near-instant (<150 ms); expressive motion for onboarding/milestones. Exits faster than entrances.
- [Recommendation] One focal animation at a time.

### Accessibility https://atlassian.design/foundations/accessibility
- [Standard] Build on design-system components (keyboard support and ARIA built in).
- [Standard] Never colour alone; 4.5:1 regular text, 3:1 large text and graphics.
- [Standard] Semantic HTML (header, nav, footer), not div/span.
- [Recommendation] Reading level around ages 12–14; plain language, no jargon or metaphors.
- [Recommendation] Visible labels, clear alt text, transcripts for video.
- [Recommendation] Give control: reflow at all sizes, adjustable scale/contrast/colours, respect reduced motion, warn before high-impact changes.
- [Recommendation] Test with diverse people and assistive tech; support keyboard navigation and large targets.

### Content https://atlassian.design/foundations/content
- [Recommendation] Follow the content guidelines for clear, concise, consistent UI language; inclusive language; style/grammar/punctuation conventions; voice and tone; clear dates and times; message-design guidance for success, error and alert formatting. (Index page; detail on subpages, not yet read.)

### Rovo UI AI interaction guidelines https://atlassian.design/rovo-ui/ai-interaction-guidelines
- [Recommendation] Proactive workflows: anticipate the next step, but check first when uncertain.
- [Recommendation] Stay out of the way; never make people babysit an agent; preserve flow across surfaces.
- [Recommendation] Dynamic content and form, adapted to the moment, with editable output.
- [Recommendation] "Pop the hood": show what the AI did during and after, at a detail level suited to the person's role.
- [Recommendation] Collective intelligence: help people find and build on team knowledge.
- [Recommendation] Make clear who did what: distinguish person, agent and tool actions.
- [Recommendation] Build on the real system (real code, components, tokens, team data).
- [Recommendation] Accelerate responsibly: signal when AI acts and for whom, allow adjusting autonomy, surface risks, offer chances to change direction, run independent quality checks.

### Rovo voice and tone https://atlassian.design/rovo-ui/voice-and-tone
- [Standard] Personality: trustworthy, insightful, collaborative: honest about knowledge and limits.
- [Recommendation] Adjust tone to stakes and emotional context; avoid emotional extremes.
- [Recommendation] Concise, direct by default; formatting only when it fits; lead with the answer; no filler or self-referential AI disclaimers.
- [Recommendation] Plain text for quick answers; affordances for deeper work; no promotional tone.

### Content foundations https://atlassian.design/foundations/content
- [Standard] Use the content foundations for clear, concise, consistent language throughout apps.
- [Recommendation] Content is at the heart of interface quality: validate wording as part of design, not after it.

### Inclusive language https://atlassian.design/foundations/content/inclusive-writing
- [Standard] Plain language: simpler wording is more inclusive and helps people finish tasks faster.
- [Standard] No metaphors, idioms or jargon.
- [Standard] Don't assume abilities; avoid claims like "It's easy to…".
- [Recommendation] When you can't ask someone's preference, use person-first language ("people with disabilities").
- [Standard] Use they/them when the person or group is unknown.
- [Recommendation] Offer "not to answer" or a self-defined option when collecting identity information; use a single "Full name" field.

### Voice and tone https://atlassian.design/foundations/content/voice-tone
- [Standard] Voice stays consistent (bold, optimistic, practical); tone changes with the situation (error vs success).
- [Standard] Tell people only what they need in the moment.
- [Recommendation] Turn down boldness and optimism when someone is confused, fearful or annoyed; turn it up for confident power users.
- [Recommendation] Delight is a small flourish, not humour or cheekiness; don't overdo the "wink".

### Component pages
- [unfetchable] https://atlassian.design/components/button, /modal-dialog, /table and /textfield returned no content on repeated attempts. Component-specific Atlassian rules are therefore not captured yet.

## What still needs doing

- Extract token architecture and naming (how Atlassian structures foundations → semantic → component tokens).
- Extract component guidance and content-design rules.
- Read the Rovo UI AI interaction guidelines in full (distinctive among the surveyed systems).
- Document governance and release phases.
