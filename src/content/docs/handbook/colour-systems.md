---
title: "Part 04 — Colour Systems"
description: "A usable product colour system has three layers, and confusing them is the root of most colour debt:"
sidebar:
  order: 4
---

## Preamble: three layers

A usable product colour system has three layers, and confusing them is the root of most colour debt:

1. **Palette (primitives).** Raw values with names that describe the colour, not the use: `blue-500`, `neutral-100`. Never referenced directly by UI.
2. **Semantic roles.** Meaning-bearing names mapped onto palette values: `surface`, `text-primary`, `action-primary`, `danger`, `focus-ring`. UI references these.
3. **Component tokens.** Narrow aliases where a component needs a specific decision: `button-primary-bg`. Optional, useful at scale.

Theming (light/dark, brand variants) means remapping layer 2, not editing components.

---

## 4.1 Colour theory basics

**Terms.**
- **Hue**: the colour family (red, blue…).
- **Saturation / chroma**: purity or intensity.
- **Lightness / value**: darkness to brightness.
- **Tint / shade / tone**: mixed with white / black / grey.

**Relationships.** Complementary (opposite hues: high contrast), analogous (adjacent hues: harmonious), triadic (three evenly spaced), split-complementary, monochromatic. Warm colours (red, orange, yellow) advance and draw attention; cool colours (blue, green) recede and calm.

**In products.** Relationships matter less than *roles*: most interfaces are neutrals plus one accent plus state colours. Use hue deliberately (one accent for action, reserved hues for meaning) rather than decorating with the wheel.

**Sources & confidence.** Colour theory is established craft [Convention]; warm/cool attention effects are supported but context-dependent [Research].

## 4.2 Semantic colour and colour roles

**Definition.** Colours named after their meaning, not their appearance: `danger`, `success`, `warning`, `info`, `focus`, plus structural roles (`background`, `surface`, `surface-raised`, `text-primary`, `text-secondary`, `border`).

**Why.** Meaning survives theming and rebranding; designers and engineers share a vocabulary; a hue change doesn't silently change semantics.

**Rules.**
- One meaning per colour, one colour per meaning within a product.
- Use state colours for state, not decoration: red only for errors/destructive, amber for caution, green for success/confirmation (and always with text or icon, never colour alone).
- Define "on-" pairs explicitly (`on-primary`, `on-surface`) so text placed on a colour has a guaranteed contrast partner.
- Interactive states (hover, pressed, disabled, focus) get roles too, not ad-hoc opacity values.

**Sources & confidence.** [Recommendation]; the role/token approach is documented by Material 3, Atlassian, Carbon, Fluent 2 and Polaris.

## 4.3 Brand colour vs product colour

**Definition.** Brand colour identifies the company (marketing, logo, moments); product colour supports the task.

**Why separate them.** A brand hue may not be legible as text, may collide with error colours, or may be too intense for large surfaces. Brand can appear as the accent where safe, while functional roles stay optimised.

**Rules.**
- Test the brand hue in every role it will occupy (text on white, white on it, large surface, small icon).
- If the brand hue fails contrast, keep it for non-text accents and derive an accessible variant for interactive use.
- Don't let a brand hue mean two things ("purple = our brand" and "purple = visited link" and "purple = AI").
- Reserve distinctive hues (e.g. AI gradients) for their meaning, or they stop meaning it.

**Sources & confidence.** [Interpretation], drawing on brand-vs-system guidance in the design systems.

## 4.4 Neutral palettes

**Definition.** The greys (often slightly tinted) that carry most of the interface: backgrounds, surfaces, borders, text.

**Why.** Most pixels are neutral. A good neutral ramp does most of the work of hierarchy; accents then stand out.

**Rules.**
- Build a ramp with enough steps (typically ~10) to cover background, subtle surface, borders, disabled text, secondary text, primary text.
- Tinted neutrals (a hint of the brand hue) feel cohesive; pure grey feels neutral but flat. Keep tint subtle and consistent.
- Text on light surfaces should use very dark neutrals, not pure black, in most systems; surfaces should avoid pure white in dark themes and pure black in light themes. This is convention, not law: check contrast and comfort.
- Define borders distinctly from dividers and from disabled states.

**Sources & confidence.** [Convention], consistent across Material, Carbon, Atlassian and Polaris.

## 4.5 Colour scales, tonal palettes and tokens

**Definition.** A scale is an ordered set of lightness steps for one hue (e.g. 0–100 tonal palette); a token is a named reference to a value.

**Rules.**
- Generate scales in a perceptually even way (OKLCH or similar perceptual space) rather than by naive HSL lightening, which shifts perceived saturation.
- Name primitives by hue and step; name semantics by role.
- Ensure pairs used together (text/background, icon/surface) are validated for contrast, not eyeballed.
- Keep the number of simultaneous hues small; each extra hue must earn its place.
- Document which tokens are themeable and which are fixed (state colours usually stay fixed across themes).

**Sources & confidence.** [Recommendation]; Material's tonal palettes, Carbon's themes and Atlassian's tokens are concrete examples.

## 4.6 Dark mode

**Definition.** A theme with dark surfaces and light text, usually mapped through the same semantic roles.

**Why it isn't inversion.** Inverting a light theme produces glare, muddy colours and broken elevation. Dark themes are designed separately.

**Rules.**
- Prefer dark grey surfaces over pure black, and off-white text over pure white (reduces halation/glare). Elevation is often expressed by *lighter* surfaces as layers rise, opposite to light mode's shadows.
- Desaturate and lighten saturated colours for dark backgrounds; the same brand red that works on white vibrates on black.
- Re-check every contrast pair; state colours often fail in dark mode.
- Images, illustrations and shadows need dark-mode variants or handling.
- Respect the system setting, offer an override, and remember some users need light mode despite preference.
- Don't rely on shadows for depth in dark themes; use surface lightness and borders.

**Sources & confidence.** [Recommendation] across Apple, Material, Fluent and Carbon dark-theme guidance.

## 4.7 Dynamic colour

**Definition.** Generating a theme from user context (e.g. wallpaper) while preserving semantic roles, as Android's Material You does.

**Rules.**
- Keep roles fixed and let only their values change: `danger` stays recognisably danger even if the seed hue shifts.
- Validate every generated pair for contrast.
- Provide a fallback default theme and let users opt out.
- Test with extreme seeds (very saturated, very dark, monochrome).
- Brand moments may stay fixed while surfaces adapt.

**Sources & confidence.** [Recommendation]; dynamic colour is documented by Material 3.

## 4.8 Colour accessibility and colour blindness

**Requirements.**
- WCAG 2.2 contrast: 4.5:1 normal text, 3:1 large text and UI components/graphics [Standard].
- Never use colour alone to convey information: pair with text, icon, pattern or position [Standard under WCAG 1.4.1 "Use of Color"].
- Focus indicators must be clearly visible against both background and component (WCAG 2.4.11/2.4.13 in 2.2) [Standard].

**Practice.**
- Preview under deuteranopia, protanopia, tritanopia and achromatopsia. Roughly 1 in 12 men and 1 in 200 women have some colour-vision deficiency [Research, approximate prevalence].
- Prefer lightness differences over hue differences for critical distinctions; lightness survives all forms of colour blindness.
- Use redundant coding: error text + icon + red border, not red border alone.
- Beware red/green pairings for success/error as the only distinction.
- Test in high-contrast and forced-colours modes.

**Sources & confidence.** WCAG [Standard]; prevalence figures [Research].

## 4.9 Colour in data visualisation

**Rules.**
- **Categorical** palettes: few hues (typically 5–8), equal perceptual weight, colour-blind-safe, consistent order.
- **Sequential**: one hue varying in lightness, for magnitude.
- **Diverging**: two hues around a neutral midpoint, for signed data.
- Avoid rainbow scales for ordered data: they create false boundaries and are not perceptually uniform.
- Never rely on colour alone: direct labels, legends with shapes, patterns, and accessible tables.
- Keep semantic colours consistent (red = bad/negative only if that's the domain's meaning; in some domains red = hot or high, not bad).
- Check charts in greyscale and with colour-blindness simulations.

**Sources & confidence.** [Recommendation]; Carbon's data-visualisation guidance and Material's chart guidance cover this in detail; perceptual uniformness is [Research].

## 4.10 Procedure: building a palette

1. Choose a brand hue and validate it in text, fill and large-surface roles.
2. Build perceptual ramps (lightness steps) for the brand hue and neutrals; add fixed state hues (error, warning, success, info, focus).
3. Assign semantic roles; define on-colours for every filled surface.
4. Pair every text/background combination and check contrast programmatically.
5. Map roles to light and dark themes; re-check all pairs.
6. Emit tokens (primitives → semantic → optional component) and document usage rules.
7. Build a test page that renders every pair and component state in both themes, plus colour-blindness simulations.
8. Review on real screens, real content and real displays (including low-quality panels and sunlight).

## Common mistakes

- Colour chosen for aesthetics then justified semantically.
- Red/green as the only error/success signal.
- Contrast checked for body text only; disabled states, borders, placeholders and focus rings fail.
- Dark mode made by inversion.
- Too many hues, each with too many steps, with no role documentation.
- Brand hue doing double duty as a semantic state.
- Dynamic/themed colours changing meaning.
- Charts using rainbow scales and no direct labels.
- Tokens named after values (`light-blue-button`) instead of roles (`action-primary`).
