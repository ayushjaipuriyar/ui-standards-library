---
title: "Atlassian Design System (ADS) — raw extraction"
description: "Source: https://atlassian.design only."
---

:::caution[Unedited extraction]
This page was written by research agents directly from the source documentation. It is **unedited**: expect uneven depth, duplicated rules and extraction artefacts. The reviewed summaries live in **Organisations**.
:::

Source: https://atlassian.design only. Companion curated file: ../atlassian.md
Legend: [standard] = the page states a rule/requirement; [recommendation] = the page advises it.

## Tokens
https://atlassian.design/foundations/tokens
- [standard] Design tokens are the single source of truth to name and store design decisions.
- [recommendation] Search and filter the token library, or use the token picker, to find the right token.
- [recommendation] Read the subpages: Design tokens explained, Use tokens in code, Use tokens in design, Migrate to tokens.

## Accessibility
https://atlassian.design/foundations/accessibility
- [standard] Use design system components as the basis of every experience; they have inbuilt accessibility features and create consistency across apps.
- [standard] Use the same components, patterns and interactions for the same experiences across pages and apps to lessen cognitive load.
- [recommendation] Avoid complex processes and experiences; use similar patterns across apps.
- [recommendation] Use concise and plain language; aim for a reading level of ages 12 to 14.
- [standard] Be inclusive: use inclusive language, don't make assumptions about people's abilities, avoid jargon, metaphors and non-literal phrases.
- [standard] Give people control: enable reflow across all screen sizes, allow adjustment of scale, contrast and colors, respect reduced-motion settings, inform people about high-impact changes before making them.
- [standard] Provide text alternatives: use visible and accessible labels, write clear and concise labels and alt text, include a transcript for videos (on the page or linked).
- [standard] Ensure color is accessible: never rely on color alone to convey meaning; 4.5:1 contrast for regular text, 3:1 for large text and graphics.
- [standard] Use semantic HTML (e.g. header, nav, footer), not div or span, which don't convey meaning.
- [standard] Test apps broadly: with people with disabilities and different technical experience, using different technology and accessibility tools such as Accessibility Insights.
- [standard] Visual disabilities: provide clear, informative alt text and semantic HTML; don't rely on color alone; make contrast accessible.
- [standard] Auditory disabilities: include closed captions and transcripts for videos; make transcripts for audio available.
- [standard] Limited mobility: support keyboard navigation, large selectable targets and correct semantic HTML.
- [standard] Cognitive disabilities: use clear, plain-language wording; break up text with headings, subheadings, bullet points and small paragraphs; make experiences easy to navigate.
- [recommendation] Consider that people are multi-faceted; don't solve for one disability in isolation.

## Content
https://atlassian.design/foundations/content
- [standard] Use the content foundations to ensure clear, concise and consistent language throughout apps.
- [recommendation] Content is at the heart of quality interfaces; use the guidelines on the subpages: inclusive language, style/grammar/punctuation, voice and tone, date and time, designing messages.

## Spacing
https://atlassian.design/foundations/spacing
- [standard] The spacing system is built on an 8px base unit, which determines the scale and ensures visual consistency.
- [standard] The spacing scale is a limited set of values, each a multiple of the base unit, ranging from 0px to 80px.
- [standard] The base unit is `space.100`; every token is a multiple of it and the numeric suffix is the percentage of the base unit (e.g. `space.200` = 200% = 16px).
- [standard] Use space tokens in place of raw pixel or REM values when adding space between components or objects.
- [standard] Token scale: space.0=0, space.025=2px, space.050=4px, space.075=6px, space.100=8px, space.150=12px, space.200=16px, space.250=20px, space.300=24px, space.400=32px, space.500=40px, space.600=48px, space.800=64px, space.1000=80px.
- [recommendation] Negative tokens (`space.negative.025` to `space.negative.400`, -2px to -32px) exist in code for breaking out of padding or overlapping; before using them, see if the Bleed primitive fits.
- [recommendation] Small values (0–8px) for compact UI: gaps between small icons and text, padding of small components (badges, icon buttons, table cells), gaps between repeating elements, padding within inputs, vertical spacing within cards, gap between trigger and elevated element.
- [recommendation] Medium values (12–24px) for larger, less dense UI: padding of larger components (buttons), avatar/large icon to content, vertical spacing in cards, items in less dense or larger components.
- [recommendation] Large values (32–80px) for the largest UI pieces and layout: page content spacing (e.g. top of page to header), alignment within larger content (e.g. Flag).
- [recommendation] Group by similarity: give similar items similar spacing.
- [recommendation] Group by proximity: put related objects closer together and unrelated ones further apart.
- [recommendation] Create order and hierarchy: use scale and whitespace to rank elements, not equal visual weight everywhere.
- [recommendation] Introduce visual rhythm: patterns of alternating elements and whitespace guide scanning; variation creates attention and contrast.
- [recommendation] Use optical adjustment: adjust within the spacing scale using visual intuition to balance elements, rather than using standard spacing blindly.

## Grid
https://atlassian.design/foundations/grid
- [standard] Grid arranges content within the main content area of an Atlassian app; in Figma it uses layout guides, in code it is built from primitives (box, stack, inline).
- [standard] For everything outside the main content area, including navigation and panel, use the layout component.
- [standard] Grid basics: 12 columns divide the main content area horizontally; gutters are the gaps between columns; margins are the space between outer columns and the edge of the main content area.
- [standard] Align content within the main content area across any number of columns required (e.g. span 12, 6 or 4; centered blocks can span 8, 10 or 12).
- [standard] Don't allow content to overflow into gutters or margins; it breaks visual alignment and makes layouts unpredictable.
- [standard] Align content containers (cards, images, text blocks, tables, forms) to grid columns.
- [standard] Small elements, such as buttons and icons, do not need to align to the grid; use space tokens to manage the space between and within them.
- [standard] Only top-level containers need to align to the grid; use space tokens for elements inside them (e.g. card contents, table columns).
- [standard] Overlays (modals, tooltips, dropdown menus) sit outside the grid because they float above page content.
- [recommendation] Space tokens are recommended for aligning content within containers; an internal grid is possible but the Figma grid component is intended only for the main content area.
- [standard] Breakpoints are based on viewport width, not the width of the main content area; showing or hiding side navigation or a panel does not change the breakpoint.
- [standard] Default breakpoints (verify in your app, as values may differ): mobile `xxs` 320–479px, 2 columns, gutters space.150 (12px), margins space.200 (16px); tablet `xs` 480–767px, 6 columns; tablet `s` 768–1023px, 6 columns; desktop `m` 1024–1439px, 12 columns, gutters space.200 (16px), margins space.400 (32px); desktop `l` 1440–1767px, 12; desktop `xl` 1768+px, 12.
- [recommendation] Design for at least two device sizes from the table, preferably more, and always include mobile (`xxs`).
- [recommendation] Fixed grids have a maximum width and are centered; fluid grids fill the available space and should be used sparingly (very long text lines at large viewports can break visual relationships).
- [standard] When the main content area is smaller than the maximum width, fixed grids behave like fluid grids.
- [standard] Fixed-wide has a maximum width of 1296px including margins and is the default for most experiences (e.g. dashboards, directories, search results).
- [standard] Fixed-narrow has a maximum width of 864px including margins and is for long-form content such as blogs and articles (limit line length); some elements such as headers may break out.
- [standard] Use fluid grids when content expands horizontally with no natural maximum width (e.g. kanban boards, whiteboards).

## Color
https://atlassian.design/foundations/color
- [standard] Saturated colors can infuse meaning, highlight UI, or create associations with similar colored UI.
- [standard] Neutral colors apply to most backgrounds, text and shapes; they usually carry no meaning, though they can imply things like disabled states; there are dedicated neutrals for light and dark mode.
- [standard] Alpha colors have varying transparency/opacity, helping UI adapt to different background colors and elevations.
- [standard] Apply colors via design tokens rather than choosing a shade or value; every token has a description.
- [standard] Color token names start with `color`, followed by the property applied to (background, border, icon), then modifiers: color role, emphasis level, interaction state.
- [standard] Roles: `neutral` for default text and secondary UI (secondary buttons, navigation); `brand` for primary actions or brand elements; `information` for informative UI or in-progress; `success` for favorable outcomes; `warning` for caution to prevent mistakes; `danger` for danger or serious error; `discovery` for something new (onboarding, new features); `accent` for colors with no specific meaning (gray, red, green, blue, yellow, orange, teal, purple, magenta, lime); `inverse` for UI on bold emphasis backgrounds; `input` for form fields.
- [standard] Don't use an accent when the color has semantic meaning.
- [standard] Emphasis determines contrast against the default surface, from subtlest to boldest.
- [standard] Use inverse tokens (text, borders, icons) on bold backgrounds; special `warning.inverse` tokens exist for yellow bold warning backgrounds to pass WCAG AA.
- [standard] Use hovered, pressed, selected, focused or disabled tokens for interaction states.
- [standard] A selected state persists to show the current choice; a focused state shows where keyboard/input focus is.
- [standard] Use `color.background.selected`, `color.text.selected`, `color.icon.selected` or `color.border.selected` to communicate selection.
- [standard] Use `color.border.focused` only for focus indicators.
- [standard] Don't use link, brand or focused tokens to communicate selection.
- [standard] When an element is both selected and focused, preserve the selected treatment and add the focus indicator.
- [standard] Pair selected colors with another visual cue (checkmark, underline, border, shape change) so selection isn't conveyed by color alone.
- [standard] Hovered and pressed states are temporary; use the matching `hovered`/`pressed` token and keep a selected item recognizable during interaction.
- [recommendation] There are no dedicated hovered/pressed icon tokens; use a subtle neutral background to indicate state changes.
- [standard] Contrast: 3:1 for UI essential to understanding and text 24px or larger (WCAG 1.4.11); 4.5:1 for text smaller than 24px (WCAG 1.4.3).
- [standard] Two color themes, light and dark; each token maps to a different value per theme; if using tokens you don't map your own values.

## Typography
https://atlassian.design/foundations/typography
- [recommendation] Principles: optimize for readability, create visual harmony, contextualize for different users.
- [standard] Use Atlassian Sans and Atlassian Mono for all in-app experiences; apps not yet on the refreshed system use system fonts via modernized or legacy systems.
- [standard] Charlie Sans is the brand font, only for expressing the Atlassian brand such as marketing.
- [standard] Text styles (design/Figma) and typography tokens (code) are made of font family, font size and line height.
- [recommendation] Use heading, body and code styles and tokens; use heading and text components in code.
- [standard] Typography tokens use rem units, not pixels: 1rem = browser default 16px; rem scales with the root element size, improving responsiveness and accessibility.
- [standard] Use headings for page titles or subheadings; use heading styles rather than bold or a font-size change because they matter for accessibility.
- [standard] Heading levels (h1–h6) must be used in descending sequence; only one h1 per page (usually the page title); don't skip a level.
- [recommendation] Heading sizes by context: XXL/XL for brand and marketing; XL/L for page titles; M for large components such as modals (balances Body M); S/XS for small components such as flags; XXS sparingly with Body S for fine print.
- [standard] Heading tokens: `font.heading.xxlarge` bold 32/36px, `.xlarge` 28/32, `.large` 24/28, `.medium` 20/24, `.small` 16/20, `.xsmall` 14/20, `.xxsmall` 12/16 (all bold).
- [recommendation] Body sizes by context: Body L for long-form content (blogs), Body M (default) in components or limited space, Body S sparingly for secondary content such as fine print or semantic messaging.
- [standard] Body tokens: `font.body.large` regular 16/24px (paragraph spacing 16px), `font.body` regular 14/20px (12px), `font.body.small` regular 12/16px (8px).
- [standard] Paragraph spacing exists in Figma text styles only; in code use separate text components per paragraph and the stack component.
- [recommendation] Weights: Regular for generic paragraphs and medium text in components; Medium for alignment with iconography, most components, and text beside line icons; Bold sparingly for differentiation or emphasis.
- [standard] Metric tokens (bold): `font.metric.large` 28/32, `.medium` 24/28, `.small` 16/20.
- [standard] `font.code` regular 12px/20px for code blocks; inline code follows its container's text settings and is relative to its font size (12.25px at 14px container), with line height equal to font size.

## Motion
https://atlassian.design/foundations/motion
- [recommendation] Principles: Human (subtle, rhythmic, intuitive, warm not mechanical); Clarity (a clarifying layer, not decoration); Accessible (honors reduced-motion settings, offers low/no-motion options); Performant (never adds friction to getting work done).
- [standard] Every motion event is defined by duration, easing curve and animated property.
- [recommendation] Interactions (hover, press): 50–150ms.
- [recommendation] Transitions (enter, exit, move; e.g. modals, panels): 150–400ms; larger elements generally need longer durations.
- [recommendation] Easing curves: ease-out bold `cubic-bezier(0, 0.4, 0, 1)` for elements arriving (Panel, Flag); ease-in-out bold `cubic-bezier(0.4, 0, 0, 1)` for scaling Modals or repositioning; ease-in practical `cubic-bezier(0.6, 0, 0.8, 0.6)` for exits; ease-out practical `cubic-bezier(0.4, 1, 0.6, 1)` for everyday entrances (Popup, hover fades).
- [standard] Motion properties: scale, fade, slide (X/Y), color.
- [recommendation] Use semantic motion tokens (context + motion type + tempo, e.g. `motion.popup.enter` packages duration + easing + properties) before base token options.
- [recommendation] Match motion to the element's function: keep core UI fast and subtle; make feedback states slightly more expressive.
- [recommendation] Align duration and expression to size: small elements fast and understated; larger elements more time and expression.
- [recommendation] Maintain UI context: ask whether removing the motion loses information or context; use motion to direct attention, give feedback or reinforce brand moments.
- [recommendation] Check for workflow friction: walk through the full flow with motion enabled; if an animation doesn't support the task, shorten it via easing and duration.
- [recommendation] Don't make users wait without reason; avoid motion that blocks the next step in a flow.
- [recommendation] Tone down motion for frequent experiences: high-frequency interactions (hover, button press, list items) near-instant, under 150ms; reserve longer, expressive motion for onboarding, first-run or milestone celebrations.
- [recommendation] Start motion immediately to avoid perceived lag; make exits faster than entrances; if motion feels slower without helping understanding, shorten or remove it.
- [recommendation] One focal animation at a time.

## Iconography
https://atlassian.design/foundations/iconography
- [standard] Atlassian icon style: 1.5px stroke width, rounded corners paired with sharp interior corners, square line caps.
- [recommendation] Design for universal understanding: use widely recognized symbols and established metaphors, avoiding culture- or language-specific aspects.
- [recommendation] Balance simplicity and detail for legibility at small sizes.
- [recommendation] Maintain visual harmony: consistent size, shape and style across the set.
- [recommendation] Use icons intentionally: support icons with text labels wherever possible and avoid unnecessary icons.
- [standard] Use existing icons to stay consistent and familiar; don't create a new icon when a suitable one already represents the same metaphor.
- [recommendation] Use simplified shapes with the minimum detail needed; excess detail distracts at small sizes.
- [recommendation] Use symbols with clear, established associations that represent the concept.

## Illustrations
https://atlassian.design/foundations/illustrations
- [recommendation] Use illustrations to guide users through tasks, explain workflows, or provide context in empty and error states.
- [standard] Types: Spot (single concept; empty/error states, celebrating wins; colorful adds emphasis, neutral for common tasks), Low-fidelity UI (onboarding, spotlight tours, complex workflows; basic shapes, sharp corners, mostly gray tones; don't use real screenshots in product), Ambient pattern (texture and brand personality as backgrounds for messages or promotional areas).
- [recommendation] Decide if an illustration is really necessary; visuals should support the user's goal and context, not be purely decorative.
- [standard] Use illustrations to support copy and surrounding elements, not to replace them.
- [standard] Avoid excessive illustrations, which increase cognitive load; consider icons, copy or ambient patterns first.
- [standard] Don't use collage-styled or purely decorative images in product; collage is for marketing landing pages and communications only.
- [standard] Use meaningful spots, low-fidelity UI or ambient patterns for in-product illustrations.
- [recommendation] Most cases call for existing brand assets; custom illustrations for big launches or complex new features, involving creative and motion teams.
- [recommendation] Other visual aids: avatars for users/entities, icons for actions and concepts with text labels, logos for branded products, the image component for photos with dark mode and responsive scaling.

## Logos
https://atlassian.design/foundations/logos
- [standard] A logo can be a word, an image, or both; assets combine logomarks (icon portion), wordmarks (name) and straplines or secondary text.
- [standard] Use `Atlassian` as alt text for the company logo in digital experiences.
- [standard] When using straplines: always center app names under the logo, don't scale the logo below 280px wide, and write Atlassian and the app name in alt text.
- [standard] Attribution logos (product/property logomark + Atlassian strapline) only when the Atlassian context is not clear (e.g. advertisements, videos, white papers), not on Atlassian properties or in product UIs; never compose your own or deconstruct official assets; write the product/property name and Atlassian in alt text.
- [standard] Property logos: on white, the program name is neutral with the logo in primary blue; on darker backgrounds both are white; write Atlassian and the property name in alt text.
- [standard] App (product) logos: glyph chosen for functionality, tile color refers to its collection; use when the Atlassian context is clear, otherwise use an attribution logo; write app names in alt text.
- [standard] Logomarks: use the logo component's icon variant in product experiences; use a logomark alone only when context is very clear, pairing with descriptive text where possible; write Atlassian or the app/property name in alt text.
- [standard] Don't alter the logo component's sizes or the logomark's pre-defined radius (except on external sources such as Apple apps or Google Marketplace that require specific container shapes); never nest logomarks inside additional containers.
- [standard] Align logomarks middle with copy shorter than the container; top-align or stack below center-aligned when the copy is taller; in lists align app logos by the logomark portion's height or width.
- [standard] Surround logos outside app UI with clear space free of type, graphics and other elements.
- [standard] Minimum clearance for the Atlassian logo is defined by the capital "A" of the wordmark; for app logos by the height and width of the wordmark.
- [standard] Logos come in three color options: Brand, inverse and neutral.
- [standard] Don't edit or place logos in ways that reduce clarity or legibility; don't use unapproved color combinations, a drop shadow, or place logos on complex backgrounds.
- [standard] Don't adjust the radius of product logo icon backgrounds; allow breathing room around them; don't add unnecessary containers.

## Elevation
https://atlassian.design/foundations/elevation
- [standard] Elevations are layered surfaces (surface + shadow) that form the foundation of the UI and can guide focus or indicate scroll/drag.
- [standard] Four levels: Sunken, Default, Raised, Overlay, plus an Overflow elevation for special cases.
- [standard] Sunken is the lowest; it creates a backdrop/well (e.g. Kanban columns) and must only be used on the default surface level, never on raised or overlay; use whitespace or borders otherwise.
- [standard] `elevation.surface.sunken` is opaque and darkens in both light and dark modes (use as a backdrop to group content); `color.background.neutral` is transparent, darkens in light mode and lightens in dark mode (adapts to elevations).
- [standard] Default is the baseline flat surface (e.g. Confluence page); use `elevation.surface` as the starting point for body content; pair with a border for flat cards.
- [standard] Raised sits slightly higher, reserved for movable cards (Jira, Trello) and in special circumstances for hierarchy or emphasis; always pair `elevation.surface.raised` with `elevation.shadow.raised`.
- [recommendation] Use raised elevations intentionally; if used for emphasis, limit to one section or focal point.
- [standard] Don't use raised elevations to group content when a border or whitespace would suffice; they create visual noise.
- [standard] Overlay is the highest, for UI over other UI (modals, dialogs, dropdowns, floating toolbars, floating single-action buttons); always pair `elevation.surface.overlay` with `elevation.shadow.overlay`; overlays can stack on overlays.
- [standard] Overflow is a shadow indicating content has scrolled outside the view (vertical or horizontal); if box shadows aren't feasible, combine `elevation.shadow.overflow.spread` and `elevation.shadow.overflow.perimeter`.
- [standard] Use hovered/pressed elevation tokens for interaction states; alternatively transition elevations (default→overlay on hover, default→raised on press) but only for default and raised, sparingly, and not for very small UI.
- [standard] Don't combine elevation transitions with hovered/pressed tokens; use one or the other.
- [standard] Use overlay elevation for any UI being dragged; it returns to its original elevation after.
- [standard] When scrollable content is cut off, apply a border (default) or overflow shadow (when a border could be missed, e.g. very small UI or bordered tables) at the cutoff, with the appropriate surface token.
- [standard] Always pair matching surface and shadow tokens; don't mix different shadow and surface elevation tokens.
- [standard] Elevation surfaces use the neutral palettes; swap for another solid background token only when a different color is required, and then follow the color interaction-state behavior.
- [standard] Avoid excessive raised/overlay elevations; group related floating buttons into one floating toolbar rather than having multiple floating buttons side by side.
- [standard] Check contrast ratios, especially for UI on overlay surfaces in dark mode; don't assume light-mode accessibility carries over.
- [standard] Z-index stacking: 100 none; 200 Atlassian navigation (default); 300 inline dialog (overlay); 400 popup (overlay); 500 blanket (none); 510 modal (overlay); 600 flag (overlay); 700 spotlight (overlay); 800 tooltip (none).

## Border
https://atlassian.design/foundations/border
- [standard] Borders define boundaries and add emphasis via width + color tokens; width controls prominence, color provides meaning; pair them to communicate purpose.
- [standard] `border.width` (1px) is the default for standard component borders and dividers; `border.width.selected` (2px) indicates selection (active tab, chosen item); `border.width.focused` (2px) is the focus ring width. Values may change.
- [standard] Always pair the right width token with the right color token.
- [standard] Always pair `border.width.selected` with `color.border.selected`; for drag-and-drop destinations use Pragmatic drag and drop's drop-indicator components (placement, not persistent selection or focus).
- [standard] Always pair `border.width.focused` with `color.border.focused`; in code use the Focusable component for custom interactive elements, in design the Focus Ring component from the Figma library.
- [standard] For subtle backgrounds, pair with an accent border to meet the 3:1 contrast requirement.
- [standard] Start with the supplied treatment when an ADS component owns the boundary or focus ring; inspect the rendered boundary and focus styles in the host page and check consumer/host overrides.
- [standard] For selectable controls check each state separately: selected without focus, focused without selection, selected with keyboard focus; keep selection visible when focus is added; check keyboard behavior across supported themes.

## Radius
https://atlassian.design/foundations/radius
- [standard] Radius tokens standardize corner roundness; pair with focus radius tokens to show which element is active.
- [standard] `radius.xsmall` 2px: badges, checkboxes, avatar labels, keyboard shortcuts.
- [standard] `radius.small` 4px: labels, lozenges, timestamps, tags, dates, tooltip containers, imagery inside a table, compact buttons.
- [standard] `radius.medium` 6px: interactive elements such as buttons, inputs, text areas, selects, navigation items, smart links.
- [standard] `radius.large` 8px: cards, in-page containers, floating UI, dropdown menus.
- [standard] `radius.xlarge` 12px: full-page containers, large containers, modals, Kanban columns, tables.
- [standard] `radius.xxlarge` 16px: video player containers.
- [standard] `radius.full` 999px: circular elements such as avatars, names, user-related UI, emoji reactions, pill-shaped elements.
- [standard] `radius.tile` (calculated 25%): exclusively for the tile component system (icon tile, object tile); not outside tiles.
- [standard] Focus ring: offset 2px from the component's bounding box; corner radius is always the component's base radius + 2px.
- [standard] In code, use the Focusable component for custom components; the 2px offset and radius calculation are handled automatically, so never apply a separate radius token for focus.
- [standard] In design, use the dedicated focus radius tokens: `radius.focus.xsmall` 4px, `.small` 6px, `.medium` 8px, `.large` 10px, `.xlarge` 14px, `.xxlarge` 18px (each base + 2). Values may change.

## Design tokens explained
https://atlassian.design/foundations/tokens/design-tokens
- [standard] Design tokens are name/value pairings representing small, repeatable design decisions (color, font style, whitespace, motion).
- [standard] A theme is a collection of token values for a look or style; themes switch color schemes and styles using a single set of tokens (light, dark, high-contrast; also non-color themes like density, reduced motion, custom typography).
- [recommendation] Use tokens so global theming, responsive design and user customization are possible, decisions are streamlined, and changes apply once across the system instead of find-and-replacing hard-coded values.
- [standard] Token name anatomy: foundation (visual attribute, e.g. color, elevation, space) → property (UI element applied to, e.g. border, background, shadow) → modifier (color role, emphasis or interaction state; optional, e.g. `color.text` is default body text).
- [recommendation] Choose tokens based on meaning, not specific values.
- [standard] Don't use a token just because the colors appear to match; this can break the experience in other themes.
- [standard] Opacity tokens: use `opacity.disabled` for disabled interactive images such as avatars, and `opacity.loading` for content under a loading spinner.
- [standard] Space tokens reduce decision making and give consistent horizontal and vertical spacing; typography tokens include font family, size, weights and line heights for all text styles.

## Use tokens in code
https://atlassian.design/foundations/tokens/use-tokens-in-code
- [standard] Install `@atlaskit/tokens` and use the linting rules; installing it alone does not mount the theme CSS.
- [standard] Theming must be initialized by the Atlassian application and by any Marketplace app extending its experience.
- [standard] For client-rendered apps not already using `AppProvider` or another supported theme initializer, call `setGlobalTheme` once at startup, e.g. `setGlobalTheme({ light: 'light', dark: 'dark', colorMode: 'auto' })` (current defaults, so `setGlobalTheme({})` is equivalent).
- [standard] Verify theming in the app HTML via `data-theme` and `data-color-mode` attributes (e.g. `data-theme="light:light dark:dark spacing:spacing typography:typography" data-color-mode="light"`).
- [standard] For Connect and Forge apps follow their dedicated theming resources; for SSR use the SSR theming utilities.
- [standard] Use the `token()` function rather than raw CSS custom properties; it ensures prefixes, type checking and linting (it warns on unknown tokens), e.g. `token('color.background.neutral')` → `var(--ds-background-neutral)`.
- [recommendation] Migrate large numbers of values with the codemod.
- [standard] `token()` takes an optional fallback value; during migration it is recommended to omit it because the build-time Babel plugin supplies the default light-theme value automatically.
- [recommendation] If a token value doesn't perfectly match a raw value, prefer the token value; if no appropriate token exists for a value that must be kept, leave the value unchanged rather than adding a fallback. Fallbacks were mostly used historically for large migrations and are no longer recommended.
- [standard] Add the Babel plugin `@atlaskit/tokens/babel-plugin` (also to Compiled's `transformerBabelPlugins`) to optimize runtime performance; it replaces `token()` calls with CSS values (`var(--ds-space-200, 1rem)`).
- [standard] Remove existing token fallbacks once migration is complete and themes are enabled (prerequisites: Babel plugin with `shouldUseAutoFallback: true`; ADS themes applied). Steps: set `shouldForceAutoFallback: true` with `forceAutoFallbackExemptions` for unthemed categories; run `@atlaskit/codemod-cli` `remove-token-fallbacks` preset with `--forceUpdate --addEslintComments --skipTokens` as appropriate (radius tokens are automatically exempted).
- [standard] Use the `@atlaskit/design-system/no-unsafe-design-token-usage` ESLint rule with `fallbackUsage: 'none'` to prevent new fallbacks.
- [standard] Stay up to date with ESLint (CSS-in-JS) and Stylelint (CSS/Less/Sass) design-system plugins, which warn about deprecated tokens; enable `ensure-design-token-usage`, `no-unsafe-design-token-usage` and `no-deprecated-design-token-usage`.

## Use tokens in design
https://atlassian.design/foundations/tokens/use-tokens-in-design
- [standard] Use the Figma libraries with design tokens built in as styles and components.
- [standard] Use the Atlassian Design Tokens Figma plugin to find and apply tokens; (Atlassian employees) use the plugin to convert old files and generate dark-mode designs.
- [recommendation] Preview new colors and styles in-app during migration with the Chrome plugin (Atlassians only); they only appear officially after the app releases changes post-testing.

## Migrate to tokens
https://atlassian.design/foundations/tokens/migrate-to-tokens
- [standard] Teams apply and test tokens across an experience before releasing new colors (dark mode) or other tokens publicly.
- [standard] Designers use Figma libraries with updated colors, tokens and themed components, plus the Figma plugin to migrate styles and preview dark mode.
- [standard] Developers: (1) set up theming, (2) update design system components to the latest versions (tokens built in), (3) replace raw CSS values with tokens (the codemod speeds this up).
- [standard] Use `@hypermod/cli` with the `theme-to-design-tokens` transform for CSS-in-JS and `css-to-design-tokens` for vanilla CSS/Sass/Less; the codemod only suggests tokens, so manual review is required.
- [standard] Test changes by toggling themes in the app with the Chrome extension (Atlassians only).

## Inclusive language
https://atlassian.design/foundations/content/inclusive-writing
- [standard] Inclusive language is an approach that avoids assumptions and stereotypes and treats people with respect, not just a list of good/bad words.
- [standard] Use plain language; simple wording is more inclusive and helps people finish tasks faster and more successfully.
- [standard] Don't use metaphors, idioms or jargon.
- [standard] When you can't ask someone's preference, use person-first language (e.g. "people with disabilities"); ask whenever possible since some prefer identity-first language (e.g. many Deaf people).
- [standard] Don't use phrasing that assumes how people experience the app; avoid claims about how easy an experience is (e.g. prefer "Set up your new project in a few steps" over "It's easy to set up a new project").
- [standard] Metaphors and idioms are confusing for a global audience, hard to translate and an unnecessary barrier; be accurate and literal.
- [standard] Describe people clearly, using how people describe themselves; be specific about racial and ethnic groups rather than vague terms; prefer e.g. "people who use assistive technology" when accurate.
- [standard] Don't modify phrases to make differences sound positive; terms like "differently abled" are patronizing.
- [standard] Words related to disabilities (view, watch, see; enabled, disabled) are not microaggressions; avoid using them in a negative context, but keep them if they make things clearer. Prefer alternatives to "disabled" such as "turned off" or "unavailable" where possible.
- [standard] Use the pronouns a person tells you; if unknown, use they/them, which is more gender inclusive.
- [standard] If images provide information, always include alt text; consider how it changes the screen-reader experience (accurate, not too wordy, informative enough); use the same alt text for the same visuals, and be concise for repetitive elements like iconography.
- [standard] Use accurate, descriptive language for content, links and labels; don't keep visual labels short while hiding descriptive information behind an aria-label.
- [standard] Don't use vague promotional language; describe features accurately.
- [standard] Describe tasks accurately (e.g. "Create project (step 1 of 3)").
- [standard] Gather form information thoughtfully: avoid pre-defined categories, don't ask for more than necessary, offer "not to answer" or self-defined answers for identity information, avoid setting a group as the default option, and use a single "Full name" field instead of first/last/salutation.

## Style, grammar, and punctuation
https://atlassian.design/foundations/content/language-and-grammar
- [standard] Use the full name of features and apps in customer-facing copy; don't use 'e.g.', 'i.e.', 'etc.' or '&' (not localization friendly, confusing for assistive tech).
- [standard] Don't use apostrophes for plural abbreviations (1990s, DVDs, not 1990's, DVD's).
- [standard] Avoid articles (a, an, the) in buttons, labels and action-based headings ("Create password").
- [standard] Bold key phrases; use bold when referring to static UI elements (menu items, buttons, headings); use italics if bold is needed but unsupported.
- [standard] Use sentence case in all titles, headings, menu items, labels and buttons; capitalize proper nouns.
- [standard] Use contractions where possible (friendly, conversational tone) and curly apostrophes in UI copy.
- [standard] Pronouns: use the ones a customer provides; if unknown, avoid gendered pronouns or use they/their rather than his/her or he/she.
- [standard] Headings: sentence case, no bold or italics, no periods, reconsider question marks (rephrase as statements), phrase with an action verb, avoid gerunds. Articles aren't always needed in UI headings (they suit conversational sections like marketing and empty states).
- [standard] Use italics sparingly (hard to read), never in hyperlinks; use for UI elements that might change (field names, user input) or emphasis when bold is unsupported.
- [standard] Lists: limit to 6 items or fewer (split into multiple lists), phrase items in parallel. Bulleted lists for unordered options, no commas/periods at the end; fragmented items lowercase without a closing period and with a lead-in sentence and colon; complete-sentence items capitalized with a closing period, no lead-in colon. Numbered lists for ordered tasks: capitalize the first word, end items with a period.
- [standard] Use monospaced text for file or directory names (attributes, strings, admin and developer docs).
- [standard] Numbers: use digits in most cases; exceptions: a number starting a sentence is written out; common expressions are written out; in long-form/formal content write out one to nine; write out "zero" and "one" if they could be confused with L, I, O.
- [standard] Number ranges use "to", not a hyphen (except when space is limited); numbers out of another use "of" (Step 1 of 2, not 1/2); use a comma for thousands (4,500).
- [standard] Use US English in UI copy and code, checked against Merriam-Webster (color, organization, labeled).
- [standard] Avoid truncation: shorten messages or wrap text; test at multiple screen widths and magnification; if unavoidable (user-generated content, icon buttons) use a tooltip with the full text; ADS ellipses sit without a space next to the last visible character.
- [standard] Use sentence case for UI element names even if the UI doesn't; bold UI elements in a step (both name and icon if it has one); avoid the ">" symbol (read as "greater than") and use "then" (e.g. "Go to **More**, then **Link work item**").
- [standard] Use active voice whenever possible: it emphasizes the actor and is shorter, clearer, friendlier, more conversational.
- [standard] Minimize pronouns; when advising a user, indicating ownership, or in error messages, "you/your/we" gives a friendlier tone. Use "Your projects", not "My projects".
- [standard] Use present tense for instructions and messages ("We can't load…", not "We couldn't load…"); past tense for completed actions (error headings, success flags: "Upload failed", "File created").
- [standard] Apostrophes: before the "s" for singular, after for plural; for a singular word ending in s, add "'s" (James's); use curly apostrophes.
- [standard] Don't use colons at the end of headings; use them to introduce a bulleted list or series of steps.
- [standard] Use an Oxford (serial) comma in lists.
- [standard] Dashes: use sparingly in UI; spaced em dashes; rewrite the sentence if possible; never use a dash/hyphen for number ranges (use "to"); use non-breaking spaces around the dash.
- [standard] Hyphens: join two or more words describing a noun into a compound modifier; exceptions after "very" or "-ly" adverbs; don't hyphenate standard words like autocorrect, coworker, preexisting; use a hyphen when it prevents confusion (re-sign vs resign).
- [standard] Ellipsis: no spaces between periods, use the symbol (…) not a string of periods; for omitted parts of a long quote, include spaces on either side.
- [standard] Avoid exclamation marks in UI copy and minimize them in marketing; never more than one per page.
- [standard] Periods: use at the end of complete sentences (including helper text, messages, notifications); no periods in headers, titles, tooltips, field descriptions and menu names (even full sentences; exception if more than one sentence); only in bulleted lists for complete-sentence items; one space after a period; if a link ends a sentence, include the period but don't hyperlink it.
- [standard] Quotation marks: in UI use single curly quotes (unless code or a semantic reason for straight quotes); in body/long-form use double quotes for speech and direct quotes (not italics) and single quotes for a defined word; don't use quotes to emphasize UI elements, page titles and objects (use bold).

## Voice and tone
https://atlassian.design/foundations/content/voice-tone
- [standard] Voice is Atlassian's personality: Bold, Optimistic, Practical with a wink. Tone changes with the situation (error vs success).
- [recommendation] Ask what the user's emotional state is and where they are on their journey to balance the traits.
- [recommendation] Bold: offer best practices or just enough help, give accurate information, understand struggles and desired outcomes. Be more bold for confident/interested/trusting users (power users, admins, daily users); less bold for apprehension, confusion, annoyance, fear, anger (new or trial users, new concepts).
- [recommendation] Optimistic: focus on what's important in the moment, weave a consistent story and vocabulary across apps, create a seamless familiar flow, keep people in the loop. More for ambitious/inspired/curious/admiring users; less for anticipation, feeling unsupported, confused, uncertain.
- [recommendation] Practical: get to the point, be clear, accurate and concise, be understandable to anyone anywhere regardless of culture or language. More practical for overwhelmed, unsure, hesitant, stressed people (deadlines, blocked by errors, new/occasional users, new features).
- [recommendation] The "wink" needs discernment in UI (vs marketing) and isn't always appropriate; use it for successful, joyful, proud, relieved moments (power users, social interactions, success messages).
- [recommendation] Principles: Inform to build trust, Empower to inspire action, Encourage people along the path, Motivate by showing possibilities, Satisfy by meeting expectations, Delight with unexpectedly pleasing experiences.
- [recommendation] Inform to build trust: tell people only what they need in the moment; tone down boldness when someone is new or confused; let people know where they are and what the app will do.
- [recommendation] Empower to inspire action: educate at pivotal times, give best practices and next steps, suggest ways to improve or decide.
- [recommendation] Encourage along the path: offer waypoints, help and support; be human; reveal information gracefully.
- [recommendation] Motivate by showing possibilities: consider why someone would want this, show possibilities with examples or the ideal state, describe the end result, focus on the solution more than the problem.
- [recommendation] Satisfy by meeting expectations: at minimum be practical; give quick, thorough answers and instructions rather than trying to lead or delight; tell people what they need and get out of the way.
- [recommendation] Delight: little flourishes, not humor or cheekiness; ask whether it's appropriate and understood by a global audience; once may amuse, a dozen times may annoy.

## Date and time
https://atlassian.design/foundations/content/date-time
- [standard] Date/time formatting is tied to locale and account settings, so what a customer sees may differ from these guidelines.
- [standard] Never localize date/time strings manually; use the programming language's i18n library, which formats according to the customer's detected or selected locale.
- [standard] Engineers must not hardcode date and time references/strings.
- [standard] Specify which date format length (full, long, medium, short) is needed at handover.
- [standard] Atlassian uses US date formatting (e.g. January 12, 2028). Full = weekday, month, day, year; long = month, day, year; medium = abbreviated month, day, year (only when space is limited); short = digits.
- [standard] Avoid short dates in most cases (order varies by country); if used, use ISO 8601 YYYY-MM-DD.
- [standard] Abbreviate months and days with their first 3 letters.
- [standard] Don't use ordinal numbers (1st, 2nd, 3rd) in dates.
- [standard] Date ranges use "to", not hyphens (screen readers say "hyphen"); exception: financial years (FY2008-09). Use "and" after "between".
- [standard] Show time in digits; use a colon between hours and minutes; don't hardcode time.
- [standard] Time lengths: full = hour, minutes, seconds and spelled-out time zone; long = with zone initials; medium = hour, minutes, seconds; short = hour and minutes; 24-hour format for serious communications (outages, security), mostly system-driven.
- [standard] For timestamps, graph labels or durations, avoid leading zeros (5:29, not 05:29), colon with no surrounding spaces.
- [standard] Use lowercase "a.m."/"p.m." with periods and a space after the time (6:30 a.m.).
- [standard] Time ranges: use a.m./p.m. once if entirely morning or evening (6:30 to 10 p.m.), both if crossing (10 a.m. to 2 p.m.).
- [recommendation] Use "noon", "midday" or "midnight" instead of "12 am"/"12 pm" where suitable.
- [standard] Avoid "fortnightly" and "bi" prefixes for months/years; write "every 2 weeks", "twice a month" or "every 2 months", "twice a year" or "every 2 years".
- [standard] Relative times ("ago"/"in") round to the largest or most recent unit, and always provide a way to see the actual timestamp, usually a tooltip. Past: "just now", "a minute ago", "x minutes ago", "1 hour ago", "yesterday", "x days ago", "1 week ago", then a date stamp. Future: "shortly", "In 1 minute", "In x minutes", "In 1 hour", "In x hours", "tomorrow", "In x days", "In 1 week", then a date stamp.
- [standard] Capitalize months, days, and historical periods; capitalize institutional holidays, religious days and public events.
- [standard] Avoid apostrophes in UI copy and in developer/support documentation; in casual writing an apostrophe may replace missing numerals ('70s).

## Designing messages
https://atlassian.design/foundations/content/designing-messages
- [recommendation] Good messaging reflects the app's voice and builds a relationship with the audience; bad messaging can make people leave.
- [standard] Use the message type that fits the task: information (motivate), error (a problem occurred; say what to do next), success (celebrate), warning (advanced notice of potential change that may cause data loss or an error state), feature discovery (a new feature).
- [standard] Choose the component by message type: empty state (information, success, feature discovery), banner (information, warning, error), flag (all four), section message (information, warning, error), inline message (all four), modal dialog (information, warning), spotlight (feature discovery).
- [standard] Empty states show when there is nothing to display (no tasks, cleared inbox, no search results); can be full-screen or within panels, tables and containers.
- [standard] Use banners only for critical system-level messaging, e.g. warnings about loss of data or functionality; they appear at the top and shift content below.
- [standard] Use flags for confirmations, alerts and acknowledgments that require minimal interaction; they overlay content at the bottom left, emerging from the navigation sidebar.
- [standard] Use section messages to alert about something in a specific section; they appear above the affected area.
- [standard] Use inline messages to alert people to a required action or important information; they consist of icon, message and sometimes secondary text.
- [standard] Use modal dialogs to present a short-term task; they display in a layer above the page.
- [standard] Use spotlights to bring attention to a specific part of the UI to educate about key features or workflows.
- [standard] Use the right color role and matching icon: e.g. yellow implies warning, green success; informative = blue circle i, success = green check, warning = yellowish triangle exclamation, danger = red diamond exclamation, discovery/new = purple circle question mark.

## Accents
https://atlassian.design/foundations/color/accents
- [standard] Accent colors differentiate interface elements (sticky notes, color pickers, project icons) and communicate no specific meaning, unlike success or warning.
- [standard] Use accents where users choose a color for their content or where color helps categorize content.
- [standard] There are 10 accent colors: blue, teal, green, lime, yellow, purple, magenta, red, orange, gray.
- [standard] Each accent has dedicated tokens for backgrounds, text, borders and icons.
- [recommendation] If you aren't sure, ask whether the color could be swapped for another without changing the experience or meaning; if yes, an accent token is appropriate.
- [standard] Don't use accent tokens when the color has a specific meaning (information, warning, success).
- [standard] Emphasis levels: background accent tokens have four levels (subtlest, subtler, subtle, bold); text and icon accent tokens have two (default, bolder).
- [standard] Contrast pairings: default/bolder accent text or icons on subtlest and subtler backgrounds; bolder text/icons on subtle backgrounds; inverse text/icons on bolder backgrounds; otherwise verify minimum contrast.
- [recommendation] Avoid yellow accents; yellow appears more like brown to meet contrast, so consider another color such as orange.
- [standard] Pair subtler accent backgrounds with accent borders if the experience needs to pass 3:1; bolder backgrounds meet it on their own; for data visualization use chart tokens.
- [standard] Don't mix accent background and foreground from different color families.

## Color picker swatches
https://atlassian.design/foundations/color/color-picker-swatches
- [standard] Use design tokens for color pickers so colors work across themes.
- [standard] Text color pickers: two accent shades per color, 18 text options; a third row may use accent icon colors (contrast for large text, at least 18px bold or 24px).
- [standard] Background color pickers: four accent shades per color, 36 options.
- [standard] Chart color pickers: three accent shades per chart color, 27 options.
- [standard] Use text tokens for text pickers and background tokens for background pickers; don't choose tokens solely by how the color looks.
- [standard] Provide color options that can be paired accessibly; don't offer colors that don't support accessible content.
- [recommendation] Avoid including yellow in color pickers (it becomes brown to meet contrast).
- [standard] Always provide text descriptions for color options in a tooltip, using emphasis-level, theme-agnostic terms (Subtlest/Subtler/Subtle/Bold {color}); don't use "light"/"dark", which become inaccurate across themes.
- [standard] Where possible use "default" for inverse or default surface options, or change the description dynamically between light and dark mode.

## Data Visualization
https://atlassian.design/foundations/color/data-visualization-color
- [standard] Use chart color tokens for lines, bars and other data marks; use border and text tokens for chart interface elements (axes, text).
- [standard] Chart token map: title and legend `color.text`, tick label `color.text.subtle`, threshold/reference line `color.chart.neutral`, gridline `color.border`, mark `color.chart.brand`.
- [standard] For single-color charts use `color.chart.brand` by default; if representing status/severity use the status token; use `color.chart.neutral` for less important data to make important data stand out.
- [standard] Don't use more than one color if additional colors serve no communication purpose.
- [standard] Use categorical chart colors to differentiate unrelated categories; follow the numbered token sequence so colors are distinct from neighbors across color deficiencies; if display order can't be controlled, add other visual indicators.
- [standard] Limit categorical colors to 5–6 by grouping extra categories; too many colors hinder comprehension.
- [standard] Status/severity chart colors reinforce meaning (success, warning, danger, information, discovery, neutral); use bold emphasis to represent a more extreme value; because they may be hard to distinguish with color deficiencies, add other visual indicators or prefer categorical colors.
- [standard] Custom chart tokens exist in every hue with three emphasis levels (bold, bolder, boldest) for user-chosen colors; predefined categorical tokens are recommended for accessibility.
- [standard] For interactions (hover/select), use chart hovered tokens, or fade non-interacted data using `opacity.disabled`.
- [standard] Chart colors meet WCAG AA 3:1 against elevation surfaces but not against each other; apply a space or a border (`color.border.inverse`) between adjacent data elements.
- [standard] Don't place text on chart colors (they don't support 4.5:1 pairings); place text nearby, or use other color tokens for text-essential cases such as calendar events.
- [standard] Don't rely on color alone: use shapes, line texture, patterns or direct labels, and provide alternatives such as tables and text descriptions.
- [standard] Chart tokens support light and dark themes with different values per theme.

## Color Palette
https://atlassian.design/foundations/color/color-palette
- [standard] The palette is a selection of colors that work together for consistency: saturated ramps (Lime, Red, Orange, Yellow, Green, Teal, Blue, Purple, Magenta) from 100 to 1000 (with 250/850 steps and alpha variants like Red200A40), plus light-mode neutrals (solid Neutral0–1200 and alpha Neutral100A–500A) and dark-mode neutrals (DarkNeutral-100–1200 and alpha DarkNeutral-100A–500A).
- [standard] Light and dark neutral ramps map by name: Neutral100 in light corresponds to DarkNeutral100 in dark; design tokens handle this mapping.
- [standard] Saturated colors convert by symmetry: the 10 swatches mirror around the middle, e.g. a button at 700 in light is 400 in dark, a section message background at 100 in light is 1000 in dark.
- [recommendation] Symmetry covers most cases but may not work for all, so mapping can be adjusted.
- [standard] Red300 is dedicated to Alexandria and Magenta300 to Rosie, honoring their memory.

## Applying typography
https://atlassian.design/foundations/typography/applying-typography
- [standard] Use Figma text styles when designing, and typography tokens and components in code: the heading component for headings, the text component for body text.
- [standard] Style/token mapping: Heading XXL/XL for brand and marketing; L for app page titles such as forms; M for headers in large components such as modals; S/XS for headers in small components such as flags; XXS for fine print or tight spaces, sparingly.
- [standard] Body L for long-form content, Body M (default) for short text and components, Body S for secondary content such as fine print, sparingly.
- [standard] Metric L/M/S for numbers in large/medium/small donut centers or single-value tiles; Code Regular only in code blocks.
- [standard] Use space tokens and color tokens together with typography.
- [standard] Accessibility: use responsive text and rem-based tokens; use styles/tokens/components for legible family, size and hierarchy; use correct heading levels to group content and aid navigation; use text color tokens for contrast; apply correct HTML tag hierarchy; follow established interaction patterns. Use a minimum of 16px for long-form text; the smallest token (12px) should only be for fine print.
- [standard] Write succinct, clear headings; don't write overly long titles.
- [standard] Don't use heading sizes smaller than body, and use headings equal to or less than twice the body size.
- [standard] Clearly differentiate heading sizes for hierarchy; don't use similar sizes for different levels, use a 2–4 size difference between levels.
- [standard] Use body text for paragraphs and in components (buttons, inputs, lozenges, menus); don't use body text for headings, or heading text in components (use heavier body weight instead).
- [standard] Use metric for emphasized numbers (metrics, standalone numbers, numbers with units, currency/totals/pricing), for short statements, and in donut/tile sizes S/M/L; don't apply metric to subtext, chart keys/legends/axes (use body small), chart titles (use heading styles) or longer statements.
- [standard] Use code text for code only, inline or in code blocks.
- [standard] Font weights available: regular, medium, semibold and bold (chosen from fallback fonts). Default: body regular for paragraphs, medium in components and beside icons, bold sparingly. Semibold is available but use with caution because fallback fonts default to bold.

## App typefaces and scale
https://atlassian.design/foundations/typography/product-typefaces-and-scale
- [standard] Two typefaces: Atlassian Sans for headings and body, Atlassian Mono for all code.
- [standard] Atlassian Sans is a derivative of Inter Variable, used for all UI except code.
- [standard] OpenType features: uppercase i with serif, capital G with spur, flat-top 3, alternate German double s, square punctuation and quotes (all "use always"); slashed zero selectively with data points; tabular figures for tables and lists.
- [standard] Atlassian Mono is a derivative of JetBrains Mono, used for all code; slashed zero always, ligatures never.
- [standard] The typescale is a minor third (sizes scale by 1.2, rounded to the nearest multiple of 4, around a 16px base rem unit).
- [standard] Line heights: heading font size × ~1.2, body × ~1.5, rounded to the nearest multiple of 4 to align with spacing and iconography.

## Applying motion
https://atlassian.design/foundations/motion/applying-motion
- [recommendation] Use semantic motion tokens whenever the component's behavior matches a semantic category; identify what the component is doing, map to a category, and use the token instead of creating new timing/easing.
- [standard] Semantic tokens by component: interactions (`motion.avatar.hovered`, `motion.avatar.pressed`, `motion.tab`); transitions (`motion.flag.reposition`, `motion.avatar.enter/exit`, `motion.blanket.enter/exit`, `motion.flag.enter/exit`, `motion.modal.enter/exit`, `motion.popup.enter.top|bottom|left|right` and exits, `motion.tab.indicator.enter.left|right` and exits, `motion.spotlight.enter/exit`).
- [recommendation] For custom motion, reach for semantic tokens first, then compose with durations, easing curves and properties.
- [standard] Interaction durations: `motion.duration.instant` 0ms (instant feedback, e.g. focus), `.xxshort` 50ms (high-frequency, list item hover), `.xshort` 100ms (subtle pressed states, quick exits), `.short` 150ms (emphasized hover/pressed).
- [recommendation] For interactions use practical curves, e.g. `motion.easing.out.practical` for natural deceleration; use the simplest properties that communicate the change (color most common; fade via `motion.keyframe.fade.in`/`.out`).
- [standard] Transitions: entrances and exits are not symmetrical; entrances orient the user, exits confirm dismissal and clear the way.
- [standard] Open and exit elements from where they belong: a dropdown from its trigger, a panel exiting in the direction it entered; never appear or disappear from disconnected locations.
- [standard] Use the same entrance/exit pattern for components with the same role; don't force users to relearn each interaction.
- [standard] Entrances demand attention (bold easing, enough duration to track); exits should be implied (shorter, faster, less dramatic, practical easing, 50–100ms less than entrance).
- [standard] Duration tokens: `.xshort` 100ms (quick exits), `.short` 150ms (small entrances), `.medium` 200ms (medium exits), `.long` 250ms (medium entrances), `.xlong` 400ms (large transitions), `.xxlong` 600ms (onboarding, full-screen overlays).
- [standard] Move focus and trigger screen-reader announcements at the start of animation, not after it finishes.
- [standard] Show errors, confirmations and focus indicators without delay.
- [recommendation] Easing: `motion.easing.out.bold` to grab attention (fast start, controlled landing), `motion.easing.in.practical` to get out of the way, `motion.easing.inout.bold` for repositioning or scaling. General rule: enter = ease-out, exit = ease-in, transform in place = ease-in-out.
- [standard] Property meanings: fade for appearing/disappearing without movement; slide for directional entrance/exit; scale for growing emphasis/dismissal (`motion.keyframe.scale.in.small` 95–100%, `.out.small` 100–95%); color for state/selection feedback.
- [standard] Combine properties sparingly: one or two per transition; fade + slide for directional transitions; don't animate too many properties at once.
- [standard] Animate transform and opacity (GPU-composited) so motion stays smooth on low-end devices; don't animate layout properties like width.

## Layout primitives
https://atlassian.design/foundations/spacing/primitives
- [standard] Primitives are composable components providing opinionated solutions to common layout problems, working hand in hand with design tokens.
- [standard] Box is a generic container with managed token access for spacing and styling.
- [standard] Inline lays out children horizontally.
- [standard] Stack stacks children vertically.
- [standard] Primitives mirror Figma auto layout: Box ≈ frame with padding and styling, Inline ≈ frame with horizontal space between items, Stack ≈ frame with vertical space between items.
- [recommendation] Use primitives together, as frames are combined in Figma.
- [recommendation] Designers should use Figma Auto Layout thoughtfully and use space tokens where possible, since primitives aren't surfaced in Figma but improve design-code parity.

## Empty state
https://atlassian.design/foundations/content/designing-messages/empty-state
- [standard] An empty state appears after someone has completed a task/workflow or cleared all data in a functionality (e.g. inbox); it can appear within a functionality or full-screen.
- [standard] Titles: informative and scannable, as short as possible, sentence case, no punctuation unless a question; a good place for a wink if appropriate; describe the empty state or tell people what they can do.
- [standard] Body: include the reason for the empty state and where to go next, or celebrate finishing; don't repeat the title; 1–2 sentences; short, to the point, no jargon; avoid making people look elsewhere, otherwise link to supporting content.
- [standard] CTA: use imperative verbs ("Try", "Remove", "Create"), not vague terms like "OK"; offer dismiss/cancel; 1–2 words; complement the title; be careful not to add too many CTA buttons on one page.
- [recommendation] Motivate by showing possibilities (next steps, advanced knowledge) rather than a dead end.
- [recommendation] Delight appropriately: frequent messages should be more concise and less delightful; consider multiple versions for repeated messages; bigger moments (modal) can be more playful.
- [standard] Distinguish an empty state (task completed/cleared) from a blank slate (never tried the feature, which promotes trying it) with text, design elements and visual clues.

## Error messages
https://atlassian.design/foundations/content/designing-messages/error-messages
- [standard] An error message appears after an action, unlike a warning; it covers what happened, consequences and what to do next; optionally why and whether it will recur.
- [standard] Title: optional depending on component; informative and scannable on its own; don't explain what to do; 3–4 words where possible (excluding articles); sentence case with appropriate punctuation.
- [standard] Body: include the reason and problem, how to act, and what happens if they don't; don't invent a reason (say something went wrong and offer a solution); don't repeat the title; 1–2 sentences; avoid technical info or other locations, otherwise link to support content.
- [standard] CTA: imperative verbs ("Save", "Remove", "Create") instead of "OK"; offer dismiss/cancel; 1–2 words.
- [recommendation] Inform to build trust: be open and clear, tone down boldness when the reader may be new or confused.
- [recommendation] Encourage along the path: focus on next steps, avoid negative words, offer a solution.
- [standard] Use "we" instead of "you" so people don't feel blamed.
- [recommendation] Satisfy expectations: give quick, thorough answers and get out of the way.
- [recommendation] Treat errors as an opportunity to educate, helping people avoid similar issues.

## Info messages
https://atlassian.design/foundations/content/designing-messages/info-messages
- [standard] Use info messages to provide more information without disrupting work or requiring action; they may communicate a state change or important information.
- [recommendation] Get to the point, say why it's important, then let people get back to work; keep it useful and non-disruptive.
- [recommendation] Leave the reader feeling informed, helped/supported and in control; a wink is fine if clear and concise.

## Success messages
https://atlassian.design/foundations/content/designing-messages/success-messages
- [standard] A success message appears after an action or completed task to confirm or congratulate.
- [standard] Title: optional; avoid "Success!" or "successfully"; informative and scannable; 3–4 words where possible; sentence case, no periods; avoid exclamations.
- [standard] Body: include the reason (what was done); if something was created, offer to view it; don't repeat the title; 1–2 sentences (a few words of praise plus informative insight); avoid technical info or other locations, otherwise link.
- [standard] Show possibility after achievement: the result, how to undo it, and the next step if possible.
- [standard] CTA: optional unless there are follow-ups; always allow dismissal; imperative verbs instead of "OK"; 1–2 words.
- [recommendation] Delight without overdoing it: frequent messages should be concise with less delight; consider multiple versions; bigger optimistic moments can be more playful.
- [standard] Accessibility: alt text for illustrations and symbols, simple language, descriptive links, scannable text.

## Warning messages
https://atlassian.design/foundations/content/designing-messages/warning-messages
- [standard] A warning appears before an action to indicate a significant change or potential data loss; it may or may not require action.
- [standard] Title: optional; informative and scannable on its own; don't explain what to do; 3–4 words; sentence case with punctuation.
- [standard] Don't use a wink where there could be a problem for people.
- [standard] Body: reason and potential problem, how to act, what happens if they don't; don't invent a reason; don't repeat the title; 1–2 sentences; avoid other locations, otherwise link.
- [standard] Use "we're" instead of "you're" to avoid blaming people.
- [standard] CTA: imperative verbs ("Save", "Remove", "Create") instead of "Done"; offer dismiss/cancel; 1–2 words.
- [recommendation] Inform but don't alarm; give clear, concise advice and alternatives; sound human and accessible without assuming advanced knowledge.
- [standard] Match the message to risk and immediacy: raise awareness (condition, implications, importance, dismiss button), highlight an imminent problem (what to do, why, a button per option, give a timeline without creating panic), confirm a risky action (ask whether to proceed, reasons not to, commit/cancel buttons, say whether it can be undone).

## Feature discovery
https://atlassian.design/foundations/content/designing-messages/feature-discovery
- [standard] Feature discovery messages highlight a new or updated experience; let people know what changed and invite them to try it.
- [recommendation] Consider what the user is trying to accomplish, what they were doing and where they need to go.
- [standard] Titles and messages should indicate user benefits (e.g. "Find your work faster" instead of "New search").
- [recommendation] It can be delightful, without overdoing it; decide whether to inform (feature moved) or educate (experience changed), communicate benefits, and provide a CTA if appropriate.
- [recommendation] Be bold and optimistic, clear and practical, with a little wink to entice trying it.

## Rovo UI
https://atlassian.design/rovo-ui
- [standard] Rovo UI is the AI voice of the Atlassian Design Language, defining how Rovo looks, moves and behaves across Atlassian surfaces.
- [standard] Structure: About Rovo UI; AI Interaction Guidelines; foundations Color, Elevation, Motion, Voice and tone; components Button, Generative border, Icon, Illustration, Skills tag.

## About Rovo UI
https://atlassian.design/rovo-ui/about-rovo-ui
- [standard] Rovo Dialect defines how AI-powered moments look and behave; it is part of the Atlassian Design Language with its own principles, foundations, components and patterns.
- [standard] People should always know when they're interacting with AI and when they're not; Rovo should feel like part of Atlassian, not a third-party app. Most expression comes from ADS; illustration, color and motion give distinction.
- [standard] Principles: Integrated, not segregated (Rovo lives where work happens); Earned expression (invisible until needed, present while working, fully expressive when AI is front and center); Motion with intent (shows state and progress, guides attention); Color as signal (applied to specific signifiers, not whole surfaces); Sentient and responsive (adapts to attention, context, intent, never just for show); Familiar through consistency (standardized patterns).

## Rovo Color
https://atlassian.design/rovo-ui/color
- [standard] Rovo combines Atlassian brand colors for distinctive, high-contrast AI moments, balanced with small doses of black or white.
- [standard] Rovo brand colors are blue, purple, saffron and lime, used in clockwise order.
- [standard] Use Rovo brand colors as clear signals that something is generative, active or in progress; solid blocks at full intensity when Rovo is active.
- [standard] Never use them as gradients, tints or decorative fades; use flat colors with hard-edged stops.
- [standard] Reserve the colors for Rovo moments so they stay meaningful and don't compete with standard product color.
- [standard] Use Rovo color tokens; they commonly appear in generative states, the Rovo logo and spot illustrations.
- [standard] Don't use blended gradients, blurs or tinted colors on Rovo branded borders.
- [standard] Rovo black and white: rich black sparingly in light mode, pure white in dark mode, to distinguish Rovo actions; apply `color.rovo.background.brand.bold` to Rovo elements such as primary buttons, cursors and telepointers.

## Rovo Elevation
https://atlassian.design/rovo-ui/elevation
- [standard] Rovo uses the ADS elevation model plus `elevation.rovo.surface.overlay`.
- [standard] Use `elevation.rovo.surface.overlay` when Rovo appears as an overlay inside another app (e.g. AI create, remix, omnibar); when Rovo runs as a standalone app, use ADS core elevations.
- [standard] When Rovo actions sit among non-Rovo actions in a toolbar or menu, use ADS core elevations and identify Rovo with a Rovo icon or logo plus text.
- [standard] All Rovo menus and dropdowns use ADS core surfaces and shadows; don't use `elevation.rovo.surface.overlay` for them.

## Rovo Motion
https://atlassian.design/rovo-ui/motion
- [standard] Rovo motion builds on the ADS motion foundation, using the same tokens, easing curves and duration ranges.
- [standard] Rovo motion should feel fluid, continuous and human, never mechanical; continuous flow makes Rovo feel present and responsive.
- [recommendation] Keep users in the flow: use inferred motion (direction, rotation, scale, opacity) so the result looks continuous even when elements animate independently.
- [recommendation] Use page choreography: a deliberate arrival sequence (illustration, title, prompt box, cards) that guides attention; use the staggered entrance primitive.
- [recommendation] Match expression to the moment: subtle (hover icon), purposeful (persistent mosaic border during generation), expressive (full spot illustration choreography on a dedicated surface).
- [standard] Accessibility: respect reduced motion (currently motion off and instant), never flash, rapidly oscillate or sweep large screen areas, and verify the interface stays fully usable with motion disabled.

## Rovo Button
https://atlassian.design/rovo-ui/button
- [standard] Rovo buttons should make Rovo feel discoverable, trustworthy and contextual without interrupting workflow.
- [standard] The Rovo button appearance draws attention to the most important Rovo action; avoid applying it to more than one button in the same region.
- [standard] Apply the Rovo appearance to primary actions in Rovo experiences; don't apply it to non-Rovo actions.
- [standard] Use the Rovo button appearance as provided; don't customize it.
- [standard] Floating action button: keep a consistent placement; don't reposition it within the app. Nudges may appear alongside as contextual suggestions.
- [standard] Use the ask Rovo button to invoke Rovo; add a prompt starter with the AI chat icon to suggest a next step that opens chat; use Rovo cues for quick AI actions outside chat.

## Rovo Generative border
https://atlassian.design/rovo-ui/generative-border
- [standard] The generative border animates the Rovo mosaic pattern to draw focus to content actively being generated; reserve it for generation in progress.
- [standard] Use Rovo color tokens in clockwise order: blue, purple, saffron, lime.
- [standard] Use flat Rovo colors with hard-edged stops; don't use blended gradients, blurs or tinted colors.
- [standard] Use it to convey active generation; don't use it as decoration or to make a feature feel more prominent.
- [standard] Use color with restraint; don't combine multiple eye-catching generation indicators.

## Rovo Icon
https://atlassian.design/rovo-ui/icon
- [standard] Rovo icons represent AI-powered capabilities, features and actions; a sparkle often signals AI actions.
- [standard] Include a text label where the icon's meaning might not be obvious; pair Rovo icons with a clear label.
- [standard] Don't use a Rovo icon alone when its meaning isn't obvious.
- [standard] Use Rovo icons to mark AI-powered moments: toolbar/menu actions, AI-generated suggestion cards.
- [standard] When actions need more visual prominence, pair an icon tile with text.
- [standard] To request a new icon, follow the icon contribution process.

## Rovo Illustration
https://atlassian.design/rovo-ui/illustration
- [standard] Rovo branded spot illustrations bring brand expression to key Rovo landing experiences.
- [standard] Use a Rovo spot illustration when the surface is a dedicated Rovo entry point (chat landing, creation flow start, standalone Rovo surface) to mark a "moment of arrival".

## Rovo Skills tag
https://atlassian.design/rovo-ui/skills-tag
- [standard] The skills tag is the primary visual identifier for a Rovo skill; use it to give direct access to specific AI capabilities, where skills let people choose the exact action rather than a general prompt.
- [standard] Parts: iconBefore (icon or app logo representing the skill), border (color communicates the collection), label (skill name).
- [standard] Use the neutral skills tag for second- and third-party apps, non-collection or platform apps, and generic/custom skills.
- [standard] Use a colored skills tag for skills in a collection, matching the collection color: blue = Teamwork, lime = Software, orange = Strategy, yellow = Service, purple = Product.

## Release phases
https://atlassian.design/release-phases
- [standard] Features have three release phases and two deprecation phases.
- [standard] Early Access: new experimental feature, may have breaking changes in minor releases at 0.x; not recommended unless part of an early access pilot, as support isn't otherwise available.
- [standard] Beta: new and ready to use, supported and stable at 1.0+; improvements based on feedback; breaking changes only in major releases and should be infrequent.
- [standard] General Availability: fully stable and ready to use.
- [standard] Intent to Deprecate (Caution): being considered for deprecation; use the recommended alternative if not already using it.
- [standard] Deprecated: no longer supported, removed after the deprecation period; a recommended replacement and migration path are provided.
- [standard] No General Availability feature is removed without a clearly announced deprecation period.

## Components (index)
https://atlassian.design/components
- [standard] Components are reusable building blocks that meet specific interaction needs and combine to create intuitive user experiences.
- [standard] Groups: Forms and input, Images and icons, Labels, Layout and structure, Loading, Messaging, Navigation, Overlays and layering, Primitives, Status indicators, Text and data display, Libraries, Tooling, Deprecated.
- [standard] Component pages are reachable at `/components/<name>/usage`, `/examples` and `/code`; bare `/components/<name>` URLs returned no content during extraction (see unfetchable note).

## Button
https://atlassian.design/components/button/usage · /button/examples · /button/code
- [standard] Buttons are triggers for events or actions and are common in larger experiences such as forms or modal dialogs.
- [standard] Parts: label (text describing the action; use action verbs and follow the button label content guidelines), the selectable button area, and an optional icon (most buttons don't need one; use only icons with a clear, well-established meaning).
- [standard] Use only one primary button or call to action per page or area; multiple primary CTAs compete for attention and can be confusing or overwhelming.
- [standard] Consider button size in context: large enough to interact with, not visually overwhelming; there is a compact button for tight spaces.
- [standard] Use buttons for actions that affect something on the current page (submit a form, play media, close a modal) and links for navigation that changes the URL; don't swap `<button>` and `<a>`, as assistive technologies treat them differently.
- [standard] Avoid disabling buttons, especially in forms: keep the button pressable and use validation and errors to explain what is needed. Disabled buttons don't explain why, aren't reachable in tab order, and receive no hover, focus or click events.
- [standard] Never put tooltips on disabled buttons; they aren't reachable on all devices or by some assistive technologies, and tooltips should never appear on non-interactive elements.
- [standard] Before using a tooltip: is the information essential (never hide it in a tooltip) and actionable; if not, consider whether to show it at all; use helper text or accessible text instead.
- [standard] Appearances: Default for most non-primary actions; Primary to call attention to form submission or the most important CTA (once per area, not every screen needs one); Subtle for secondary actions where it's already clear items are interactive (toolbars, button groups), not elsewhere; Warning to confirm actions that may cause a significant change or data loss (often in confirmation modals); Danger as final confirmation for destructive, irreversible actions such as deleting; Discovery as the CTA for new experiences; Rovo for primary Rovo/AI actions such as opening Rovo Chat or starting a Rovo-powered workflow.
- [standard] Alignment: primary button placement matches the button group alignment. Right align for focused tasks, task series (onboarding) and modal dialogs (Z-pattern, less copy). Left align for single-page forms and full-page tasks with much content (F-pattern). Exceptions: benefits modals and login forms center align.
- [standard] States: Disabled (`isDisabled`; faded, non-interactive, avoid where possible); Selected (`isSelected`); Loading (`isLoading` shows a spinner in place of the label and blocks interaction).
- [standard] Spacing: default for most cases, `compact` for tables. `shouldFitContainer` makes the button fill its parent width (e.g. login forms).
- [standard] Avoid truncation where possible and always keep full content accessible; buttons truncate with an ellipsis in narrow containers to prevent wrapping, implemented in styles so screen readers read the full text.
- [standard] `CustomThemeButton` is deprecated; use the Pressable primitive for custom buttons.
- [standard] Props include `appearance` ("warning" | "default" | "subtle" | "primary" | "discovery" | "danger" | "rovo"), `iconBefore`, `iconAfter`, `isDisabled`, `isLoading`, `isSelected`, `shouldFitContainer`, `spacing`, `testId`, `interactionName`; each button type also supports its HTML element attributes except `disabled` (use `isDisabled`), `style` and `role`.

## Lozenge
https://atlassian.design/components/lozenge/usage
- [standard] Use lozenges for important, prominent, compact labels that affect how people understand, prioritize or act on an object: workflow status, system state, priority, permissions, promotional labels.
- [standard] Use them accurately and consistently so people can quickly scan and understand a meaningful attribute.
- [standard] Parts: label (text describing the condition), optional icon (only with a clear, established meaning), optional badge via the `trailingMetric` prop on semantic colored lozenges (a score or metric supporting the label).
- [standard] Use a lozenge when the label communicates a meaningful attribute; use a tag instead when it is descriptive metadata that only classifies, groups or filters.
- [recommendation] Use icon weight (outlined vs filled) to establish visual hierarchy; filled icons mark important states (e.g. Done, Off-track), but don't overuse them as that reduces their impact.
- [standard] Color: semantic colors (e.g. success) when color reflects shared meaning (workflow status, risk); accent colors (e.g. accent-red) when color carries no semantic intent, typically user-generated content.
- [standard] Lozenges are non-interactive; if interactivity is required (e.g. an inline status switcher), use a lozenge dropdown trigger, and don't add custom functionality to the lozenge.
- [standard] Use a badge within a semantic lozenge only with matching semantics; don't mix semantics or use an accent-colored lozenge with a badge.

## Flag
https://atlassian.design/components/flag/usage
- [standard] Flags appear at the bottom left of the screen, overlaying content, often in a flag group.
- [standard] Two types: Default (general event-driven, dismissible notifications; use an avatar instead of an icon where relevant) and Bold (not dismissible, colored to reinforce severity; reserved for success, loading, warnings and errors; can't be dismissed until resolved or expired; has collapsed and expanded states).
- [standard] Parts: icon (or avatar) and title (title summarizes the reason; wraps if long), optional message (additional info, scrolls past 5 lines; keep short), optional actions (maximum two links), dismiss (default flags only).
- [standard] Accessibility: keep titles and messages concise for zoom and longer languages; use an h2 for the title; never mix dismissible and non-dismissible flags in a stack; don't rely on color alone for severity; avoid dead ends for warnings and errors; never auto-dismiss critical warnings/errors or messages people must not miss; make link text describe the destination (e.g. "About user permissions", not "Learn more").
- [standard] Use the color system to indicate theme and severity.
- [standard] Multiple flags stack with the most recent on top; dismissing one brings older ones up; consider ordering and priority.
- [standard] When a modal is active, flags should always be visible above the modal.
- [recommendation] For long messages, link to a page or use banner, inline message or modal instead.
- [standard] Content: information flags alert without requiring action (also used for loading); warning flags appear before an action in anticipation of a significant change, inform but don't alarm, state what will happen, offer an alternative, and are not for things that already happened (use error); error flags explain the problem and give a next step or alternative, simply and directly, avoid blame ("we're having trouble connecting", not "you're having connection issues"); success flags confirm the outcome, offer to view what was created, and are more concise the more frequently they appear.
- [standard] For all new features, use ADS and Atlaskit components; existing code can keep using AUI.
- [standard] Use banners for critical messaging about loss of data or functionality, inline messages for important available information or required action, and modal dialogs for critical messaging requiring immediate action.

## Modal dialog
https://atlassian.design/components/modal-dialog/usage
- [standard] Use a modal dialog for an immediate task: critical or warning information where a response is required, or an action supporting task completion without losing the underlying page context.
- [standard] Users can't interact with the page until the dialog is closed.
- [recommendation] Keep content concise and direct as space is limited; use sparingly because modals are invasive.
- [standard] Parts: header (title, always an `h1` heading), close button in the header, body (purpose and controls), footer (primary action plus cancel/close).
- [standard] Don't rely on color alone for severity; provide an accessible `label` for warning and error icons.
- [standard] Modals must have a title: use the modal title component, add `titleId` from `useModal` to an element, or use the `label` prop (avoid; no visual title).
- [standard] Users must be able to close with the header close button, `Esc`, clicking outside (blanket), or footer Cancel/Close (optional). Always include the header close button except in extremely rare, accessibility-team-confirmed cases.
- [standard] Focus order: header close button (or title, or container if neither), main content's first focusable element (or text), secondary button, primary button; on close, focus returns to the trigger.
- [standard] Limit interactions and content; avoid multi-step navigation within the modal; provide everything needed to complete the task; respect the component's responsive dimensions; decide whether the footer needs a cancel or close.
- [standard] Footer buttons right-aligned; primary button to the right of the secondary; don't place them left or middle.
- [standard] Keep the h1 and body concise and focused on a single task or message; don't use modals for complex interactions or large tables; avoid horizontal scrolling and minimize vertical scrolling.
- [standard] Modals appear above a blanket covering the page, one at a time; don't open a dialog from a dialog (inaccessible and confusing) — open in a new tab or dismiss the modal.
- [standard] Content: body only valuable, relevant info; use action verbs in labels ("Choose a user", not "Users"); the primary button reflects the modal title (e.g. title "Fork <repo>" → button "Fork repository"; title "Select a template" → button "Select").
- [standard] Use popups for smaller information with controls, spotlights/custom modals for onboarding, and inline messages to alert about important information or required actions.

## Text field
https://atlassian.design/components/textfield/usage
- [standard] Use text fields in forms to help people enter, select and search for text; they can also appear in modals, search and cards. Common types: usernames, descriptions, URLs, emails, addresses, plain-text searches.
- [standard] Parts: label (must indicate the required information, left-aligned directly above the input), input area, optional helper text (extra information or accepted formats).
- [standard] Every field has a visible label, properly associated if not using the field label component.
- [standard] Don't use placeholder text; put critical information in the label or helper text. Search fields are the only exception, and only with a search icon and accessible label.
- [standard] Don't nest interactive elements in a text field (focus issues).
- [standard] For custom validation announcements: validate onBlur; error container `aria-live="polite"` by default; add `aria-relevant="all" aria-atomic="false"` when the field loses focus and remove them when focused again; dynamically change the error text to trigger announcements.
- [standard] A character counter can show the maximum, minimum, or both, with real-time feedback.
- [standard] Use the helper text for examples or formatting hints that remain visible after input, only where clarification is needed; keep field labels short and concise.

## Badge
https://atlassian.design/components/badge/usage
- [standard] Use badges for numeric data such as counts and metrics; leading +/- indicates change and trailing letters (d, K, M) are abbreviations.
- [standard] The label should only contain a numeric value.
- [standard] Six default semantic appearances (danger, warning, success, information, discovery, neutral), five bold ones (dangerBold, warningBold, successBold, informationBold, discoveryBold) and an inverse appearance for inverse backgrounds.
- [standard] Use the app's internationalization library or browser features so numbers display per the user's locale.
- [standard] Use the correct semantic appearance for the use case; each represents a specific intent (e.g. danger = deletion, removal or critical info). Deviating from established semantics causes confusion.
- [standard] Use bold semantic badges only for high-importance elements (e.g. `dangerBold` for unread notification counts in the top navigation), not for elements secondary to other labels such as lozenges.
- [standard] Use badges alongside a label (or with a tooltip) so it's clear what is quantified; don't use them without context.
- [standard] For non-numeric info use a lozenge (or lozenge dropdown trigger), and for descriptive metadata a tag.

## Avatar
https://atlassian.design/components/avatar/usage
- [standard] An avatar represents a user or entity (project, repository, space), often combined with status or presence indicators; users generally upload their own image, otherwise a default is used.
- [standard] Shapes: circle for a person, hexagon for an agent entity such as Rovo or other AI entities, square for other entities such as a project, repository or space.
- [standard] Add a presence indicator (available, away, focused, busy) and/or a status icon (e.g. approved checkmark) for context.
- [standard] Use the `name` prop for screen-reader alternative text; remove or empty it for decorative images.
- [standard] Don't use a tooltip with a non-interactive or disabled avatar; it won't work for keyboard users or screen readers.
- [standard] On mobile, tapping the avatar reveals its details.

## Tooltip
https://atlassian.design/components/tooltip/usage
- [standard] Use tooltips to provide additional information about interactive elements; they are floating, non-interactive labels shown on hover or keyboard focus.
- [standard] Parts: trigger (interactive element), content (text-only label or description), optional keyboard keys.
- [standard] Use tooltips to label icon buttons clearly (icon button and link icon button already include tooltips).
- [standard] Don't use tooltips on labeled buttons when the text would be obvious or redundant.
- [standard] Use tooltips for useful, non-essential information: keyboard shortcuts, concise explanations, brief clarifications.
- [standard] Don't put critical task information in a tooltip; show it directly (labels, helper text, error messaging, or an inline message).
- [standard] Use tooltips to reveal truncated text when truncation is unavoidable (e.g. user-generated content); tooltip text itself should never truncate.
- [standard] Only use tooltips on interactive elements so they're reachable by keyboard and assistive tech; never on disabled elements.
- [standard] Never put interactive elements (links, buttons) or visual elements (icons, images) in tooltips; use a popup or modal dialog instead.
- [standard] Keyboard shortcuts in tooltips are hidden from assistive technologies; always provide alternative ways to discover shortcuts (e.g. a panel or dialog).
- [standard] Content: keep it concise; avoid repeating information already in a label; if you can't provide helpful information, don't use a tooltip.

## Component pages not captured
- [unfetchable] Bare component URLs (e.g. https://atlassian.design/components/button, /lozenge, /flag, /modal-dialog, /textfield, /badge, /avatar, /tooltip) returned no content; their `/usage`, `/examples` and `/code` subpages are the working URLs.
- [unfetchable] https://atlassian.design/components/table/usage returned 404; the Table component is marked Caution in the components index.
- [unfetchable] Not every component page could be fetched within the session limit; the components index lists all of them.

## Rovo AI Interaction Guidelines
https://atlassian.design/rovo-ui/ai-interaction-guidelines
- [recommendation] Create proactive workflows: start the next step before you're asked, and know when to check first; use context to anticipate what comes next (a timely suggestion, an agent starting work when a meeting ends, a work item changes, or a scheduled time arrives).
- [recommendation] Keep the flow state: stay out of the way, never make people babysit an agent, fit into existing work without breaking focus, and let people pick up where they left off across surfaces and devices.
- [recommendation] Make content and form dynamic: adapt content and interface to the moment (video into notes, sketch into plan) and keep what's created editable.
- [recommendation] Make it easy to "pop the hood": show the work while it happens and afterwards so people can understand how an outcome was produced and what needs attention, accessible across surfaces with detail that fits their role.
- [recommendation] Promote collective intelligence: connect each person and agent to what the team knows, help find/share/build on expertise, and have agents contribute what they learn.
- [recommendation] Make it clear who did what: show who is working, who each agent acts for and who made each change; use the same AMP patterns across single player, delegation, paired collaboration and multiplayer.
- [recommendation] Build on the real system: treat the product as the spec; build from real code, components, design tokens and team data so the work is recognisably Atlassian.
- [recommendation] Always accelerate responsibly: move quickly without cutting corners or taking control away; make clear when AI acts and on whose behalf, let people adjust autonomy, communicate risks, offer chances to change direction, and run independent quality checks.

## Rovo Voice and tone
https://atlassian.design/rovo-ui/voice-and-tone
- [standard] AI voice should show sound judgment, build trust and help teams move forward.
- [standard] AI needs explicit, consistent instructions and principles because it can't interpret nuance like human writers.
- [standard] Rovo's personality: trustworthy (honest about what it knows, clear about limits, dependable), insightful (surfaces context, patterns and next steps), collaborative (a trusted teammate connecting work).
- [recommendation] Voice for AI is product behavior, not just copywriting: define who the AI is, how it behaves, and what happens when confidence is low or a request is sensitive.
- [recommendation] Tone: adjust to stakes, emotional context and severity; avoid emotional extremes (e.g. not overly enthusiastic in serious moments).
- [recommendation] Format: default to concise, direct responses; use formatting only when it fits the query; offer structured formats only when requested; don't use long generic frameworks for a simple answer.
- [recommendation] Depth: plain text for quick answers, affordances for deeper planning/comparison/multi-step work; lead with the answer and ground it in context; no filler or self-referential AI disclaimers.
- [recommendation] Level of AI perspective: simple, direct answers by default; creative or coaching perspectives only when the task, stakes or ambiguity call for it; don't sound promotional or over-eager.

## Banner
https://atlassian.design/components/banner/usage
- [standard] Use banners sparingly at the top of the screen for critical messaging about loss of data, functionality, or important site-wide information affecting the ability to use the app.
- [standard] Banners appear one at a time, are not dismissible, and only disappear when no longer required; they animate in by pushing content below down.
- [standard] Parts: icon (only error and warning icons), message (short description of severity, apps affected, actions to remedy), optional actions (link to CTA or next steps; documentation links open in a new tab).
- [standard] Don't rely on color alone for severity; provide an accessible `label` for warning and error icons.
- [standard] Avoid truncation: keep content concise, as the banner truncates beyond screen width with no way to expand.
- [standard] The banner uses the `alert` role, a live region that is time-sensitive and doesn't take focus; this is noisy for assistive technology, so only use banners if the message is very important. For banners that need focus or non-alert banners, compose with design token primitives.
- [standard] Use banners sparingly, especially warning and error banners, as they are persistent and disrupt workflow; be clear, concise and give follow-up actions.
- [standard] Use concise, scannable language; in errors, use "we" instead of "you".

## Inline message
https://atlassian.design/components/inline-message/usage
- [standard] Use inline messages in-context to give more information, a warning, error or confirmation; interacting with the icon, title or secondary text reveals the full message in a popup with context and links to information or actions.
- [standard] Parts: icon (status: color and symbol indicate type and urgency), optional title (concise, bolded), message (regular text, restricted to five lines).
- [standard] Keep messages under five lines; overflow truncates with an ellipsis, which is not accessible.
- [recommendation] Include a title; icon-only inline messages may be easily missed.
- [standard] Use `iconLabel` for an accessible label when there is no title or the icon adds context (e.g. error).
- [standard] Warning content: appears before an action, anticipates a significant change, informs without alarming, says what will happen and offers alternatives; not for things that already happened (use error); authentication messages include a descriptive link where available.
- [standard] Error content: explain the problem and give a next step or alternative, simply and directly; avoid blame ("we're having trouble connecting", not "you're having connection issues"); say what caused the error rather than a generic message.
- [standard] Confirmation content: confirm the outcome then get out of the way; offer to view newly created things; be concise if frequent, more celebratory if infrequent.
- [standard] Information content: alert people to additional information without requiring action, then let them get back to work.

## Section message
https://atlassian.design/components/section-message/usage
- [standard] Section messages communicate important information in a section of a screen; they are persistent but can disappear when the person acts or resolves the situation.
- [standard] Use them when an action may have destructive consequences, when action is needed to keep moving, or for connectivity or authentication issues.
- [standard] Parts: icon and background color matching the message type (e.g. warning = yellow with exclamation icon), optional title clearly indicating the purpose, description (the issue and any action, as succinct as possible), optional actions (one or more links).
- [standard] Don't rely on color alone for severity; explain in text when it's a warning or error; avoid dead ends and say how to proceed.
- [standard] Links must describe the destination (e.g. "About user permissions", not "Learn more").
- [standard] Titles clearly describe the issue; descriptions are clear, concise, empathetic and informative; use active verbs for actions; avoid blame and accept fault ("we're having trouble connecting").

## Empty state
https://atlassian.design/components/empty-state/usage
- [standard] Empty states show when there is nothing to display (no tasks, cleared inbox, no search results), as a full-screen message or within panels, tables and other containers; they can celebrate, educate and inform next steps.
- [standard] Parts: optional spot illustration (literal or metaphorical), header (concise description of the state), optional description (reason and next step), optional buttons (next steps or dismissal; primary, secondary or link-styled).
- [standard] Accessibility: avoid jargon and simple language, descriptive links, alt text if the illustration gives useful information (none if decorative).
- [standard] Include an action or link to help people know what to do next; don't include too many CTA buttons on one page.
- [standard] Illustrations: optimized for spot illustrations; don't resize spot heroes or larger illustrations; make the image relevant to the task and context; neutral or humorous tone, never negative; consider that metaphors may not translate across cultures; illustrations are optional if competing visuals or too small; request one from the library if none fits.
- [standard] Use sentence case for titles and headings; limit words as people scan; keep CTAs short with imperative verbs (Try, Remove, Create); be mindful of how many CTAs appear on a page; use empty states to teach, with a tertiary action link rather than sending people elsewhere.
- [standard] Content tone depends on scenario: inspirational/educational for a first-time blank slate, celebratory when tasks are finished, neutral but motivating for no-results.
- [standard] Widths: default `wide` is 464px (six cozy grid columns), `narrow` is 304px (four columns) for smaller containers.
- [standard] The only required part is the heading (h600 heading type); if that doesn't fit, use another component or custom design.

## Spotlight
https://atlassian.design/components/spotlight/usage
- [standard] Use a spotlight to bring attention to a specific part of the UI (button, icon) to educate about key features or workflows; most effective for onboarding, feature discovery or important changes; use sparingly.
- [recommendation] If the UI needs frequent spotlights, consider simplifying the core experience instead.
- [standard] Prefer a lightweight single-step spotlight; a tour should have a maximum of three steps, be logically sequenced, limited to one screen, include a "Back" CTA after the initial spotlight, and display a step count.
- [recommendation] Assess whether steps can be combined or eliminated before designing a tour; avoid tours unless the steps are crucial.
- [standard] Triggered spotlights (activated by another component) should not use a step count or "Back" CTA.
- [standard] Use cases: onboarding, feature discovery, cross-flow/cross-join/co-use (e.g. a flag "Show me" CTA triggering an explanatory spotlight).
- [standard] Use spotlights to educate or introduce something new; don't use them for upsells or transactional messaging.
- [standard] Parts and limits: headline (required, max 27 characters), arrow (required; left/right start and end, top start/center/end, bottom start/center/end; must not be truncated by browser bounds), optional media (image/gif/video, 295×135), body (required, max 75 characters), step count (required in tours), dismiss (upper right), primary CTA (required), secondary CTA (required in tours for "Back").
- [standard] Media: only to clarify complex features; text alone for simple experiences; complexity level should match cognitive load (low = text only, medium = single-frame illustration with clear focal point, high = multiple images or short video).
- [standard] Color: solid background color to focus on UI; incorporate the collection color; start with the collection's color and evenly distribute other brand colors; no more than three different colors in one composition; different shades for contrast and depth but not too many.
- [standard] Collection background colors: Platform (Home, Teams, Goals, Projects) gray subtler; Teamwork (Jira, Confluence, Loom) blue subtlest pressed; Software (Rovo Dev, DX, Pipelines, Bitbucket, Compass) lime subtler hovered; Strategy (Focus, Talent, Align) orange subtler pressed; Service (Jira Service Management, Customer Service Management, Assets) orange subtlest pressed.
- [standard] Content: prioritize relevant info and provide a path to learning more; don't talk about things the user can't see. Headline starts with an active verb, communicates intent, focuses on benefits, personalizes with "your". Body is brief and direct, elaborating value. Primary CTA max 24 characters (single-step) or 15 (tour), with an obvious next action: "Done" for dismissal, destination when navigating ("Go to Jira"), explicit when activating UI ("Chat with Rovo"), "Learn more" for details, "Next" then "Done" for tours. Secondary CTA is reserved for "Back" in tours.
- [standard] Accessibility: the headline is the dialog's accessible name; keep content concise; avoid disruptive motion; keep arrow and spotlight within browser bounds.
- [standard] Focus: for a single-step spotlight or the first tour step, tabbing begins after the targeted element, in normal order starting with the top-right dismiss "X"; in a tour, the second and third spotlights grab focus to continue the narrative, then return focus to the targeted element.

## Tabs
https://atlassian.design/components/tabs/usage
- [standard] Tabs organize content by grouping similar information on the same page so people can view it without navigating away.
- [standard] Parts: selected (active tab, blue and underlined), unselected (lighter text), divider (light line separating navigation and content).
- [standard] Keyboard: left/right arrows move between tabs; Tab moves to the tab content, not the next tab, so screen-reader users don't have to tab through all tabs.
- [standard] Surface important information outside tabs and keep the number of tabs low; avoid complex nesting of interactive controls such as dropdowns and buttons.
- [standard] Use tabs for concise content or content people access regularly; don't use them for a long list of rarely used content or when space is limited.
- [standard] Maintain content hierarchy: headings or information that applies to all tabs goes above the tab line, not below it.
- [standard] Use tabs to switch between views in the same context; don't use them to navigate to different pages or states.
- [standard] Prioritize tabs by importance or frequency; don't make important tabs less visible.
- [recommendation] Apply motion to custom tabs: prefer ADS Tabs or its composition; for independent implementations use `motion.tab` for text color and hover underline fades and `motion.tab.indicator.*` for directional selected underline animation; respect reduced motion.
- [standard] Group content logically and distinctly; don't group indistinct information.
- [standard] Use tabs to manage independent data users don't need to see simultaneously; don't use them to separate information needed at the same time (e.g. filtering within one table).
- [standard] Tab labels are clear and concise (usually 1–2 words), with non-overlapping categories.

## Checkbox
https://atlassian.design/components/checkbox/usage
- [standard] Use checkboxes in forms to let people select one or more options from a list of related items, or when an explicit confirmation is needed to apply settings.
- [standard] Parts: the selection control (box checked or empty) and a text label describing what it is for.
- [standard] Include error messages for required or invalid checkbox fields (e.g. "Please select an option").
- [standard] Don't use a disabled checkbox if it needs to remain in the tab order; use validation so screen-reader users can perceive it and hear why it can't be selected.
- [standard] Keep labels short, descriptive and without punctuation.
- [standard] Individual checkboxes have two states (selected, unselected); grouped checkboxes have three (selected, unselected, indeterminate), where the parent is indeterminate when only some children are selected.
- [standard] Use radio buttons for a single selection, a dropdown menu for a more compact single selection, and a toggle to turn an option on or off.

## Select
https://atlassian.design/components/select/usage
- [standard] Use select to let people choose one or more items from a list of menu items; usually found in forms or inline edit.
- [standard] Single select parts: field label (left-aligned above the input, indicating required information), text input field (shows the selected option), menu (groupable under headings).
- [standard] Multi select parts: field label, text input field, menu, selected items (removable via x), clear-all x (appears only when at least one option is selected).
- [standard] Don't use placeholder text to clarify inputs; use the field label and helper text, with the label outside the field so it stays visible.
- [standard] Use helper text when it's important to explain what to enter.
- [standard] The clear control is intentionally removed from the tab order (to avoid multiple tab stops per field and reduce keystrokes for assistive tech); keyboard users clear content with the delete key.
- [standard] Group options only if all items can be grouped; if some are grouped and some single, group names are ignored; don't create groups of one (noisy); only use groups when categories are well known or add clarity to otherwise identically named items.
- [standard] Order options by what makes most sense (most commonly selected, numerically); avoid alphabetical order because it isn't localization-friendly; don't overwhelm with too many options.
- [standard] Use concise, descriptive field labels; keep options to a single line; use commonly known, clear, direct terms.
- [standard] Use a dropdown menu for immediate actions, toggles to turn an option on/off instantly, checkboxes when a button press applies the setting, and radio buttons to choose one option.

## Dropdown menu
https://atlassian.design/components/dropdown-menu/usage
- [standard] Use a dropdown menu when you have 5–15 items, for navigation or command menus where an action is initiated by the selection.
- [standard] Parts: control (a button with an icon or text), trigger (if the button is labeled with text), menu (container for links and action items; items can include radio buttons and checkboxes).
- [standard] Other uses: a "more" menu (icon control) or a user profile menu (avatar control).
- [standard] Accessibility: avoid truncated labels by checking they don't exceed the component's maximum width; the menu has a focus lock and focuses the first item when triggered by keyboard; limit nested menus to two layers where possible; use `shouldRenderToParent` when a dropdown is inside a modal to prevent focus loss and ensure screen-reader voicing; disabled triggers aren't supported (see button accessibility guidance); provide a `title` for each dropdown item group.
- [standard] Sort items in a logical order, most selected first if known, and re-evaluate over time whether all items are needed.
- [standard] For long lists group related items; group related radio/checkbox actions; grouped items are separated by a short uppercase title.
- [standard] Content: accurate, informative labels; sentence case; verbs/verb phrases for action items (Move, Log time, Hide epic labels); nouns for links (Profile, Keyboard shortcuts); exclude articles ("Add flag", not "Add a flag"); single-line items.
- [standard] The menu grows to the longest item's width up to a maximum, then truncates; avoid truncated labels.
- [standard] Use select to search/select options, checkboxes for a related list of items, and radio buttons for a single choice from a short list.

## Icon
https://atlassian.design/components/icon/usage
- [standard] Use icons with clear and established associations across the web wherever possible; very few icons are universally understood.
- [standard] Don't use uncommon icons; new symbols may be confused with other concepts.
- [standard] Icon categories: single purpose (avoid using outside their intended purpose) and multi-purpose (depending on context); check the icon's usage description in the icon explorer or Figma.
- [standard] Don't overuse icons: if you struggle to find a clear icon for every item, reconsider whether icons are needed.
- [standard] Use text labels to support comprehension; if a UI element has a text label there's usually no need for an accessible label on the icon (set the `label` prop to an empty string in code).
- [standard] If an icon has no text label or accessible text, provide a clear label with the `label` prop.
- [standard] If an icon communicates additional information (e.g. warning, external link), make sure assistive technologies can access it via the icon label or another method.
- [standard] When icons sit inside interactive elements, the pointer target should be at least 24×24px unless exempt from WCAG Target Size (Minimum) AA; the icon button component ensures a large enough target.
- [standard] Icons are spacing-neutral; whitespace should come from the surrounding composition. The `spacing` prop is deprecated and will be removed; wrap icons in a Flex primitive with explicit padding tokens for migration.
- [standard] Don't scale or resize icons; use existing sizes and components instead.
- [standard] Default size is 16×16px with no padding; center-align them in larger spaces. Small 12px icons exist for tight spaces (e.g. chevrons in buttons and menus) and are used sparingly; regular icons are not available larger than 16px, so use icon tile for sizes 20–48px.

## Tag
https://atlassian.design/components/tag/usage
- [standard] Use tags to categorize and organize lower-priority metadata such as categories, attributes or topics that support scanning and filtering; for important attributes such as workflow status, system state, priority, permissions or promotional labels, use a lozenge.
- [standard] Tags can be non-interactive or interactive (linking and removable with a close button) and are designed to be displayed within a tag group, which controls layout and alignment.
- [standard] Parts: label, optional leading swatch (color as wayfinding, e.g. Jira epic or parent labels), optional leading element (icon or other element), optional close button (`isRemovable`), optional badge (`trailingMetric`).
- [standard] Use tags for object-related content; for people, teams, projects or spaces use avatar tag.
- [standard] Don't use tags to communicate status; they have less visual prominence than lozenges to create hierarchy.
- [standard] When representing a tagging/labelling feature, use the term "Tags" and the hashtag icon for consistency; don't use different terminology or iconography for the same concept.
- [standard] Don't use tags inline with body text or user-generated long-form text.
- [standard] Use `swatchBefore` only when the color has meaning and is used for wayfinding; don't use it just to increase prominence.
- [standard] Avoid line wrapping in tags; tag has a maxWidth of 200px (or custom) causing truncation, so keep non-user-generated labels short.

## Popup
https://atlassian.design/components/popup/usage
- [standard] Use popup to display brief content in an overlay; if it's meant to help complete a small task, use a modal dialog instead.
- [standard] Don't make popups that scroll; there isn't enough visual affordance for hidden content.
- [standard] Avoid nesting popups wherever possible.
- [standard] Use `role` to indicate the interactive element type (usually `menu` or `dialog`); a dialog popup needs a `label` or `titleId` for an accessible name.
- [standard] The popup opens with Enter and is dismissed with Escape, and is always dismissed when clicking outside; avoid required fields inside popups.
- [standard] Placement: use the `placement` prop (`auto`, `top`, `right`, `left`, `bottom`); it moves automatically near the screen edge; `auto` puts it on the side with the most space; `fallbackPlacements` provides backup positions.
- [standard] Use modal dialog for interactive overlays and tooltip for non-essential, non-interactive messages.

## Breadcrumbs
https://atlassian.design/components/breadcrumbs/usage
- [standard] Breadcrumbs help users orient themselves; they are a useful addition to, but shouldn't replace, the main navigation.
- [standard] Use them for nested navigation, each item a link, showing hierarchical progress from the highest item level to the lowest, typically from the app landing page to the current page or content.
- [standard] Parts: item name (section or page, usually a link), separator (between items, usually a forward slash, same font as the rest), optional icon or avatar before/after the page title.
- [standard] Separators should have the same color contrast as surrounding text and should not be announced by screen readers.
- [standard] Collapsed breadcrumbs (ellipsis) count as a single list item for assistive technology; the default label is "Show more breadcrumbs".
- [standard] Use `isNavigation={false}` for breadcrumbs that aren't part of main navigation (e.g. search result listings) to reduce noise for assistive technology users.
- [standard] Breadcrumb items should exactly reflect the page or app section titles for screen readers.
- [recommendation] Use breadcrumbs when users most likely landed from an external source, and for large sites or complex hierarchically arranged apps; apps can toggle or auto-collapse them.
- [standard] Don't let breadcrumbs visually overwhelm the page; place them at the top-left, above the page title; in apps, avoid using the topmost hierarchy level unless the navigation sidebar is collapsed.

## Spinner
https://atlassian.design/components/spinner/usage
- [standard] Spinners indicate a system process that will end with content displayed; they animate when user action is initiated and disappear once content appears.
- [standard] Only show a spinner if the expected wait is more than a second; only one spinner per page at any time.
- [standard] Always use a `label` that accurately describes the process ("loading", "submitting", "processing").
- [standard] Spinners are an exception to reduced motion: don't disable them, because a frozen spinner can look like the process stopped.
- [standard] For a spinner triggered by a button, use the `LoadingButton` export from button.
- [standard] Place the spinner in the part of the page being updated, or where you want attention when loading finishes.
- [standard] When placing a spinner over content, apply the `opacity.loading` token to the content container to de-emphasize it.
