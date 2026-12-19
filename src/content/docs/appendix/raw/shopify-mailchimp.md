---
title: "Raw extraction: Shopify and Mailchimp"
description: "Additional pages beyond ../shopify-polaris.md and ../mailchimp.md."
---

:::caution[Unedited extraction]
This page was written by research agents directly from the source documentation. It is **unedited**: expect uneven depth, duplicated rules and extraction artefacts. The reviewed summaries live in **Organisations**.
:::

Additional pages beyond `../shopify-polaris.md` and `../mailchimp.md`. Sources: shopify.dev and styleguide.mailchimp.com only.

Labels: [standard] = the source states a requirement; [recommendation] = best practice.

## Polaris references (index)
https://shopify.dev/docs/api/polaris
- [standard] Every app surface (App Home, Admin, Checkout, Customer accounts, POS) uses Polaris, Shopify's unified UI framework built on web components, to deliver a consistent experience across the platform.
- [standard] App Home can be built two ways: as an iframe in Shopify admin using App Bridge and Polaris, or as a Preact-based UI extension.
- [standard] Extensions live in surfaces Shopify renders, and each surface has its own extension APIs and its own subset of Polaris web components.
- [standard] Analytics web components use ShopifyQL to render store data as charts, tables and lists.

## Using web components
https://shopify.dev/docs/api/polaris/using-polaris-web-components
- [standard] UI extensions are scaffolded with Preact by default; Preact hooks, Signals and standard web APIs are available.
- [standard] Always set `label` and `error` properties on form elements.
- [standard] Use appropriate heading levels with `s-heading` or the `heading` property.
- [standard] Test keyboard navigation throughout your extension.
- [standard] Use `labelAccessibilityVisibility` to visually hide labels while keeping them available to assistive technologies.
- [standard] Use `accessibilityRole` to specify the ARIA role of a component.
- [standard] Web components are accessible by default: semantic HTML, keyboard navigation, ARIA attributes, focus management and adequate contrast; they warn when required accessibility properties are missing.
- [standard] Interactive elements can't contain other interactive elements (per the HTML spec).
- [standard] Set `target="auto"` so internal links open in the same tab and external URLs in a new tab.
- [recommendation] Use `s-clickable` only as an escape hatch when `s-link` or `s-button` can't achieve a specific design; prefer `s-link` and `s-button`.
- [standard] `s-stack` and `s-grid` have no spacing between children by default; use the `gap` property.
- [standard] `direction="inline"` on `s-stack` makes children wrap when space is limited; `s-grid` lets children overflow unless you configure template rows or columns.
- [standard] For shorthand properties like `border`, order matters: `size-keyword`, `color-keyword`, `style-keyword`.
- [standard] Use responsive values (`@container ...`) with a mobile-first approach: the fallback (false) value must work at the smallest size.
- [standard] Wrap content in `s-query-container` to enable responsive value queries; add `containername` to target a specific ancestor.
- [standard] Quote responsive values containing reserved characters (brackets, commas).
- [standard] Scale values are middle-out: `small-500` … `base` … `large-500`; `small` and `large` alias `small-100` and `large-100`.
- [standard] Component styling is controlled by the merchant's branding settings and can't be overridden with custom CSS.
- [standard] Each input must have a `name` attribute for form dirty-state tracking to work.
- [standard] Form values in events are always strings, even numeric inputs; multi-select components expose `values` as an array of strings.
- [standard] `tone` applies a group of colour tokens (`critical`, `success`, `info`); `color` adjusts intensity (`subdued`, `strong`); `variant` changes rendering.
- [standard] In React 18 server-rendered apps, pass `undefined` instead of `false` for boolean properties (a `"false"` attribute still turns the property on).
- [recommendation] Use `onInput` for real-time validation or character counting, and `onChange` to validate after the user finishes input.

## Web components (index)
https://shopify.dev/docs/api/app-home/latest/web-components
- [standard] Polaris provides the web component library for displaying data, getting input and triggering API calls; the components follow Shopify's design system so the app looks and feels native to the admin.
- [standard] Polaris has no range or slider component; to collect a number within limits (such as a percentage), use the number field.
- [standard] Analytics web components ship separately from Polaris in the Analytics UI library, with their own versions.
- Component catalogue (rules are per page, not stated on this index): Actions: button, button group, clickable, clickable chip, link, menu. Analytics: metric card, metrics bar. Feedback and status indicators: badge, banner, empty state, progress, spinner. Forms: checkbox, choice list, color field, color picker, date field, date picker, drop zone, email field, money field, number field, password field, search field, select, switch, text area, text field, URL field. Layout and structure: box, divider, grid, ordered list, page, query container, section, stack, table, unordered list. Media and visuals: avatar, icon, image, thumbnail. Overlays: modal, popover. Typography and content: chip, heading, number, paragraph, text, tooltip.
- [standard] Each component page is at https://shopify.dev/docs/api/app-home/latest/web-components/<category>/<component> (e.g. .../actions/button) and was not fetched individually for this extraction.

## Versioning and compatibility
https://shopify.dev/docs/api/app-home/latest/web-components/versioning
- [recommendation] For production, load the stable channel for your major version, `polaris-N.js` (e.g. `polaris-2.js`), so fixes and new components arrive without a script-tag change.
- [standard] To lock an app to exactly one release, load `polaris-N.M.js`; published stable versions are immutable except for critical security fixes.
- [standard] Load App Bridge alongside Polaris; the `shopify-api-key` meta tag tells it which app is loading. App Bridge is not versioned with Polaris.
- [standard] If you set the Polaris release in both `AppProvider` and `shopifyApp`, keep them the same; if they disagree the browser downloads a file the app never runs.
- [standard] Don't use `AppProvider` on the login page: from version 2.0.0 it always loads App Bridge, and the login page opens outside the Shopify admin.
- [recommendation] For Analytics UI, use `analytics-ui-1.js` in production; load App Bridge, then Polaris, then Analytics UI, in that order.
- [standard] If the app sets a Content Security Policy, add `'wasm-unsafe-eval'` to `script-src` and allow `https://cdn.shopify.com` in `script-src` and `connect-src` on every route that renders analytics components.
- [standard] Match `@shopify/polaris-types` to the release loaded (`^N.0.0` for a channel, `~N.M.0` for a stable release, `^N.M.0-rc.0` for a release candidate).

## Patterns (index)
https://shopify.dev/docs/api/app-home/latest/patterns
- [standard] Use one of the two pattern types when building common pages: templates (full page layouts) and compositions (smaller groupings of web components and APIs that solve specific tasks).
- [recommendation] Use a template as the starting point so the app feels familiar in the Shopify admin and meets merchant expectations for navigation, spacing and interaction.
- [standard] Each pattern combines web components and APIs into performant layouts while satisfying Built for Shopify requirements out of the box.
- Templates: homepage, index (resource index), details, settings.
- Compositions: account connection, app card, callout card, footer help, index table, interstitial nav, media card, metrics card, resource list, setup guide.

## Homepage template
https://shopify.dev/docs/api/app-home/latest/patterns/templates/homepage
- [standard] The homepage is the landing page (`app._index.jsx` in React Router apps): give a clear entry point and daily value through status updates, metrics and clear actions.
- [standard] Surface key information at a glance: performance metrics, items needing attention, and onboarding guidance for new users.
- [standard] Build each card as a section; put anything that describes or acts on a whole card in its header, not its body.
- [standard] Name each section with `heading` and add supporting text with `subheading`.
- [standard] Use the `supplemental` slot for a card's status (e.g. setup progress) and the `secondary-actions` slot for its actions (e.g. a link to see more or a dismiss button).
- [standard] A section without a visible heading (e.g. a metrics row) still needs an `accessibilityLabel`.
- [standard] Put lists such as setup steps and news straight into the section with a divider between rows, instead of a box around each one; keep bordered tiles for items that stand on their own in a grid (templates, apps).
- [recommendation] Use banners sparingly; only one banner visible at a time.
- [standard] If a banner or card can be dismissed, persist that (local storage or database) so it isn't shown again to the same user.
- [standard] Keep setup instructions brief and direct; only ask merchants for required information.
- [standard] Setup steps sit directly in the card separated by dividers; a step's details open beneath it, aligned with its label, without their own box.
- [standard] Give icon-only buttons an `accessibilityLabel`.
- [standard] When a tile is wholly clickable, it holds no button of its own.
- [standard] The metrics section should give quick statistics or status updates on how the app is performing.

## Index template (resource index)
https://shopify.dev/docs/api/app-home/latest/patterns/templates/resource-index
- [standard] The index route file uses a plural noun for the resource type (e.g. `app.products.jsx`).
- [standard] Show the empty state only when the merchant has created no resources yet; put the illustration in the `graphic` slot, the description in `subheading`, buttons in `secondary-actions` and `primary-action`.
- [standard] Show the table only when at least one resource exists.
- [standard] Give a section that wraps a table or empty state an `accessibilityLabel`.
- [standard] Table header cells declare their role: `listSlot="primary"` for the main column, `format="numeric"` for numbers.
- [standard] If the table needs more than 100 rows, use pagination (`paginate`, `hasPreviousPage`, `hasNextPage`, `onPreviousPage`, `onNextPage`).
- [recommendation] Use the Intents API to make empty states actionable (e.g. browse or create a Shopify product) and show a toast when the intent completes with `ok`.

## Details template
https://shopify.dev/docs/api/app-home/latest/patterns/templates/details
- [standard] The details route file uses `app.[resource].$id.jsx`.
- [standard] Use a dual-column layout: the primary column for information that defines the resource, the secondary (aside) column for supporting information such as status, metadata and summaries.
- [standard] Provide breadcrumb navigation so merchants can return without the browser back button.
- [standard] Group the page into sections; put anything that describes or acts on a whole section in its header, not its body.
- [standard] Name each section with `heading` and add supporting text with `subheading`.
- [standard] Use the `accessory` slot for details that qualify the heading (such as a count), `supplemental` for the section's status, and `primary-action` / `secondary-actions` for its actions.
- [standard] When a section holds a table, set `padding="none"` so the table reaches the section's edges.
- [standard] If more than 10 rows are needed, details-page tables use pagination (`paginate`, `hasPreviousPage`, `hasNextPage`, `onPreviousPage`, `onNextPage`).
- [standard] Use `subheading` for supporting text instead of a paragraph in the section body.
- [standard] Report the resource's status in the `supplemental` slot of a sidebar section.
- [standard] An icon-only action needs an `accessibilityLabel`.
- [standard] Confirm destructive actions (delete) with a modal that requires explicit confirmation, and warn about permanent loss in the modal.
- [standard] Add `data-save-bar` to a form to enable the Save Bar API, which shows save/discard controls when the form has unsaved changes.

## Settings template
https://shopify.dev/docs/api/app-home/latest/patterns/templates/settings
- [standard] The settings route is defined in a file like `app.settings.jsx`.
- [standard] Make each group of settings a section; name it with `heading` and explain what it controls with `subheading` rather than a paragraph in the body.
- [standard] When a group holds a list of items that each have their own status or action (connected accounts, tools), nest a section for each item so its heading, subheading and action sit together in its header.
- [standard] Use `data-save-bar` on the form so unsaved changes are protected.
- [standard] Use the `accessory` slot for content that qualifies the heading (e.g. a help link with a tooltip).
- [standard] With `padding="none"`, hold rows in a lightly padded box so they fill the card without a second border and keep room for focus rings.
- [standard] Separate nested item sections with a divider.
- [standard] Confirm destructive actions (reset) with a modal, and show a toast on completion.

## Writing about Mailchimp
https://styleguide.mailchimp.com/writing-about-mailchimp/
- [standard] Mailchimp is one word, spelled with a capital M and a lowercase c.
- [standard] Never break up the name to create new names for a product, service or program; never use "chimp" alone except for real chimpanzees.
- [standard] Avoid imagery or language that refers to apes (banana, monkey, "chimptastic").
- [standard] Never personify Freddie: don't write in his voice or create content from his perspective.

## TL;DR
https://styleguide.mailchimp.com/tldr/
- [standard] Good content is clear, useful, friendly and appropriate.
- [standard] Mailchimp's voice is human, familiar, friendly and straightforward; tone changes with the situation but is generally informal, with humour but clarity valued over entertainment.
- [standard] The priority is to educate users about products without patronizing or confusing them.
- [standard] Don't reference age or disability unless relevant; avoid gendered language and use the singular "they"; use a person's preferred pronouns or just their name when you don't know them.
- [standard] Group related ideas, use descriptive headers, focus the message and lead with the main point.
- [standard] Use active voice, positive language, short words and sentences, specific examples; avoid unnecessary modifiers and vague language.
- [standard] Use contractions freely, the serial comma, no underline and no combination of italic, bold, caps and underline.
- [standard] Organize a page around one topic with clear descriptive terms in titles and headings.
- [standard] Give every image descriptive alt text.
- [standard] Buttons always contain actions, clear and concise, with every word capitalized (including articles).
- [standard] Sentence case for checkboxes and radio buttons; title case for drop-down menu names and form titles; sentence case for menu items and form fields.
- [standard] Title case for main navigation and headings; sentence case for subnavigation and subheadings.
- [standard] Organize headings in a hierarchy, heading first then subheadings in order; include the most relevant keywords.
- [standard] Link relevant keywords, never "Click here", "Click for more information" or "Read this"; provide links when referring to websites, relevant content and trusted external resources.
- [standard] Use lists for steps, groups or sets of info, with a brief introduction; number lists when order matters.
- [standard] Only request information needed and intended to be used; don't ask for irrelevant personal information like gender.
- [standard] For accessibility: hierarchy with the most important information first, similar topics in one paragraph, plain language, descriptive links, no directional instructions, labelled form inputs, and careful thought about required fields.
- [standard] For translation: active voice, no double negatives, contractions with caution, no synonyms for the same word within a piece, brevity without sacrificing clarity (repeat words if a translator needs them), no slang/idioms/clichés, no unnecessary abbreviations.
- [standard] When in doubt, read your writing out loud.

## Writing Goals and Principles
https://styleguide.mailchimp.com/writing-principles/
- [standard] Every piece of content should aim to empower (inform and encourage), respect (no patronizing, be considerate and inclusive, communicate with people rather than market at them), educate (give the exact information needed and opportunities to learn more), guide (friendly, helpful tour guide) and speak truth (no dramatic storytelling or grandiose claims; focus on real strengths).
- [standard] Content must be clear (simple words and sentences), useful (purpose, audience and need considered before writing), friendly (warm and human) and appropriate (tone adapts to reader and subject).

## Further Reading
https://styleguide.mailchimp.com/further-reading/
- The page states no rules; it lists style guides Mailchimp admires (18F, Buzzfeed, A List Apart) and resources for building your own guide (accessibility guides, Conscious Style Guide, GLAAD Media Reference Guide).
- [standard] To adapt the guide for your own organization, the source is on GitHub (mailchimp/style-guide) under a Creative Commons BY-NC 4.0 license requiring credit to Mailchimp.

## Copyright and Trademarks
https://styleguide.mailchimp.com/copyright-and-trademarks/
- [standard] Copyright protection begins when a work is first created; registration is needed to enforce it in the US, and a copyright notice, while not required, is recommended because it cuts off an innocent-infringement defense.
- [standard] Display proper and prominent copyright notice: at minimum "© [YEAR] Mailchimp."
- [standard] Obtain a license before using another creator's copyrighted work, and check its terms (where, how long, price, exclusivity, permitted uses, restrictions).
- [standard] Give the copyright owner credit and link to the original source when using their image or design; get permission first.
- [standard] Images from Google image search are not licensed for fair use; use stock or Creative Commons sources (e.g. Flickr search).
- [standard] Always link to the source of a copyrighted element used on social media, and never make it look like you created someone else's work.
- [standard] Trademark symbols: ™ for unregistered goods, ℠ for unregistered services, ® for marks registered with the USPTO. Never use ® on an unregistered mark (it can be fraud), and place the symbol as close to the mark as possible.
- [standard] Indicate Mailchimp's mark as Mailchimp® with the ® in the upper right, or lower right below the word; all caps (MAILCHIMP) is also used.
- [standard] Note trademarks properly the first time they're used in a press release or article, or wherever the trademark and copyright notice doesn't appear.
- [recommendation] Avoid descriptive marks when naming products; prefer fanciful, arbitrary or suggestive marks.
- [standard] Consult the legal team before using a name for a product and before licensing something under Creative Commons; register all trademarks.

## Coverage notes
- Not re-extracted because already in `../shopify-polaris.md`: https://shopify.dev/docs/apps/design, .../visual-design, .../layout, .../app-structure.
- Not re-extracted because already in `../mailchimp.md`: voice-and-tone, writing-about-people, grammar-and-mechanics, web-elements, writing-educational-content, writing-legal-content, writing-email-newsletters, writing-for-social-media, writing-for-accessibility, writing-for-translation, creating-structured-content, word-list.
- Not fetched individually (each is its own page under the patterns index; the index and all four templates were captured): compositions at https://shopify.dev/docs/api/app-home/latest/patterns/compositions/ - account-connection, app-card, callout-card, footer-help, index-table, interstitial-nav, media-card, metrics-card, resource-list, setup-guide.
- Every Mailchimp page linked from https://styleguide.mailchimp.com/ is now extracted across the two files.
