---
title: "Document 3 — Cross-Organisation Comparison"
description: "A comparison of the nine surveyed sources across the project's comparison dimensions."
sidebar:
  order: 3
---

A comparison of the nine surveyed sources across the project's comparison dimensions. Only documented, verified material is used; cells marked *pending* mean the topic exists in the source but has not yet been extracted in detail.

Legend: ✓ documented · ~ partial/implied · – not covered by that source · ? pending verification

---

## 3.1 Design philosophy

| Source | What it documents |
|---|---|
| Apple | A "Design principles" page exists in Getting started (contents pending extraction); platform-specific "Designing for…" guidance for 7 platforms. HIG is guidance, not a specification. |
| Google | Material "principles" under Foundations overview; usability guidance: emphasise key actions, don't overwhelm, test and iterate. |
| Microsoft | Fluent design principles (adapt to platform; reduce clutter; include diverse abilities early; consistent visual language) and Windows principles (effortless, calm, personal, familiar, complete + coherent). |
| Atlassian | No single philosophy page mapped; principles are embedded in foundations and accessibility guidance. |
| IBM Carbon | The system is presented as a design language; no separate principles page in the mapped structure. Enterprise-first framing via "Building experiences" lifecycle. |
| Shopify | "Match the admin"; high bar for design quality; accessibility as a standard. |
| Mailchimp | Voice and tone: clear before entertaining, subtle over noisy, wry over farcical, never condescending. |
| NN/g | Usability heuristics as an evaluative framework. |
| GOV.UK | "Community principles" and a contribution model documented; design principles live in the Service Manual rather than the Design System. |

**Reading.** The platform owners articulate principles most explicitly (Fluent, Material); enterprise systems encode them in practice; GOV.UK separates the design system from the wider service manual.

## 3.2 Visual foundations

| Source | Foundations documented |
|---|---|
| Apple | Accessibility, app icons, branding, colour, dark mode, icons, images, immersive experiences, inclusion, layout, materials, motion, privacy, RTL, SF Symbols, spatial layout, typography, writing. |
| Google | Colour, typography, shape, motion, elevation, icons, spacing (Styles); layout, interaction, content design, writing, tokens, usability, customisation, desktop, watches, XR (Foundations). |
| Microsoft | Layout, typography, colour, colour tokens, design tokens, elevation, material, shapes, motion, iconography; Windows signature experiences. |
| Atlassian | Tokens, accessibility, content, spacing, grid, colour, typography, motion, iconography, illustrations, logos, elevation, border, radius. |
| Carbon | 2x Grid, accessibility, colour, content, icons, pictograms, motion, spacing, themes, typography, Carbon for AI. |
| Shopify | Visual design page (contrast, icon, colour roles); Polaris web components. |
| Mailchimp | Content only; no visual foundations. |
| NN/g | Visual design is a topic area; specific articles pending. |
| GOV.UK | Page structure, typography, links, lists, colour, images, spacing. |

## 3.3 Typography

| Source | Position |
|---|---|
| Apple | Built-in text styles, Dynamic Type, minimise typefaces, readable sizes, layout adapts to all sizes. |
| Google | 30 type styles (15 baseline, 15 emphasised) across display/headline/title/body/label; variable fonts encouraged; tokens for font, line height, size, tracking, weight. |
| Microsoft | Sentence case; contrast requirements; baseline alignment; semantic type ramp. |
| Atlassian | Atlassian Sans/Mono in product; Charlie Sans for brand; heading levels accessible; rem-based scaling. |
| Carbon | IBM Plex; 12–92 px scale; productive vs expressive sets. |
| Shopify | Headings distinct by size/weight, never colour or link-like underlines. |
| Mailchimp | Grammar and capitalisation rules (sentence vs title case by element). |
| NN/g | Pending article extraction. |
| GOV.UK | Typeface, type scale, headings, paragraphs, links, lists, override classes (index verified; typography page itself 404s). |

**Universal.** Text contrast minimums and scalable text appear across Apple, Fluent, Atlassian, Carbon, Shopify, GOV.UK and Material. **Divergence.** Sentence case is the default for Fluent, Mailchimp headings and GOV.UK-style content, while Mailchimp prescribes title case for titles and main navigation, and Fluent uses title case on iOS/macOS. That is a platform/context difference, not a contradiction.

## 3.4 Colour

| Source | Position |
|---|---|
| Apple | Semantic system colours; light/dark/increased-contrast variants; never colour alone; 4.5:1 minimum, strive for 7:1 in dark mode. |
| Google | 26+ colour roles; three contrast levels; dynamic colour optional; contrast tokens. |
| Microsoft | Global vs alias tokens; semantic colours for status only; states darken with interaction; focus thickens stroke. |
| Atlassian | Role-based: neutral, brand, information, success, warning, danger, discovery, accent, inverse, input; selection vs focus distinct. |
| Carbon | Tokens over hex; roles stable across themes; neutrals dominate; core blue for primary action. |
| Shopify | State colours only (green/yellow/orange/red) with fixed meanings; never colour for categories. |
| Mailchimp | No colour system (content guide). |
| NN/g | Pending. |
| GOV.UK | Fixed palette; functional colours; WCAG 2.2 AA; focus yellow only for focus. |

**Universal.** Semantic roles, no colour-only meaning, contrast AA. **Organisation-specific.** GOV.UK's fixed palette and focus yellow; Atlassian's nine named roles; Carbon's theme model.

## 3.5 Layout and spacing

| Source | Base unit / grid |
|---|---|
| Apple | Size classes over device names; safe areas; progressive disclosure. |
| Google | 8 dp spacing (`space100` = 8 dp); responsive breakpoints (compact → extra-large). |
| Microsoft | 4 px base; documented ramp; 44/48 touch minimums; 12-column common web grid. |
| Atlassian | 8 px base; 12-column main-content grid; breakpoints on viewport width; fixed-wide 1296 px default. |
| Carbon | 8 px mini unit; 16 px padding; five breakpoints 320–1584 px. |
| Shopify | 4 px grid; single-column homepages; container-based layout. |
| Mailchimp | N/A. |
| NN/g | N/A. |
| GOV.UK | Two-thirds layout; 1020 px max width; responsive spacing scale (grows above 640 px). |

**Reading.** 4 px and 8 px bases coexist (4 px for fine spacing in Fluent/Shopify, 8 px for component/layout scales in Atlassian/Carbon/Material). That is a scale detail, not a philosophical conflict.

## 3.6 Components

| Source | Evidence available |
|---|---|
| Apple | 8 component groups (content, layout, menus/actions, navigation/search, presentation, selection/input, status, system experiences); leaf pages pending. |
| Google | ~40 component families, each with overview/guidelines/specs/accessibility; buttons accessibility extracted. |
| Microsoft | React web (core + 7 AI components), iOS, Android, Windows, React Native libraries. |
| Atlassian | ~85 components in 10 groups; primitives and tooling. |
| Carbon | 44 components, 18 patterns; forms pattern extracted. |
| Shopify | Polaris web components across App Home and UI extensions. |
| Mailchimp | N/A. |
| NN/g | Component-level research pending (heuristics and form errors extracted). |
| GOV.UK | 40 components documented; several extracted. |

## 3.7 Interaction and navigation

| Source | Distinctive position |
|---|---|
| Apple | Modality only with benefit; always dismissible; platform gestures (undo on iOS not redefined). |
| Google | Predictive back on Android; gestures respond in real time. |
| Microsoft | Focus management in reading order; reflow at 400%. |
| Atlassian | Selected vs focused states explicitly separated. |
| Carbon | Focus states required for every interactive element; motion productive vs expressive. |
| Shopify | Don't recreate admin chrome; app window only for immersive tasks launched from the body. |
| Mailchimp | N/A. |
| NN/g | Heuristics #3 user control/freedom; #5 error prevention. |
| GOV.UK | One question per page; back link + continue button mandatory; error-summary focus management. |

## 3.8 Motion

| Source | Position |
|---|---|
| Apple | Purposeful, optional, brief, cancelable; reduced motion replaces axis transitions with fades. |
| Google | Physics-based springs (stiffness, damping, velocity); expressive vs standard schemes; motion tokens. |
| Microsoft | Functional, natural, consistent, appealing; larger = longer; ease-out/in-out; no-motion setting. |
| Atlassian | 50–150 ms interactions, 150–400 ms transitions; semantic motion tokens; reduced motion mandatory. |
| Carbon | Easing tokens; productive vs expressive; 90–120 ms micro-interactions with ease-out; reduced-motion alternative required. |
| Shopify | Not yet extracted. |
| Mailchimp | N/A. |
| NN/g | Pending. |
| GOV.UK | Not yet extracted. |

**Universal.** Reduced-motion support, purposeful-only motion, shorter for frequent actions. **Divergence.** Duration ranges differ slightly at the edges (Atlassian up to 400 ms for transitions; Material's spring model has no fixed durations), but the overlapping guidance agrees.

## 3.9 Accessibility

| Source | Framework / claim |
|---|---|
| Apple | WCAG AA contrast; 200% Dynamic Type; 28×28 pt controls; never colour alone. |
| Google | Per-component accessibility pages; usability distinguished from accessibility. |
| Microsoft | WCAG **2.1** AA stated in Fluent 2; focus order; 400% reflow. |
| Atlassian | WCAG contrast; semantic HTML; reading level; reflow; assistive-tech testing. |
| Carbon | IBM Accessibility Checklist based on WCAG AA, Section 508, European standards. |
| Shopify | 4.5:1 contrast; colour not alone; accessibility guidance linked from app design. |
| Mailchimp | Writing for accessibility (headings, links, alt text, captions, contrast). |
| NN/g | Heuristics and form-error guidance. |
| GOV.UK | WCAG 2.2 AA referenced; Design System doesn't guarantee accessibility; accessibility strategy. |

**Version drift (real disagreement to preserve).** Microsoft's Fluent 2 page cites WCAG 2.1 AA, while GOV.UK, Atlassian and Carbon reference newer/later criteria (WCAG 2.2 in GOV.UK's colour page). WCAG 2.2 is backward-compatible with 2.1, so meeting 2.2 satisfies 2.1, but a source citing 2.1 may not cover 2.2's new criteria (e.g. 2.5.7 dragging, 2.5.8 target size, 3.3.8 accessible authentication).

## 3.10 Content

| Source | Position |
|---|---|
| Apple | Clear, active voice, verb labels, errors near the problem without blame. |
| Google | Writing best practices; alt text ≤125 chars; no "image of". |
| Microsoft | Content design + engineering; platform-case rules; error messages never blame; abbreviations on first use. |
| Atlassian | Content foundation; Rovo voice; inclusive language; dates/times. |
| Carbon | Content is a foundation; forms labels 1–3 words, sentence case, no colon. |
| Shopify | App Store review requirements on promotions, ads, review requests in extensions. |
| Mailchimp | The most complete content style guide surveyed: voice, grammar, punctuation, numbers, web elements, accessibility, translation. |
| NN/g | Form-error guidelines. |
| GOV.UK | Content design as a first-class discipline: question pages, error messages, plain language; never "please/sorry/invalid". |

**Notable agreement.** Descriptive link text and no "click here" (Mailchimp, Fluent, GOV.UK, Apple's general clarity). **Notable disagreement.** Validation timing: GOV.UK validates on submit; NN/g recommends inline validation after field completion; Carbon recommends inline on blur. Each is defensible in context: GOV.UK prioritises server-side reliability and summary-first errors; NN/g/Carbon prioritise immediate correction. Preserve the disagreement and test in context.

## 3.11 Research

| Source | Research posture |
|---|---|
| NN/g | The research organisation: methods taxonomy, heuristics, empirical articles. |
| GOV.UK | Continuous research model; "share research findings", "propose a component" processes. |
| Atlassian | Research criteria in contribution lifecycle (pending detail). |
| Carbon | Product Development Lifecycle as a contribution process. |
| Microsoft | Fluent includes content engineering and evaluation guidance for AI output. |
| Apple, Google, Shopify, Mailchimp | Guidance is published as documentation; underlying research is not always cited. |

## 3.12 Platform conventions

| Source | Platforms covered |
|---|---|
| Apple | iOS, iPadOS, macOS, watchOS, tvOS, visionOS, games, iPhone Duo. |
| Google | Android, Wear, TV, Cars, XR, AI glasses, Widgets, Desktop, large screens. |
| Microsoft | Web React, iOS, Android, Windows, React Native; Windows-specific design. |
| Atlassian | Web products (cross-platform by nature). |
| Carbon | Web (React/Web Components), enterprise. |
| Shopify | Web admin, mobile admin, POS, checkout/customer account extensions. |
| Mailchimp | Web content. |
| NN/g | Cross-platform research. |
| GOV.UK | Web services. |

## 3.13 Architecture and governance

| Source | Model observed |
|---|---|
| Apple | Closed, first-party guidance; no public contribution process mapped. |
| Google | Public sitemap; component specs; open-source implementations (Compose, MDC, Flutter, Web). |
| Microsoft | Multi-platform libraries; "Contribute" page; component roadmap. |
| Atlassian | Release phases; Figma libraries; tooling; deprecated components listed. |
| Carbon | Contribution overview, component checklist, Carbon Labs; 44 components/18 patterns. |
| Shopify | App Home versioning; Polaris now embedded in shopify.dev API docs. |
| Mailchimp | Editorial guide with word list; no contribution model mapped. |
| NN/g | Research publication, not a system. |
| GOV.UK | Community: research, propose/develop components, contribution criteria, lifecycle statuses. |

---

## Summary per the brief

### 1. Universal principles
- Accessibility contrast minimums and never colour alone (all systems that address UI).
- Semantic colour roles and design tokens (Material, Fluent, Atlassian, Carbon; GOV.UK functional colours).
- Clear hierarchy, limited type sizes, consistent spacing scales.
- Platform-native navigation adapted per platform.
- Purposeful, reduced-motion-respectful animation.
- Plain language, descriptive links, non-blaming errors.
- Motion and feedback proportional to significance.

### 2. Platform-specific recommendations
- Back navigation: iOS swipe/nav-bar back; Android system/predictive back; web browser back.
- Modality: iOS sheets; Android dialogs/sheets; desktop dialogs.
- Pointer and hover: macOS/Windows/web only.
- Touch targets and gestures: iOS and Android guidance.
- Case conventions: Fluent sentence case except iOS/macOS title case.

### 3. Organisation-specific approaches
- GOV.UK: one question per page, error summary, fixed palette, component lifecycle.
- Atlassian: nine colour roles, selected vs focused distinction, Rovo AI guidelines.
- Carbon: 2x grid, themes, data-visualisation depth, contribution checklist.
- Shopify: admin-first app design and App Store design requirements.
- Mailchimp: content-first style guide.
- Apple: platform-specific HIG across seven platforms.
- Microsoft: Fluent 2 + Windows split; AI content engineering.
- Google: tokens and expressive/physics motion.

### 4. Conflicting guidance
- Validation timing (submit vs blur vs inline) — see 3.10.
- WCAG version cited (2.1 vs 2.2) — see 3.9.
- Required-field marking (asterisk vs optional) and its inverse.
- Sentence case vs title case by platform/context.
- Spacing base 4 px vs 8 px (scale detail).
- Dark-mode surface strategy (inversion vs designed elevation).

### 5. Areas without a universal standard
- Icon-only button conventions (kebab vs dots vs gear vs ellipsis).
- Empty-state structure and tone.
- Toast placement and duration.
- Destructive confirmation vs undo preference.
- Error message wording formulas beyond the basics.
- AI interface patterns (rapidly evolving; Atlassian and Microsoft are ahead here).
- Data-table responsive strategy.

### 6. Newer approaches replacing older conventions
- Physics/spring motion replacing fixed easing+duration (Material 3).
- Semantic tokens replacing value-named styles (all major systems).
- Colour roles + dynamic colour replacing fixed brand palettes (Material).
- AI content and interaction guidance (Fluent, Rovo).
- App store design requirements as design-system extensions (Shopify).

### Practical implications
1. Follow the platform for navigation and gestures; own the brand for visual identity and content.
2. Adopt a three-layer token architecture if you ship more than one theme or platform.
3. Treat validation timing, required-field marking and case conventions as explicit product decisions, documented, not defaults copied blindly.
4. Cite the WCAG version you actually target (2.2 AA recommended) and test against it.
5. Keep disagreements visible in your own guidelines instead of silently picking one source.
