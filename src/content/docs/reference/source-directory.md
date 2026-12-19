---
title: "Source Directory"
description: "Index of every original source used in this research."
sidebar:
  order: 9
---

Index of every original source used in this research. Deep links are added as each documentation tree is verified; only links confirmed against the live site are listed, never reconstructed from memory.

Status: hub URLs verified (they are the canonical entry points supplied by the brief and are stable). Section-level links pending structure mapping.

## Primary design-system sources

### A. Apple Human Interface Guidelines
- **Organisation:** Apple Inc.
- **Hub:** https://developer.apple.com/design/human-interface-guidelines/
- **Covers:** design principles; foundations (colour, typography, layout, materials, icons, images, branding, dark mode); components; patterns; inputs; technologies; platform-specific guidance for iOS, iPadOS, macOS, watchOS, tvOS, visionOS.
- **Topic classification:** product philosophy, visual foundations, components, interaction, motion, accessibility, platform conventions, privacy.
- **Detail doc:** `01-organisation-research/apple-hig.md`
- **Notes:** HIG is a recommendation source rather than a normative standard; it describes platform conventions, not testable requirements.

### B. Google Material Design 3 + Android design
- **Organisation:** Google
- **Hubs:** https://m3.material.io/ · https://developer.android.com/design
- **Covers:** Material 3 foundations, styles, components, patterns, accessibility, personalisation/dynamic colour, expressive design; Android platform conventions.
- **Topic classification:** design foundations, components, motion, adaptive layouts, accessibility, platform integration.
- **Detail doc:** `01-organisation-research/google-material.md`
- **Notes:** m3.material.io and developer.android.com overlap but are not identical; record which guidance lives where.

### C. Microsoft Fluent Design System 2 + Windows app design
- **Organisation:** Microsoft
- **Hubs:** https://fluent2.microsoft.design/ · https://learn.microsoft.com/en-us/windows/apps/design/
- **Covers:** Fluent 2 foundations, components, patterns, accessibility, content design; Windows-specific design basics, controls, navigation, style, input, shell integration.
- **Topic classification:** design language, tokens, components, desktop conventions, cross-platform consistency, content.
- **Detail doc:** `01-organisation-research/microsoft-fluent.md`
- **Notes:** Treat Fluent 2 and the Windows design guidance separately where they differ.

### D. Atlassian Design System
- **Organisation:** Atlassian
- **Hub:** https://atlassian.design/
- **Covers:** foundations, tokens, components, patterns, content design, accessibility, resources.
- **Topic classification:** design-system architecture, consistency across a product suite, content design.
- **Detail doc:** `01-organisation-research/atlassian.md`

### E. IBM Carbon Design System
- **Organisation:** IBM
- **Hub:** https://carbondesignsystem.com/
- **Covers:** design language, foundations, components, patterns, data visualisation, accessibility, content guidance.
- **Topic classification:** enterprise UX, dense data interfaces, themes/tokens, governance.
- **Detail doc:** `01-organisation-research/ibm-carbon.md`

### F. Shopify Polaris
- **Organisation:** Shopify
- **Hub:** https://polaris.shopify.com/ → redirects to https://shopify.dev/docs/api/polaris (verified). Polaris is now documented across shopify.dev; see `01-organisation-research/shopify-polaris.md` for the split.
- **Covers:** design principles, visual design and layout, components, patterns, content guidelines, accessibility.
- **Topic classification:** merchant-facing product UX, forms, data tables, feedback states.
- **Detail doc:** `01-organisation-research/shopify-polaris.md`

### G. Mailchimp Content Style Guide
- **Organisation:** Mailchimp (Intuit)
- **Hub:** https://styleguide.mailchimp.com/
- **Covers:** brand voice and tone, grammar, punctuation, capitalisation, terminology, web elements, accessibility and inclusivity, writing for translation.
- **Topic classification:** content design, UX writing, editorial standards.
- **Detail doc:** `01-organisation-research/mailchimp.md`

### H. Nielsen Norman Group
- **Organisation:** Nielsen Norman Group
- **Hub:** https://www.nngroup.com/
- **Covers:** HCI, usability, interaction design, IA, visual design, research methods, mobile UX, accessibility, content.
- **Topic classification:** research organisation; the main supporting-evidence source for this library.
- **Detail doc:** `01-organisation-research/nngroup.md`
- **Notes:** Not a design system. Distinguish empirical findings from opinion pieces when citing.

### I. GOV.UK Design System
- **Organisation:** Government Digital Service (UK)
- **Hub:** https://design-system.service.gov.uk/
- **Covers:** styles, components, patterns, accessibility, content design, research.
- **Topic classification:** inclusive, service-oriented design; forms; error handling; content design.
- **Detail doc:** `01-organisation-research/govuk.md`

## Supporting sources

Used only to back specific claims, always cited next to the claim:

| Source | Used for |
|---|---|
| WCAG 2.2 (W3C) — https://www.w3.org/WAI/WCAG22/Understanding/ | Accessibility requirements; referenced when design-system guidance implements or exceeds WCAG. |
| ISO 9241-210 / ISO 9241-11 | Definitions of human-centred design and usability. |
| Peer-reviewed papers and canonical books | Origin of HCI principles (Norman, Miller, Hick, Fitts, Sweller, Cowan, Pirolli & Card, Palmer). Full references live beside each claim in the Master Handbook. |

## Verified section-level links

Only links that were actually opened during this research are listed. Leaf-level links (individual components, tokens, patterns) live in the corresponding organisation document.

### Apple HIG
| Section | URL |
|---|---|
| Getting started | https://developer.apple.com/design/human-interface-guidelines/getting-started |
| Design principles | https://developer.apple.com/design/human-interface-guidelines/design-principles |
| Foundations | https://developer.apple.com/design/human-interface-guidelines/foundations |
| Patterns | https://developer.apple.com/design/human-interface-guidelines/patterns |
| Components | https://developer.apple.com/design/human-interface-guidelines/components |
| Inputs | https://developer.apple.com/design/human-interface-guidelines/inputs |
| Technologies | https://developer.apple.com/design/human-interface-guidelines/technologies |

### Material Design 3 / Android
| Section | URL |
|---|---|
| Foundations | https://m3.material.io/foundations |
| Styles | https://m3.material.io/styles |
| Components | https://m3.material.io/components |
| Develop | https://m3.material.io/develop |
| Android UI design | https://developer.android.com/design/ui |
| Android architecture | https://developer.android.com/topic/architecture/intro |
| Android quality | https://developer.android.com/quality |
| Android adaptive layouts | https://developer.android.com/develop/adaptive-apps |

### Fluent 2 / Windows
| Section | URL |
|---|---|
| Fluent home | https://fluent2.microsoft.design/ |
| Design principles | https://fluent2.microsoft.design/design-principles/ |
| Design tokens | https://fluent2.microsoft.design/design-tokens/ |
| Accessibility | https://fluent2.microsoft.design/accessibility/ |
| Components | https://fluent2.microsoft.design/components/ |
| Windows design hub | https://learn.microsoft.com/en-us/windows/apps/design/ |
| Windows guidelines | https://learn.microsoft.com/en-us/windows/apps/design/guidelines-overview |
| Windows controls | https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/ |
| Windows input | https://learn.microsoft.com/en-us/windows/apps/develop/input/ |

### Atlassian
| Section | URL |
|---|---|
| Foundations | https://atlassian.design/foundations |
| Components | https://atlassian.design/components |
| Rovo UI | https://atlassian.design/rovo-ui |
| AI interaction guidelines | https://atlassian.design/rovo-ui/ai-interaction-guidelines |
| Release phases | https://atlassian.design/release-phases |

### IBM Carbon
| Section | URL |
|---|---|
| Getting started | https://carbondesignsystem.com/getting-started/about-carbon |
| Foundations | https://carbondesignsystem.com/building-blocks/foundations/ |
| Components | https://carbondesignsystem.com/building-blocks/core/components/overview |
| Patterns | https://carbondesignsystem.com/building-blocks/core/patterns/overview |
| Data visualisation | https://carbondesignsystem.com/building-blocks/data-visualization/overview |
| Building experiences | https://carbondesignsystem.com/building-experiences/overview |

### Shopify Polaris / app design
| Section | URL |
|---|---|
| Polaris API index | https://shopify.dev/docs/api/polaris |
| App design guidelines | https://shopify.dev/docs/apps/design |
| Visual design | https://shopify.dev/docs/apps/design/visual-design |
| Layout | https://shopify.dev/docs/apps/design/layout |
| App structure | https://shopify.dev/docs/apps/design/app-structure |
| App Home reference | https://shopify.dev/docs/api/app-home |

### Mailchimp
| Section | URL |
|---|---|
| Voice and tone | https://styleguide.mailchimp.com/voice-and-tone/ |
| Grammar and mechanics | https://styleguide.mailchimp.com/grammar-and-mechanics/ |
| Web elements | https://styleguide.mailchimp.com/web-elements/ |
| Writing for accessibility | https://styleguide.mailchimp.com/writing-for-accessibility/ |
| Writing for translation | https://styleguide.mailchimp.com/writing-for-translation/ |
| Creating structured content | https://styleguide.mailchimp.com/creating-structured-content/ |
| Word list | https://styleguide.mailchimp.com/word-list/ |

### NN/g
| Section | URL |
|---|---|
| Articles index | https://www.nngroup.com/articles/ |
| Reports & books | https://www.nngroup.com/reports/ |
| Research methods topic | https://www.nngroup.com/topic/research-methods/ |
| 10 usability heuristics | https://www.nngroup.com/articles/ten-usability-heuristics/ |
| Which UX research methods | https://www.nngroup.com/articles/which-ux-research-methods/ |
| Touch target size | https://www.nngroup.com/articles/touch-target-size/ |
| Errors in forms | https://www.nngroup.com/articles/errors-forms-design-guidelines/ |

### GOV.UK
| Section | URL |
|---|---|
| Get started | https://design-system.service.gov.uk/get-started/ |
| Styles | https://design-system.service.gov.uk/styles/ |
| Components | https://design-system.service.gov.uk/components/ |
| Patterns | https://design-system.service.gov.uk/patterns/ |
| Community | https://design-system.service.gov.uk/community/ |
| Accessibility | https://design-system.service.gov.uk/accessibility/ |
| Sitemap | https://design-system.service.gov.uk/sitemap/ |
