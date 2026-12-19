---
title: "GOV.UK Design System"
description: "Homepage notes GOV.UK Frontend v6.6.0 (release note dated 15 October 2026)."
---

- **Organisation:** Government Digital Service (UK)
- **Official hub:** https://design-system.service.gov.uk/
- **Status:** ◐ Structure mapped. Rule extraction pending.
- **Platform:** Web services.

## Documentation map

Homepage notes GOV.UK Frontend v6.6.0 (release note dated 15 October 2026).

- **Get started** https://design-system.service.gov.uk/get-started/
  - Setup: prototyping `/get-started/prototyping/` · production `/get-started/production/`
  - How-to guides: labels and legends headings `/get-started/labels-legends-headings/` · extending and modifying components `/get-started/extending-and-modifying-components/` · focus states `/get-started/focus-states/` · updated type scale `/get-started/new-type-scale/`
- **Styles** https://design-system.service.gov.uk/styles/
  - Page structure: page template · layout · spacing · section break
  - Typography: typeface · type scale · headings · paragraphs · links · lists · font override classes
  - Visual elements: colour · images
- **Components** https://design-system.service.gov.uk/components/
  - Accordion · back link · breadcrumbs · button · character count · checkboxes · cookie banner · date input · details · error message · error summary · exit this page · feedback · fieldset · file upload · generic header · footer · header · inset text · language navigation · notification banner · pagination · panel · password input · phase banner · radios · select · service navigation · skip link · summary list · table · tabs · tag · task list · text input · textarea · warning text
  - (each at `/components/<name>/`)
- **Patterns** https://design-system.service.gov.uk/patterns/
  - Ask users for: addresses · bank details · dates · email addresses · equality information · names · National Insurance numbers · passwords · payment card details · phone numbers
  - Help users to: check a service is suitable · check answers · complete multiple tasks · confirm a phone number · confirm an email address · contact a department or service team · create a username · create accounts · exit a page quickly · navigate a service · recover from validation errors · start using a service
  - Pages: confirmation pages · cookies page · interruption pages · page not found pages · question pages · service unavailable pages · step by step navigation · there is a problem with the service pages
  - (each at `/patterns/<name>/`)
- **Community** https://design-system.service.gov.uk/community/
  - What we're working on: upcoming components and patterns · roadmap · what's new
  - Ways to get involved: continuous research · share research findings · propose a component or pattern · develop a component or pattern · propose a content change using GitHub
  - How we work: community principles · contribution criteria · blogs talks podcasts · component lifecycle statuses
  - Resources: resources and tools
  - Events: Design System Day · Code of Conduct
- **Accessibility** https://design-system.service.gov.uk/accessibility/
  - Accessibility strategy `/accessibility/accessibility-strategy/`
  - Addressing accessibility issues in your service `/accessibility/address-issues/`
  - Accessibility statement `/accessibility-statement/`
- Site: sitemap `/sitemap/` · contact `/contact/` · cookies `/cookies/` · privacy policy `/privacy-policy/`

## Extracted guidance

Labels: [standard] = GOV.UK states a requirement; [recommendation] = best practice. URLs on design-system.service.gov.uk.

### Typography (subpages; the index URL 404s)

**Typeface** https://design-system.service.gov.uk/styles/typeface/
- [standard] Services on the service.gov.uk subdomain must use the GDS Transport font.
- [recommendation] If your service is publicly available on another subdomain, use an alternative typeface and follow the guidance on changing the font.
- [recommendation] If unsure, read the service manual's "If your service is not on GOV.UK" or contact the Design System team.

**Type scale** https://design-system.service.gov.uk/styles/type-scale/
- [standard] Start new components from existing typography styles; a new style must align with a point on the type scale.
- [standard] Every scale point uses a line height in a multiple of 5 px, for consistent vertical rhythm.
- [standard] Output CSS in relative units (`em`/`rem`), not pixels, so text resizes on zoom.
- [standard] Use the `govuk-font` mixin (`@include govuk-font($size: 19)`); use `govuk-font-size` if only size and line height are wanted.
- [recommendation] The "large screens" scale applies above the 640 px tablet breakpoint (e.g. 48 → 32 px, 36 → 27 px on small screens).

**Headings** https://design-system.service.gov.uk/styles/headings/
- [standard] Use heading tags (`<h1>`, `<h2>`…) for semantics, and heading classes only for visual styling.
- [standard] Follow the usual hierarchy of heading levels and styles (`govuk-heading-l` for `<h1>`, `govuk-heading-m` for `<h2>`).
- [standard] Sentence case for all headings.
- [recommendation] Long-form pages: `govuk-heading-xl` for `<h1>`, stepping down one level per heading.
- [recommendation] Any deliberate hierarchy change for visual balance needs accessibility testing first.

**Paragraphs** https://design-system.service.gov.uk/styles/paragraphs/
- [standard] Default paragraph font size is 19 px.
- [recommendation] One lead paragraph per page to summarise content.
- [recommendation] `govuk-body-s` (16 px) sparingly; most body copy stays at 19 px.
- [recommendation] Use paragraph variants for hierarchy rather than inventing sizes.

**Links** https://design-system.service.gov.uk/styles/links/
- [standard] Don't include the full stop in linked text at the end of a sentence.
- [recommendation] Avoid opening links in a new tab/window; if needed, say "opens in new tab" in the link text.
- [standard] With `target="_blank"`, include `rel="noreferrer noopener"` (reverse tabnabbing).
- [standard] Links on dark backgrounds (`govuk-link--inverse`) need 4.5:1 contrast (WCAG 2.2 1.4.3 AA).
- [recommendation] For external non-government links, make it clear in the text; no external-link icon.
- [recommendation] Remove underlines only when context already indicates a link.
- [recommendation] Use `govuk-link--no-visited-state` where visited state is unhelpful.

**Lists** https://design-system.service.gov.uk/styles/lists/
- [standard] Introduce bulleted lists with a lead-in line ending in a colon.
- [standard] Bulleted items start lowercase with no full stop.
- [standard] Numbered lists when order matters; items are complete sentences ending in full stops, no lead-in needed.
- [recommendation] Use lists to break text into manageable chunks; add extra spacing when items wrap.

### Colour https://design-system.service.gov.uk/styles/colour/
- [standard] Always use the GOV.UK colour palette.
- [standard] Text and interactive elements must meet WCAG 2.2 success criterion 1.4.3 Contrast (minimum), level AA.
- [recommendation] Use `govuk-functional-colour` (e.g. `"brand"`) rather than copied hex values, so palette updates apply.
- [recommendation] Functional colours only in their intended context; otherwise `govuk-colour("red")`.
- [recommendation] Focus yellow (#ffdd00) only to indicate focus.

### Layout https://design-system.service.gov.uk/styles/layout/
- [recommendation] Small screens first, single column; don't assume devices.
- [recommendation] Prefer two-thirds (or two-thirds plus one-third) layouts; usually no more than 75 characters per line.
- [recommendation] Main content always in a two-thirds column, even without a one-third companion; default max width 1020 px.
- [recommendation] Back link, breadcrumbs and phase banner inside `govuk-width-container`; `govuk-main-wrapper` on `<main>` for vertical padding.
- [recommendation] `govuk-visually-hidden` (and `-focusable`) for screen-reader-only content.

### Spacing https://design-system.service.gov.uk/styles/spacing/
- [recommendation] Responsive scale: units 0–3 fixed; 4–9 grow above the 640 px tablet breakpoint (unit 6 = 20 px then 30 px).
- [recommendation] Use `govuk-responsive-margin`/`padding` mixins or `govuk-spacing`, not arbitrary values.
- [recommendation] Override classes for minor adjustments only.

### Question pages https://design-system.service.gov.uk/patterns/question-pages/
- [standard] Every question page includes a back link, page heading and continue button.
- [recommendation] One question per page; make the `<label>`/`<legend>` the page heading so screen readers hear it once.
- [standard] Never mark mandatory fields with asterisks; add "(optional)" to optional labels (or legends for radios/checkboxes).
- [recommendation] Button labelled "Continue", not "Next", left-aligned.
- [recommendation] Hint text: one short sentence, no full stops, no links.
- [recommendation] Unique heading per page; section name as a caption.
- [recommendation] Progress indicator only if research shows it helps.

### Check answers https://design-system.service.gov.uk/patterns/check-answers/
- [recommendation] One page immediately before confirmation for small/medium transactions; summary cards for repeated items.
- [recommendation] Title says what to do; submit button names the action ("Accept and send").
- [standard] A "Change" link per section, with hidden text describing what it changes.
- [recommendation] Pre-populate previous answers and return users here after editing.
- [recommendation] Show skipped optional answers as "Not provided".
- [recommendation] Two-thirds layout for short answers; full width for longer ones.

### Recover from validation errors https://design-system.service.gov.uk/patterns/validation/
- [standard] Turn off HTML5 validation: add `novalidate`, no `required`.
- [standard] On error, re-show the page with entered values, prefix `<title>` with "Error: ", show a focused error summary and inline error messages.
- [standard] Always validate server-side, even with client-side validation.
- [recommendation] Validate on continue/submit, not on blur or while typing, unless research shows it helps.
- [recommendation] Accept varied formats; ignore stray spaces, punctuation or dictation artefacts rather than erroring.
- [recommendation] Don't use validation for eligibility or permissions; explain on a dedicated page.

### Error summary https://design-system.service.gov.uk/components/error-summary/
- [standard] Always show it on validation error, even for a single error, paired with inline messages.
- [standard] Move keyboard focus to it, heading "There is a problem", link each error to its answer, match the inline wording.
- [recommendation] Top of `main`, below back link/breadcrumbs, above the `<h1>`.
- [recommendation] Link to the first field with an error (or the first field), and the first radio/checkbox item.

### Error message https://design-system.service.gov.uk/components/error-message/
- [standard] Red message after question and hint text, with a red border tying it to the question.
- [standard] Don't clear fields; keep both passing and failing answers.
- [standard] Never use it for eligibility, permission or service problems; use a dedicated page.
- [recommendation] Reuse the label's language; same message inline and in the summary.
- [recommendation] Avoid jargon, "please", "sorry", "valid/invalid" and humour; say what happened and how to fix it.

### Text input https://design-system.service.gov.uk/components/text-input/
- [standard] Every input needs a label, usually visible, above it, short, sentence case, no colon.
- [recommendation] Don't use placeholder text as a label, hint or example.
- [recommendation] Use `autocomplete` where an input purpose applies (WCAG 2.2 1.3.5).
- [standard] Never block copy and paste.
- [recommendation] Avoid `maxlength`; if unavoidable, state the limit in the hint and only error after normalisation.
- [recommendation] Avoid `<input type="number">`; use `inputmode="numeric"` for whole numbers, `"decimal"` for decimals.

### Button https://design-system.service.gov.uk/components/button/
- [recommendation] Sentence case describing the action ("Continue", "Save and continue", "Accept and send").
- [recommendation] Align the primary button to the left edge of the form.
- [recommendation] Avoid multiple default buttons per page; secondary buttons for secondary actions.
- [recommendation] Warning buttons sparingly, only for serious irreversible actions, with confirmation and not colour alone.
- [recommendation] Avoid disabled buttons (poor contrast, confusing) unless research shows they help.

### Accessibility https://design-system.service.gov.uk/accessibility/
- [recommendation] Using the Design System does not make a service accessible; still research, design, develop and test for accessibility.
- [recommendation] Follow the accessibility strategy and the "Addressing accessibility issues" guidance.
- [recommendation] Use the Service Manual's accessibility and assisted digital guidance.

### Components and patterns (extended pass)

**Character count** https://design-system.service.gov.uk/components/character-count/
- [recommendation] Test without a character count first; use it only when there's a good reason to limit input.
- [standard] On too many characters, show an error above the field as well as the count below it.

**Date input** https://design-system.service.gov.uk/components/date-input/
- [standard] Group day, month and year in a fieldset with a legend; never auto-tab between them.
- [recommendation] Accept full or abbreviated month names; `autocomplete="bday-*"` for dates of birth (WCAG 2.2 in production).

**File upload** https://design-system.service.gov.uk/components/file-upload/
- [recommendation] Only ask for an upload if critical to the service.
- [recommendation] Let users reuse an uploaded file within a journey unless it raises a major security/privacy concern.

**Radios** https://design-system.service.gov.uk/components/radios/
- [recommendation] Don't pre-select; order alphabetically by default.
- [standard] Offer "None of the above" or "I do not know" where valid: users cannot deselect without refreshing.

**Checkboxes** https://design-system.service.gov.uk/components/checkboxes/
- [recommendation] Don't pre-select; a "none" option last, after a divider, when none is valid.
- [standard] Without JavaScript, error if "none" is selected with another option.

**Select** https://design-system.service.gov.uk/components/select/
- [recommendation] Last resort in public-facing services; narrow options with questions first.
- [standard] No multiple-selection support; use checkboxes.

**Summary list** https://design-system.service.gov.uk/components/summary-list/
- [standard] Only for key–value information; table or list for tabular data or plain lists.
- [recommendation] Visually hidden text in row actions ("Change name") for screen readers.

**Table** https://design-system.service.gov.uk/components/table/
- [standard] Never for page layout; use the grid.
- [recommendation] Caption, `scope` on headers, right-aligned numbers when comparing columns.

**Tabs** https://design-system.service.gov.uk/components/tabs/
- [recommendation] Not as page navigation; never disable a tab.

**Tag** https://design-system.service.gov.uk/components/tag/
- [standard] Status only: never links, buttons or interactive.
- [recommendation] Adjectives, not verbs; never colour alone.

**Task list** https://design-system.service.gov.uk/components/task-list/
- [recommendation] Only when users can't or don't want to finish in one sitting and need to choose the order.
- [standard] Not to show answers (summary list) or for a fixed-order service.

**Warning text** https://design-system.service.gov.uk/components/warning-text/
- [recommendation] For important warnings such as legal consequences of an action or inaction.
- [recommendation] Rewrite the visually hidden "Warning" text to suit context.

**Notification banner** https://design-system.service.gov.uk/components/notification-banner/
- [standard] Not for validation errors or alongside an error summary; use banners sparingly as people often miss them.
- [standard] Success banners need `role="alert"`, a "Success" heading, and removal when the user moves page.

**Panel** https://design-system.service.gov.uk/components/panel/
- [standard] Only on confirmation or interruption pages; never to highlight other information.

**Addresses** https://design-system.service.gov.uk/patterns/addresses/
- [recommendation] Address lookup for UK addresses, with a manual option for international or unlisted addresses.
- [standard] Accept postcodes in any case, with or without spaces or punctuation; `autocomplete` on every field (WCAG 2.2 in production).

**Dates** https://design-system.service.gov.uk/patterns/dates/
- [recommendation] Date input for memorable dates; match the original format when copying from a document or card.
- [recommendation] Never make a JavaScript calendar the only input; allow typing. Use 13+ for the day and 9 or less for the month in examples.

**Names** https://design-system.service.gov.uk/patterns/names/
- [recommendation] Consider a single "Full name" field: not everyone's name fits first/last; support all characters including numbers and symbols.
- [standard] `spellcheck="false"` and `autocomplete` (`name`, `given-name`, `family-name`) (WCAG 2.2 in production).

**Passwords** https://design-system.service.gov.uk/patterns/passwords/
- [standard] At least 8 characters, no maximum, allow paste, explain restrictions, block common passwords.
- [standard] Never force regular changes, never email passwords, never say whether username or password was wrong; allow 5–10 attempts before lockout.
- [recommendation] Avoid reset questions; use a time-limited reset link.

**Confirm an email address** https://design-system.service.gov.uk/patterns/confirm-an-email-address/
- [recommendation] Only use a confirmation loop when email is critical or a wrong address would expose sensitive data; it proves access, not identity.
- [standard] Expire the link after a set time, after one use, when superseded, or if the email changes; explain expiry.

**Exit a page quickly** https://design-system.service.gov.uk/patterns/exit-a-page-quickly/
- [recommendation] When sensitive information could put someone at risk of abuse or retaliation.
- [standard] Show an interruption page after the start point and before the button first appears, covering the button, the Shift-3 shortcut and that history is not erased.

## What still needs doing

- Extract styles rules (type scale, spacing, colour, layout, focus states).
- Extract component guidance: when to use, when not, error states, accessibility, content.
- Extract pattern guidance, especially forms, validation errors, check answers, question pages.
- Read the accessibility strategy and the contribution model.
- Capture the "one thing per page" philosophy and its documented rationale.
