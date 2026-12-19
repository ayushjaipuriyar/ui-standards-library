---
title: "Microsoft Fluent Design System 2 + Windows App Design"
description: "Visible update dates: Windows hub 2026-10-08 · guidelines 2026-12-14 · principles 2026-07-14 · basics 2026-10-02 · controls 2026-11-13 · input 2026-09-21."
---

- **Organisation:** Microsoft
- **Official hubs:** https://fluent2.microsoft.design/ · https://learn.microsoft.com/en-us/windows/apps/design/
- **Status:** ◐ Structure mapped. Rule extraction pending.
- **Platforms:** Web (React), iOS, Android, Windows, React Native.

## Documentation map

### Fluent 2 (fluent2.microsoft.design)

- Home https://fluent2.microsoft.design/
- Get started: Design `/get-started/design/` · Develop `/get-started/develop/` · What's new `/get-started/whatisnew/` · Contribute `/get-started/contribute/`
- Design principles https://fluent2.microsoft.design/design-principles/
- Personality principles https://fluent2.microsoft.design/personality-principles/
- Foundations: Layout `/layout/` · Typography `/typography/` · Color `/color/` · Color tokens `/color-tokens/` · Design tokens `/design-tokens/` · Elevation `/elevation/` · Material `/material/` · Shapes `/shapes/` · Motion `/motion/` · Iconography `/iconography/`
- Accessibility https://fluent2.microsoft.design/accessibility/
- Content design https://fluent2.microsoft.design/content-design/
- Content engineering https://fluent2.microsoft.design/content-engineering/ (14 sub-pages: decide what to evaluate, define good output, output requirements, prompts for complex tasks, system-level behaviour, task behaviour patterns, tone and context, interaction behaviour, prompt set and assertions, evaluate output quality, system prompt engineering, track quality, understand eval results, turn eval results into fixes)
- Experience patterns: Handoffs `/handoffs/` · Entry points `/entry-points/` · Wait UX `/wait-ux/` · Onboarding `/onboarding/`
- Responsible AI: AI harm `/ai-harm/` · Responsible AI `/responsible-AI/` · Copilot errors `/copilot-errors/` · Data usage and sharing `/data-usage-sharing/`
- Components https://fluent2.microsoft.design/components/
  - Web React `/components/web/react/` (core + AI: Chat input, Chat output, Copilot FRE, Entity cards, Ghost text, Prompt starters, System message)
  - iOS `/components/ios/` · Android `/components/android/` · Windows `/components/windows/` · React Native `/components/react-native/`
- Component roadmap https://fluent2.microsoft.design/component-roadmap/
- Helpdesk: get help `/fluent-helpdesk/gethelp/` · self help `/fluent-helpdesk/selfhelp/` · system status `/fluent-helpdesk/systemstatus/` · the team `/fluent-helpdesk/theteam/`

### Windows app design (learn.microsoft.com)

- Design hub https://learn.microsoft.com/en-us/windows/apps/design/
- Design principles https://learn.microsoft.com/en-us/windows/apps/design/design-principles
- Guidelines https://learn.microsoft.com/en-us/windows/apps/design/guidelines-overview
  - Colour `/signature-experiences/color` · Commanding `/basics/commanding-basics` · Elevation `/signature-experiences/layering` · Geometry `/signature-experiences/geometry` · Haptics `/signature-experiences/haptics` · Iconography `/iconography/` · Layout `/layout/` · Materials `/signature-experiences/materials` · Motion `/signature-experiences/motion` · Navigation `/basics/navigation-basics` · Typography `/signature-experiences/typography` · Usability `/usability/` · Widgets `/widgets/` · Writing `/style/writing-style`
- Basics https://learn.microsoft.com/en-us/windows/apps/design/basics/
- Controls and patterns https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/
  - Basic input · Collections · Dialogs and flyouts · Forms · Media, graphics and shapes · Menus and toolbars · Navigation · People · Pickers · Scrolling and layout · Status and information · Text · Title bar
- Input and interactions https://learn.microsoft.com/en-us/windows/apps/develop/input/
  - Input primer `/input-primer` · input devices · interactions · speech and feedback
- Accessibility https://learn.microsoft.com/en-us/windows/apps/design/accessibility/accessibility-overview
  - Designing inclusive software `/accessibility/designing-inclusive-software`
- Tools and resources https://learn.microsoft.com/en-us/windows/apps/design/downloads/

**Visible update dates:** Windows hub 2026-10-08 · guidelines 2026-12-14 · principles 2026-07-14 · basics 2026-10-02 · controls 2026-11-13 · input 2026-09-21. No dates visible on Fluent 2 pages.

## Extracted guidance

Labels: [standard] = Microsoft states a requirement; [recommendation] = best practice.

### Design principles https://fluent2.microsoft.design/design-principles
- [recommendation] Adapt layouts to screen size and platform; native components cover ~80%, so spend energy on signature experiences.
- [recommendation] Reduce clutter and noise so people stay centred, calm and confident.
- [recommendation] Include a range of abilities and perspectives early in the design process.
- [recommendation] Keep colour, sound, illustration and icons consistent so products feel unmistakably Microsoft.

### Layout https://fluent2.microsoft.design/layout
- [standard] Spacing base unit is 4 px; use the ramp 0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 28, 32, 36, 40, 48, 52, 56.
- [recommendation] Proximity signals relationship: closer elements read as related.
- [recommendation] Use space instead of lines or dividers to create sections.
- [standard] Touch targets ≥ 44×44 (iOS/Web) and ≥ 48×48 (Android).
- [recommendation] Gutters are multiples of the base unit; 12 columns is the common web grid.
- [recommendation] Align objects centrally and text left; don't force identical spacers if it breaks a pattern.

### Typography https://fluent2.microsoft.design/typography
- [recommendation] Sentence case; no all caps for emphasis (hard to read).
- [standard] Text contrast ≥ 4.5:1; large text (>18.5 px bold or 24 px regular) ≥ 3:1.
- [recommendation] Left-align LTR, right-align RTL; never right-align long LTR text.
- [recommendation] Use baseline alignment and the type ramp's semantic roles.

### Color https://fluent2.microsoft.design/color
- [recommendation] Use shared colours sparingly, to accent and highlight.
- [standard] Semantic colours convey feedback, status or urgency; never use them for decoration.
- [recommendation] Avoid overusing brand colours on large surfaces; it dilutes hierarchy.
- [standard] Never use colour alone; pair with text, graphics or other indicators.
- [recommendation] States generally darken with interaction (rest → hover → selected); focus thickens the container stroke, not the control colour.

### Color tokens https://fluent2.microsoft.design/color-tokens
- [recommendation] Use alias tokens instead of raw values so colours stay systematic, themeable and scalable.
- [recommendation] Aliases are grouped by role: neutral (surfaces, text), brand (identity), status (meaning), generic.
- [recommendation] Define each token per state (rest, hover, pressed, selected, disabled) and per light/dark theme.

### Design tokens https://fluent2.microsoft.design/design-tokens
- [recommendation] Never hardcode pixels or hex codes; assign colour, typography, spacing and elevation through tokens.
- [standard] Two layers: global tokens (context-agnostic raw values) and alias tokens (semantic meaning).
- [recommendation] Name alias tokens so their function is immediately recognisable.
- [recommendation] Rely on tokens for light, dark, high-contrast and branded theming, which also guarantees contrast.

### Elevation https://fluent2.microsoft.design/elevation
- [recommendation] Keep shadow direction consistent to convey one perceived light source.
- [recommendation] Crisp, sharp shadows indicate closeness; larger, softer shadows greater distance.
- [recommendation] Combine a sharp key shadow (edges) with a soft ambient shadow (distance).
- [recommendation] Match shadow intent: 2/4 cards and list items, 8 tooltips and command bars, 16 callouts, 28 sheets and side nav, 64 dialogs and panels.
- [recommendation] On coloured surfaces use brand shadow tokens and the luminosity equation, not the main ramp.

### Material https://fluent2.microsoft.design/material
- [recommendation] Solid is the default, most common material; use colour and elevation to separate regions.
- [recommendation] Acrylic only for transient, light-dismiss surfaces like popovers and menus.
- [recommendation] Mica as a window base layer; it tints with the desktop when active and turns neutral when inactive.
- [recommendation] Smoke only to dim the UI beneath a blocking modal; always translucent black, never mode-aware.
- [recommendation] Check technical limitations before choosing a material.

### Motion https://fluent2.microsoft.design/motion
- [recommendation] Motion should be functional, natural, consistent and appealing.
- [recommendation] Larger elements and longer distances get more duration.
- [recommendation] Ease-out or ease-in-out for UI; linear only where constant rate is needed (e.g. rotations).
- [recommendation] Quick fades for top-level navigation instead of sliding large elements.
- [recommendation] Prefer staggered animation except for very large groups.
- [standard] Provide a "no motion" setting per WCAG; avoid flashes and sudden movements (seizure risk).
- [recommendation] Keep motion on the focused element; expose animated information via ARIA live regions.

### Accessibility https://fluent2.microsoft.design/accessibility
- [standard] Meet WCAG 2.1 AA: text 4.5:1, large text 3:1, interactive/non-text 3:1.
- [standard] Heading elements in logical order.
- [standard] Manage focus in a "z" pattern (left-right, top-bottom); don't lose it when a dialog closes.
- [standard] Reflow without horizontal scrolling up to 400% zoom (design down to 320 px); text zoom 200% without clipping.
- [standard] Alt text for visuals, captions for video; follow WAI-ARIA authoring practices.
- [recommendation] Document focus order, screen-reader annotations and semantic structure in specs.

### Content design https://fluent2.microsoft.design/content-design
- [recommendation] Before writing, ask who the audience is, what they want to accomplish and how they might feel.
- [recommendation] Plain language, short sentences and fragments.
- [recommendation] Present tense and active voice; passive only to avoid "we"/"Microsoft" or when the action matters more than the actor.
- [recommendation] Second person (you/your) over first person.
- [recommendation] Sentence case on Windows, Android and web; title case on iOS and macOS.
- [standard] Descriptive link text (not "Click here"); avoid directional terms like "above"/"below".
- [recommendation] Minimal punctuation: periods for full sentences, none on headers, buttons, labels or bullets; avoid exclamation points.

### Design principles (Windows) https://learn.microsoft.com/en-us/windows/apps/design/design-principles
- [recommendation] Effortless: fast, intuitive, focused, precise.
- [recommendation] Calm: declutter; let the UI fade into the background.
- [recommendation] Personal: adapt to individual needs and preferences.
- [recommendation] Familiar: a refreshed look with no learning curve.
- [recommendation] Complete + Coherent: visually seamless and consistent across platforms.

### Writing style (Windows) https://learn.microsoft.com/en-us/windows/apps/design/style/writing-style
- [recommendation] Warm and relaxed, ready to lend a hand, crisp and clear.
- [standard] Lead with what's important; give key points the most visibility.
- [standard] Active voice throughout.
- [standard] Address the user as "you", use "we" for the app's perspective, never "I"/"me".
- [standard] Full sentences in tooltips, errors and dialogs end with a period; button, radio, label and checkbox text never does.
- [standard] Error messages must not blame the user: say what went wrong, what happens next and a realistic solution.
- [standard] Define abbreviations on first use; avoid them when localising. Use contractions when natural.

## What still needs doing

- Extract Fluent 2 foundation rules: typography ramp, colour tokens, elevation levels, material (acrylic/mica), motion curves/durations, shape radii, layout spacing.
- Extract design principles and personality principles verbatim with links.
- Study the AI-specific material (content engineering, responsible AI, AI components) — distinctive to Fluent 2 among the surveyed systems.
- Extract Windows-specific conventions: title bar, commanding, navigation, input, accessibility.
- Note where Fluent 2 web guidance and Windows guidance diverge.
