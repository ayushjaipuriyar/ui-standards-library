---
title: "Google Material Design 3 + Android Design"
description: "Foundations https://m3.material.io/foundations"
---

- **Organisation:** Google
- **Official hubs:** https://m3.material.io/ · https://developer.android.com/design
- **Status:** ◐ Structure mapped. Rule extraction pending.
- **Note:** m3.material.io is a JS-rendered SPA; its landing text is not directly fetchable. The structure below comes from https://m3.material.io/sitemap.xml (home `lastmod` 2026-12-17).

## Documentation map

### Material Design 3 (m3.material.io)

**Foundations** https://m3.material.io/foundations
- Overview / principles `/foundations/overview/principles` (Assistive technology `/foundations/overview/assistive-technology`)
- Designing `/foundations/designing/overview`
- Layout `/foundations/layout/layout-overview/overview` (breakpoints, canonical examples, grids-spacing, scaffold, bidirectionality-RTL)
- Interaction `/foundations/interaction/gestures` (inputs, selection, states)
- Content design `/foundations/content-design/overview`
- Writing `/foundations/writing/best-practices`
- Design tokens `/foundations/design-tokens/overview`
- Usability `/foundations/usability/overview`
- Customization `/foundations/customization`
- Desktop `/foundations/desktop/overview`
- Watches `/foundations/watches/overview`
- XR `/foundations/xr/design/overview`
- Building for all `/foundations/building-for-all/user-needs`
- Glossary `/foundations/glossary`

**Styles** https://m3.material.io/styles
- Color `/styles/color/system/overview` · Typography `/styles/typography/overview` · Shape `/styles/shape/overview-principles` · Motion `/styles/motion/overview/how-it-works` · Elevation `/styles/elevation/overview` · Icons `/styles/icons/overview` · Spacing `/styles/spacing/overview`

**Components** https://m3.material.io/components
- Each component has `/overview`, `/guidelines`, `/specs`, `/accessibility` (e.g. https://m3.material.io/components/buttons/overview)
- Documented: App bars · Badges · Bottom sheets · Button groups · Buttons · All buttons · Cards · Carousel · Checkbox · Chips · Date pickers · Dialogs · Divider · Extended FAB · FAB · FAB menu · Icon buttons · Lists · Loading indicator · Menus · Navigation bar · Navigation drawer · Navigation rail · Progress indicators · Radio button · Scroll fields · Search · Segmented buttons · Side sheets · Sliders · Snackbar · Split button · Switch · Tabs · Text fields · Time pickers · Toolbars · Tooltips

**Develop** https://m3.material.io/develop
- Android Jetpack Compose `/develop/android/jetpack-compose` · MDC-Android `/develop/android/mdc-android` · Flutter `/develop/flutter` · Web `/develop/web`

**Blog** https://m3.material.io/blog

**Structural note:** m3 has no top-level Patterns or Accessibility section; accessibility is documented per component plus the foundations assistive-technology page.

### Android design (developer.android.com)

- Design home https://developer.android.com/design
- UI Design https://developer.android.com/design/ui
  - Mobile `/design/ui/mobile` · Wear `/design/ui/wear` · TV `/design/ui/tv` · Cars `/design/ui/cars` · XR `/design/ui/xr` · AI glasses `/design/ui/ai-glasses` · Widgets `/design/ui/widget` · Desktop `/design/ui/desktop` · Large screens `/design/ui/large-screens` · Gallery `/design/ui/gallery`
- Architecture https://developer.android.com/topic/architecture/intro
- Quality https://developer.android.com/quality (technical quality `/quality/technical`)
- Adaptive layouts https://developer.android.com/develop/adaptive-apps
- Build for Billions https://developer.android.com/build-for-billions
- Security & privacy https://developer.android.com/security

No updated dates were visible on the Android design pages.

## Extracted guidance (first pass)

Method: the M3 SPA's route table and its internal content endpoint (`/_dsm/content/m3/2026-12-17_12-20-16/<fileId>`) were parsed; all 12 target pages returned content. Several pages were truncated mid-page during extraction, so more stated rules likely exist. Labels: [standard] = Material states a requirement; [recommendation] = best practice.

### Color system https://m3.material.io/styles/color/system/overview
- [standard] The colour system provides 26+ colour roles mapped to Material components, with built-in dark theme colours.
- [standard] Colour roles support three levels of contrast so people can choose what suits their vision needs; contrasts are tokenised.
- [recommendation] Dynamic colour can generate and assign colours automatically, giving personalised UI, accessible contrast and automatic dark theme.

### Typography https://m3.material.io/styles/typography/overview
- [standard] The M3 type scale has 30 type styles: 15 baseline and 15 emphasised.
- [standard] Type styles are defined by five roles: display, headline, title, body, label.
- [recommendation] Use variable fonts for more expression in editorial treatments.
- [recommendation] Use Material tokens to define font, line height, size, tracking and weight.

### Shape https://m3.material.io/styles/shape/overview-principles
- [recommendation] Use abstract shapes thoughtfully to add emphasis and decorative flair.
- [recommendation] Use shape morph to communicate interaction states, actions in progress and environment changes.
- [recommendation] Avoid making shapes literal or assigning a specific function to a single shape.
- [standard] Rectangular shapes are fully rounded in all corners by default; individual corners can be adjusted for asymmetry.

### Motion https://m3.material.io/styles/motion/overview/how-it-works
- [standard] The physics-based motion system replaces the previous easing-and-duration system.
- [standard] Motion schemes are expressive and standard; expressive for hero moments and key interactions, standard for utilitarian products.
- [standard] A spring is defined by stiffness, damping and initial velocity.
- [recommendation] Use motion tokens so motion feels predictable and consistent across platforms.

### Elevation https://m3.material.io/styles/elevation/overview
- [recommendation] Avoid changing the default elevation of Material 3 components.
- [recommendation] Stick to a small number of elevation levels.
- [standard] Elevation is the distance between components along the z-axis, in dp.
- [recommendation] Use shadows only when needed for protection against a background or to encourage interaction, not by default.
- [standard] Components should change elevation consistently in response to system events or user interaction.

### Spacing https://m3.material.io/styles/spacing/overview
- [standard] 8 dp scale, where `space100` = 8 dp.
- [standard] Three categories: padding (inside an element), gaps (between elements), margins (outside an element).
- [recommendation] Apply spacing tokens to margins, padding and gaps; adapt values by context (mobile vs desktop, density).
- [standard] Leading/trailing edges swap sides in RTL languages.

### Layout overview https://m3.material.io/foundations/layout/layout-overview/overview
- [recommendation] Use layout to organise elements, signal hierarchy and draw attention to key actions.
- [standard] Adapt layouts to compact, medium, expanded, large and extra-large breakpoints (previously window size classes).
- [recommendation] Start from a canonical layout example and ensure layouts scale across breakpoints.
- [standard] Design for bidirectionality to support LTR and RTL.

### Gestures https://m3.material.io/foundations/interaction/gestures
- [standard] Gestures navigate, take action or transform content; UI elements respond in real time.
- [standard] Common gestures: tap, double tap, long press, scroll/pan, swipe, drag, pinch.
- [recommendation] On Android, predictive back lets a person decide to continue or stay before completing a swipe.

### Design tokens https://m3.material.io/foundations/design-tokens/overview
- [recommendation] Use design tokens instead of hardcoded values.
- [standard] Three classes: reference, system, component.
- [standard] Each token is named for how or where it's used (e.g. `md.comp.fab.primary.container.color`); name/use stay the same even if the value changes.

### Usability https://m3.material.io/foundations/usability/overview
- [recommendation] Emphasise key actions for effective visual hierarchy.
- [recommendation] Don't overwhelm the user with too much visual information.
- [recommendation] Test and iterate to validate designs.
- [standard] Usability (efficiency, errors, learnability, memorability, satisfaction) differs from accessibility, which focuses on people with disabilities and assistive technology.

### Writing and text https://m3.material.io/foundations/writing/best-practices
- [standard] Alt text is a short label (up to 125 characters) describing an image; don't add "image of" or "picture of".
- [standard] Essential information embedded in an image must be repeated in the alt text, since screen readers can't read embedded text.
- [standard] Essential information needs 3:1 contrast for large text and 4.5:1 for small.

### Buttons accessibility https://m3.material.io/components/buttons/accessibility
- [standard] Enabled buttons need 3:1 contrast with the background, measured from the container (elevated, filled, tonal) or the label text (outlined, text).
- [recommendation] Keep labels concise enough to fit two lines at 200% text size; if truncated, provide another way to access full content in one tap.
- [standard] The accessibility label should match the visible label and may add context.
- [standard] Keyboard: Tab reaches the button; Space or Enter activates it.
- [recommendation] On the web, use a modified motion curve to avoid resonant effects from rapid repeated clicks.

## Extracted guidance (second pass)

Finished from locally downloaded M3 content. routes.json only maps parent routes, so subpage rules were taken from the matching section of the parent page file; subpage text may differ slightly from the parent. Labels: [standard] = Material states a requirement; [recommendation] = best practice.

### Principles https://m3.material.io/foundations/overview/principles
- [recommendation] Honour individuals: offer customisation in the default experience so people can adapt to changing needs and preferences.
- [recommendation] Learn before, not after: research users with a wide range of abilities before defining solutions.
- [standard] Treat WCAG minimum requirements as the starting point, not the ceiling.
- [recommendation] Anticipate a wide range of human experiences and disabilities to prevent costly redesigns and reduce design debt.

### Assistive technology https://m3.material.io/foundations/overview/assistive-technology
- [recommendation] Support the common forms: keyboard or D-pad, screen readers and switch input.
- [recommendation] Label content, including alt text for icons and headings, for an optimised screen-reader experience.
- [recommendation] Paragraph and button text, plus hidden content, should be identifiable by assistive technology.

### Designing overview https://m3.material.io/foundations/designing/overview
- [recommendation] Use standard platform controls and semantic HTML so apps carry the markup assistive technology needs.
- [standard] Large text (14 pt bold / 18 pt regular and up) and graphics need at least 3:1 contrast; small text 4.5:1.
- [recommendation] Clustered elements need 3:1 against the background; standalone prominent elements like a FAB do not.
- [recommendation] Provide visual and touch feedback; keep task flows short with easy-to-locate, clearly labelled controls.

### Content design overview https://m3.material.io/foundations/content-design/overview
- [standard] UI text should be clear to anyone.
- [standard] Follow Associated Press (AP) Style unless noted otherwise; the AP Stylebook is the reference.

### Customising Material https://m3.material.io/foundations/customization
- [recommendation] Enable dynamic colour so the app keeps its brand colours while users control the styles that matter to them.
- [recommendation] Build an M3 custom colour scheme and theme that user-generated schemes can map to, with a fallback when dynamic colour is off.
- [recommendation] Map app colours to the scheme's source colours to align roles and logic; dynamic colour also works for non-Material components.
- [recommendation] Use Material Theme Builder to produce and export colour and type tokens.

### Desktop overview https://m3.material.io/foundations/desktop/overview
- [recommendation] Design for desktop instead of letting the app feel like a stretched mobile UI; cap and centre content if a single pane is kept.
- [recommendation] Use adaptive components and layouts so apps scale smoothly across breakpoints.
- [recommendation] Switch the navigation bar to a navigation rail at medium breakpoints and above.
- [recommendation] Don't overstretch components: keep default widths and padding on large screens.
- [standard] If a bottom sheet is used on desktop, it must be detached from the bottom edge of the window.

### User needs https://m3.material.io/foundations/building-for-all/user-needs
- [recommendation] Consider the evolving dimensions of experience: age, culture, disability, education and literacy, ethnicity, gender, geography, physical attributes, race, religion, sexual orientation, socioeconomic status, technology proficiency.
- [recommendation] Co-design with people of varied backgrounds and validate assumptions through broad market research.
- [recommendation] Keep overlooked communities involved in ongoing testing.
- [recommendation] If the product uses ML or AI, mitigate the risk of bias.

### Icons overview https://m3.material.io/styles/icons/overview
- [standard] Standard icons are 24 dp × 24 dp; content stays inside the live area.
- [standard] No part of an icon extends outside the trim area.
- [standard] Default corner radius is 2 dp; outlined symbols have square interior corners, and strokes of 2 dp or less shouldn't have rounded corners.
- [recommendation] Use the Material Symbols variable font and tune weight, fill, optical size and grade axes.
- [recommendation] Use geometric, consistent shapes across an icon set.

### Dialogs accessibility https://m3.material.io/components/dialogs/accessibility
- [standard] On web, basic dialogs should have the alert dialog role.
- [recommendation] When a dialog appears, focus lands automatically on its first interactive element.
- [standard] Tab moves focus to the next interactive element (wrapping); Shift + Tab to the previous.
- [recommendation] Use dialogs sparingly, only for critical information; present less critical messages non-blockingly.
- [recommendation] The accessibility label is typically the dialog's title or headline.

### Navigation bar overview https://m3.material.io/components/navigation-bar/overview
- [recommendation] Use navigation bars at compact or medium breakpoints with 3–5 destinations of equal importance.
- [recommendation] Use the flexible navigation bar; the baseline variant is no longer recommended.
- [recommendation] Vertical items in compact windows; horizontal items in medium windows.
- [standard] One destination is always active; the container sits at the bottom spanning the full window width.
- [recommendation] With more than five items, don't use a navigation bar; use tabs or a modal expanded navigation rail.

### Text fields overview https://m3.material.io/components/text-fields/overview
- [standard] Filled text fields by default; outlined only when filled has low contrast; one variant per form.
- [standard] Clearly identify all required fields; at least 20 dp between standard fields.
- [standard] Label text always visible, aligned with input text, short and clear, vertically centred, moving to the top when focused or filled; never truncated or wrapped.
- [standard] Full width only on compact windows; on large and extra-large windows use columns, panes or containers to limit width.
- [standard] Replace supporting text with error text when the field is invalid.

## Extracted guidance (third pass: components)

Parsed from downloaded component content. Rules come from each page's Overview/Guidelines sections. Labels: [standard] = Material states a requirement; [recommendation] = best practice.

### App bars https://m3.material.io/components/app-bars/overview
- [standard] Describe the current page and provide 1–2 essential actions; one action, two if necessary.
- [recommendation] Many actions → toolbar instead; avoid an overflow menu in the app bar when possible.
- [recommendation] To boost a primary action use a filled or tonal icon button, but avoid multiple filled/tonal buttons side by side.
- [standard] Always default height and full window width; avoid changing the container's position or shape.
- [standard] Search bars always include the word "Search"; mobile: up to two trailing icons plus an avatar (four on large screens).

### Cards https://m3.material.io/components/cards/overview
- [standard] The container is the only required element; media, text and actions are optional.
- [recommendation] For content and actions on a single topic, easy to scan with clear hierarchy.
- [recommendation] Elevated, filled and outlined cards are equally legible and functional: pick on style alone.
- [recommendation] Avoid text/icons on images; if necessary ensure contrast and add a scrim or bounding shape.
- [standard] Measurements: 12 dp corner radius, 16 dp left/right padding, max 8 dp between cards, start-aligned labels.

### Chips https://m3.material.io/components/chips/overview
- [recommendation] Buttons for primary choices; chips for secondary choices (refining results, extra options).
- [standard] Input chips: trailing icon required and must remove the chip; 48×48 dp target that doesn't interfere with the primary action.
- [standard] Multi-action chips minimum width 88 dp; 8 dp between chips; 48×48 dp targets.
- [recommendation] Labels ≤ 20 characters; don't mix single- and multi-select behaviour in one chip set on a page.
- [recommendation] Elevated over images or dynamic backgrounds; outlined directly on the page.

### Menus https://m3.material.io/components/menus/overview
- [recommendation] Menu for a temporary set of actions; toolbar when actions must stay on screen.
- [recommendation] Vibrant (tertiary-based) menus are more prominent; use sparingly.
- [standard] If an item is only usable under specific conditions, show it disabled rather than removing it.
- [recommendation] One or two gaps per menu; no gaps in scrollable menus (use a divider).
- [standard] Targets ≥ 48×48 dp; don't put buttons, switches or other direct actions inside a menu item.

### Snackbar https://m3.material.io/components/snackbar/overview
- [standard] Only one snackbar at a time.
- [standard] A single action; "Dismiss"/"Cancel" actions optional.
- [recommendation] Bottom placement, never in front of frequently used touch targets or navigation, above FABs.
- [standard] On web, an auto-dismissing snackbar must also communicate its message inline/near the trigger, or include an action so it doesn't auto-dismiss.
- [recommendation] Dialog instead for high-priority messages requiring action.

### Tabs https://m3.material.io/components/tabs/overview
- [recommendation] Group related content, not sequential content.
- [recommendation] ≤ 4 tabs on compact screens; five or more becomes cramped.
- [standard] Container spans the full window width, tabs equal size, bottom divider separates from content.
- [recommendation] Primary tabs under app bars; secondary tabs below primary when more than one level is needed.
- [standard] Scrollable tabs: first visible tab offset 52 dp from the leading edge; badges ≤ 4 characters including "+".

### Navigation drawer https://m3.material.io/components/navigation-drawer/overview
- [standard] No longer recommended in M3 Expressive; use an expanded navigation rail instead.
- [recommendation] Standard drawers at expanded/large/extra-large breakpoints; modal at compact/medium.
- [recommendation] For 5+ top-level destinations, 2+ hierarchy levels, or quick navigation between unrelated destinations.
- [recommendation] Never combine with another primary navigation component such as a navigation bar; one per breakpoint.
- [standard] Start edge (left LTR, right RTL); a modal drawer is opened from outside and dismissed by selecting an item, tapping the scrim, or swiping toward its anchoring edge.

### Progress indicators https://m3.material.io/components/progress-indicators/overview
- [standard] A determinate indicator must accurately represent progress; indeterminate when the wait is unknown, switching to determinate as information arrives.
- [standard] The 4 dp stop indicator is required on linear determinate indicators when the track has less than 3:1 contrast with its container or surface.
- [recommendation] Match wait time: no indicator under 200 ms, loading indicator 200 ms–5 s, progress indicator over 5 s.
- [recommendation] Multiple items loading: one indicator for the group unless they're activated independently.
- [recommendation] Same variant for the same process throughout a product; mirror linear (not circular) indicators for RTL.

## What still needs doing

- Extract Material 3 foundation rules (colour system and roles, type scale, shape scale, elevation, motion easing/duration, layout grid and window size classes).
- Extract per-component guidance and accessibility from the `/guidelines` and `/accessibility` pages.
- Reconcile m3 guidance with developer.android.com platform guidance where they differ.
- Record Android-specific conventions: system bars, edge-to-edge, back navigation and predictive back, permissions, notifications.
