---
title: "GOV.UK Design System — raw extraction (components, patterns, accessibility, community)"
description: "Source: design-system.service.gov.uk only."
---

:::caution[Unedited extraction]
This page was written by research agents directly from the source documentation. It is **unedited**: expect uneven depth, duplicated rules and extraction artefacts. The reviewed summaries live in **Organisations**.
:::

Source: design-system.service.gov.uk only. Labels: [standard] = GOV.UK states a requirement; [recommendation] = best practice.
This file complements `01-organisation-research/govuk.md` (which already covers typography, colour, layout, spacing, question pages, check answers, validation, error summary, error message, text input, button, character count, date input, file upload, radios, checkboxes, select, summary list, table, tabs, tag, task list, warning text, notification banner, panel, addresses, dates, names, passwords, confirm an email address, exit a page quickly).

## Back link
https://design-system.service.gov.uk/components/back-link/
- [recommendation] Use it to help users go back to the previous page in a multi-page transaction, because some sites break on the browser back button and not all users know about it.
- [standard] Always include the Back link on GOV.UK question pages.
- [recommendation] You can include a back link on other pages within a multi-page transaction, if it makes sense.
- [standard] Never use the back link together with Breadcrumbs; do research to learn which users find more helpful.
- [standard] Always place back links at the top of a page, before the `<main>` element, so the "Skip to main content" link can skip all navigation including the back link.
- [standard] The link must take users to the previous page in the state they last saw it.
- [recommendation] Where possible, make the back link work without JavaScript; if not possible, hide it when JavaScript is unavailable.
- [recommendation] Default text "Back" suits simple journeys; for complex journeys use something like "Go back to [page]" so users know where it leads.
- [standard] On dark backgrounds use `govuk-back-link--inverse`; the background must have at least 4.5:1 contrast with white (WCAG 2.2 1.4.3 AA).

## Breadcrumbs
https://design-system.service.gov.uk/components/breadcrumbs/
- [recommendation] Use when you need to help users understand and move between multiple levels of a website.
- [standard] Do not use on flat-structure websites, or to show progress through a linear journey or transaction.
- [recommendation] If other navigation (such as a sidebar) is present, consider whether users need breadcrumbs as well.
- [standard] Always place breadcrumbs at the top of a page, before `<main>`, so "Skip to main content" skips them.
- [standard] Breadcrumbs should start with your home page and end with the parent section of the current page (not the current page itself).
- [recommendation] For long breadcrumbs, add `govuk-breadcrumbs--collapse-on-mobile` (`collapseOnMobile: true`) to show only the first and last items on mobile.
- [standard] On dark backgrounds use `govuk-breadcrumbs--inverse`; background contrast with white must be at least 4.5:1 (WCAG 2.2 1.4.3 AA).

## Cookie banner
https://design-system.service.gov.uk/components/cookie-banner/
- [standard] Use this component if your service sets any cookies on a user's device.
- [standard] You must tell users about the cookies you set and let them accept or reject non-essential cookies ("non-essential" includes HTML5 local storage, service workers and any other technology that stores files on the device).
- [standard] Audit and categorise your cookies (per the cookies page pattern) before choosing an option; this page is not legal advice, and your organisation is accountable for PECR and GDPR compliance (check with a privacy expert).
- [standard] Show the banner every time until the user accepts/rejects via its buttons or saves preferences on the cookies page.
- [standard] After accept/reject: hide the banner message, show a confirmation with a "hide" button, and set a cookie saving preferences for 1 year.
- [standard] Do not show the banner once preferences are saved, and do not set any non-essential cookie the user has not previously accepted.
- [standard] Position the banner after the opening `<body>` tag and before the "skip to main content" link (`bodyStart` block in the Nunjucks template).
- [standard] Do not make it sticky with `position: fixed` or similar, so it doesn't obscure focused content (WCAG 2.2 2.4.11 Focus not obscured).
- [recommendation] Option 1, essential cookies only: you may skip the banner, but must tell users via a cookies page linked from the footer.
- [recommendation] Option 2, non-essential cookies set server-side: put the banner in a form so all users (with or without JavaScript) can submit accept/reject; reload to show the confirmation.
- [recommendation] Server-side: tell users about all cookies in one message regardless of JavaScript, so consent is not re-asked on the next visit.
- [recommendation] Option 3, non-essential cookies set only by client-side JavaScript: hide with `hidden` and use JS to show; on choice, hide the message, show the confirmation with `tabindex="-1"` and `role="alert"`, and move focus to it.
- [recommendation] Include the service name in the banner heading, since it differs from cookies set by the main GOV.UK platform.
- [recommendation] Change the example text if third parties set cookies, or if you use cookies for anything other than analytics or remembering settings; keep it as short as possible while accurate.
- [recommendation] Use the cookies page pattern for more advice on writing about cookies.

## Details
https://design-system.service.gov.uk/components/details/
- [recommendation] Use to make a page easier to scan when it holds information only some users need.
- [standard] Do not use it to hide information the majority of users need.
- [recommendation] With only 1 section of content, prefer details over tabs or an accordion; it is less visually prominent, suiting less important content.
- [recommendation] Write short, descriptive summary link text so users can tell whether they need to open it.
- [recommendation] Bear in mind research shows some users avoid the link thinking it navigates away, and some voice-assist users may not be able to interact with it.

## Exit this page
https://design-system.service.gov.uk/components/exit-this-page/
- [standard] For service journeys you must use this component with the Exit a page quickly pattern.
- [recommendation] Use on pages with sensitive information that could put someone at risk of abuse or retaliation, or reveal plans to escape harm (for example a victim leaving a domestic abuser).
- [recommendation] Use on all pages of a service or only the sensitive parts; it also suits standalone content such as dashboards and guidance.
- [standard] Do not use it if the service or content is unlikely to put a user at risk.
- [recommendation] Bear in mind it may discourage some users who do not identify as at risk.
- [standard] Position it at the top of the page, above the grid (`govuk-grid-row`) but inside the width container (`govuk-width-container`).
- [standard] By default it loads the BBC Weather homepage; you can change the URL, but avoid sites showing personalised content (frequently/last visited, suggestions), which could put the user at risk.
- [recommendation] Add the "secondary link" (an extra `govuk-skip-link`) in the layout file, under the page template's default skip link at the top of the body; its `href` should match the button's URL. The component works without it but is less accessible.
- [standard] The button and secondary link carry `rel="nofollow noreferrer"` so the linked page gets no information about the last page visited.
- [standard] Decide whether session data is kept after exit; for example link to a URL in your service that clears the session, then redirect elsewhere.
- [recommendation] Built-in enhancements: a loading overlay for slow connections, and 3 progress dots showing shift-key presses (3 presses within 5 seconds).
- [recommendation] The shift-3-times shortcut and the secondary link are the two alternative activation methods, tested for accessibility and discretion.

## Feedback
https://design-system.service.gov.uk/components/feedback/
- [recommendation] Trial component: use it to let users give feedback at any point in their journey, to understand service performance and improvements.
- [recommendation] Show it on as many pages as you can, without distracting users.
- [recommendation] Place it just before the footer (`footerStart` block in the Nunjucks page template).
- [standard] The heading and message should say why you want feedback and what you'll do with it; try to say how long it takes and how feedback differs from asking for support.
- [standard] Include a link to a feedback page, either a GOV.UK feedback page or your own if you need specific questions.

## Fieldset
https://design-system.service.gov.uk/components/fieldset/
- [recommendation] Use to group related form inputs, for example a set of text inputs for an address.
- [standard] The first element inside a fieldset must be a `legend` describing the group (a question like "What is your current address?" or a statement like "Personal details").
- [recommendation] On one-question-per-page services, set the legend contents as the page heading, so screen reader users hear it only once.
- [recommendation] For question pages with a group of inputs, include the question as the legend so screen reader users know the inputs relate to it.
- [recommendation] Put general help text in the legend only if it would help and cannot be written as hint text; keep it as short as possible.
- [recommendation] Radios, checkboxes and date input macros already include a fieldset.

## GOV.UK footer
https://design-system.service.gov.uk/components/footer/
- [recommendation] The footer provides copyright, licensing and other information; use it at the bottom of every page of your service.
- [standard] Add a copyright notice to clarify who owns the copyright; GOV.UK services should add the coat of arms for consistency.
- [standard] Make clear whether content is available for re-use and under what licence; use the Open Government Licence unless the National Archives has permitted a different one.
- [recommendation] Links you can add: privacy notice, accessibility statement, cookies page, terms and conditions, help content; use the text "Privacy", "Accessibility", "Cookies" and "Terms and conditions".
- [standard] If you include help links, place them consistently and make them function similarly on every page (WCAG 2.2 3.2.6 Consistent help).
- [recommendation] Only add GOV.UK secondary navigation if you're creating a GOV.UK service and want users to be able to navigate away from it; probably not for a linear form-type service.
- [standard] The GOV.UK footer (and header) should only be used by services on the GOV.UK website; services outside the GOV.UK proposition should stop using them and create their own.

## GOV.UK header
https://design-system.service.gov.uk/components/header/
- [standard] Use the GOV.UK header if your service is hosted on gov.uk/[myservice], [myservice].service.gov.uk or [myblog].blog.gov.uk.
- [standard] Use it at the top of every page, to maintain user trust across GOV.UK and other government websites and services.
- [standard] If your service is not on those gov.uk domains, you must not use it, as it's not considered part of GOV.UK; use the Generic header instead.
- [recommendation] Most services should use the default header: GOV.UK logo plus GOV.UK-wide links and tools only. Do not add the GOV.UK topic menu.
- [standard] Do not show service name or navigation links in the GOV.UK header; use the Service navigation component instead.
- [standard] GOV.UK One Login maintains its own header; follow its documentation.
- [standard] Use the refreshed GOV.UK branding (Frontend v6+ drops the `govukRebrand` flag).

## Generic header
https://design-system.service.gov.uk/components/generic-header/
- [recommendation] Use it if your service is both a public-facing government service and not on the GOV.UK website (not part of the GOV.UK proposition), for consistency and trust across journeys that move between GOV.UK and other government sites.
- [standard] It helps your non-GOV.UK service not identify itself as part of GOV.UK, not use the crown or GOV.UK logotype, not use GDS Transport, and not use GOV.UK brand colours.
- [standard] If your service is on gov.uk/[myservice], [myservice].service.gov.uk or [myblog].blog.gov.uk, you must use the GOV.UK header instead.
- [recommendation] If using the page template, replace the default GOV.UK header with it, and follow the "Using GOV.UK Frontend without GOV.UK branding" guidance to remove other brand elements.
- [recommendation] Display your own brand logo, homepage link and font for the service name; follow your organisation's logo guidelines.
- [recommendation] The homepage link defaults to `/`; customise it to wherever makes most sense.
- [standard] Do not show navigation links in it; use Service navigation instead.

## Inset text
https://design-system.service.gov.uk/components/inset-text/
- [recommendation] Use to differentiate a block of text from surrounding content, for example quotes, examples or additional page information.
- [standard] Avoid using it to highlight very important information: some users don't notice it on complex pages or near other visually prominent elements; use Warning text for that.
- [recommendation] Use it very sparingly; it's less effective if overused.

## Language navigation
https://design-system.service.gov.uk/components/language-navigation/
- [recommendation] Trial component: use when your service can be provided in more than one language, for example switching between English and Welsh versions of the same page.
- [standard] Do not use it unless you can provide all the same key information on a page in another language.
- [recommendation] Use the native name of each language (such as Cymraeg for Welsh) so speakers recognise the link.
- [standard] The component does not translate content: you must create, test and maintain content for every language you offer.
- [standard] Make sure users do not lose data they have entered when switching language; never ask them to re-enter information they already gave.
- [recommendation] Choose a single consistent location and use the same placement throughout the service in all languages; users often switch languages to check their understanding.
- [recommendation] If only specific pages are translated, place it at the top of the page after the `h1`; elsewhere, put it in a sensible place in the heading structure with its own visible or hidden heading.
- [recommendation] If the whole service is translated, you can place it inside the Service navigation (its 'end' slot, optionally aligned inline with the navigation items).
- [standard] Translate the hidden text and attributes into the right languages: `aria-label` (default "language") into the page's language, and the per-link description text (for example "Change the language to English") into the language being linked to.
- [recommendation] On dark backgrounds use `govuk-language-navigation--inverse`; the background must have at least 4.5:1 contrast with white (WCAG 2.2 1.4.3 AA).
- [recommendation] Test with users in the intended language; consider translating component text (navigation, buttons, accordions), localise Frontend, and modify components for right-to-left scripts. Language and regional differences affect expected formats for names, numbers and addresses.

## Pagination
https://design-system.service.gov.uk/components/pagination/
- [recommendation] Consider it when a single page takes too long to load, or most users need only the first page or few pages.
- [recommendation] Only split content across pages if it improves performance or usability.
- [standard] Avoid 'infinite scroll' to auto-load content near the bottom of the page; it causes problems for keyboard users.
- [standard] Do not use this component for linear journeys such as a form; use the Button (usually "Continue") and Back link instead.
- [recommendation] Add it after the content on each page being paginated, and do not show it when there is only one page of content.
- [standard] Redirect users to the first page if they enter a URL of a page that no longer exists.
- [recommendation] For related content split across pages, use the 'block' style and stack links vertically so they're obvious to screen magnifier users; link labels can give context about the neighbouring pages.
- [recommendation] For pages of similar items (search results, case lists), use the list-type layout.
- [standard] Show the page number in the page `<title>` so screen reader users know they've moved page, for example "Search results (page 1 of 4)".
- [recommendation] Show an appropriate number of pages for the horizontal space: on small screens, current page plus previous/next and first/last; on larger screens, current plus at least one before and after, plus first and last.
- [recommendation] Replace skipped pages with ellipses (…) (for example 1 … 4 [5] 6 … 100).
- [standard] Do not show the previous link on the first page, or the next link on the last page.
- [recommendation] Consider filtering or sorting for long lists; apply it to the whole list (not just the current page), redirect to the first page of new results, and set defaults to minimise clicks.

## Phase banner
https://design-system.service.gov.uk/components/phase-banner/
- [standard] Services hosted on a service.gov.uk domain must use the phase banner until they pass a live assessment.
- [recommendation] Use an alpha banner when the service is in alpha, and a beta banner for private or public beta.
- [recommendation] Show it inside the `<header>` element directly after the Service navigation (or after the GOV.UK header if not using Service navigation); with Nunjucks use the `headerEnd` block.
- [recommendation] It appears on all pages, so users should understand it as a service-level message. You may place it elsewhere, but then you must customise the component and provide your own CSS.
- [recommendation] Use the Feedback component to collect feedback and link to a feedback page; see the Service Manual for what feedback to collect at each phase.

## Service navigation
https://design-system.service.gov.uk/components/service-navigation/
- [recommendation] Use it to help users understand they're using your service and to navigate around it; see the "Help users navigate a service" pattern to decide when to show navigation links.
- [standard] Do not show navigation links in the GOV.UK header; use this component instead.
- [recommendation] Use it to show your service name, navigation links, or both.
- [recommendation] Slots let you render custom HTML at specific places (start, end, navigationStart, navigationEnd); you must provide your own styles and JavaScript for slot content and decide its layout and positioning.
- [standard] Rename the `aria-label` of the section if slot content changes what it contains, for accuracy for assistive technology users.
- [recommendation] Slot contents may look or work differently in future Frontend releases; retest after each update.
- [recommendation] To align the 'end' slot inline with navigation items: in HTML place it before the closing `</div>` of the width container and add `govuk-service-navigation__inlining-container`; in Nunjucks set `align: "inline"` on the end slot. Useful for language navigation or account links.
- [recommendation] Use the refreshed GOV.UK branding (v6+ drops the `govukRebrand` flag).

## Skip link
https://design-system.service.gov.uk/components/skip-link/
- [standard] All GOV.UK pages must include a skip link.
- [recommendation] Usually place it immediately after the opening `<body>` tag; if using a cookie banner, place it immediately after the banner.
- [standard] You can ignore automated tool warnings that the skip link is not inside a landmark; do not wrap it in a `<nav>` region or move it inside the header.
- [recommendation] It helps keyboard users bypass top-level navigation and jump to main content; it is visually hidden until activated by keyboard.
- [recommendation] Research note: skip anchors persisting in URLs can make later pages jump to main content unexpectedly; feedback is mixed on whether this helps or confuses users, especially screen reader and keyboard-only users.

## Accordion
https://design-system.service.gov.uk/components/accordion/
- [recommendation] Only use it if evidence shows it helps users see an overview of multiple related sections, choose what to show, or compare information that would otherwise be on different pages.
- [recommendation] Test with users to decide whether it outweighs the problems of hiding content.
- [standard] Do not use an accordion for content all users need to see.
- [recommendation] Test content without an accordion first: simplify, split across pages, use headings, or anchor links.
- [recommendation] It works best for simple content and links.
- [standard] Do not use accordions to split a series of questions; use separate pages.
- [standard] Do not nest accordions within accordions.
- [standard] Do not use it if the amount of content will make the page slow to load.
- [recommendation] Never nest accordions, tabs or details within one another; choose based on whether users need multiple sections at once (accordion), quick switching (tabs), many sections (accordion), or one or two short items (details).
- [standard] With HTML, add a unique `id` to the `govuk-accordion` div; it must be unique across the domain to maintain persistent expanded state.
- [recommendation] Without JavaScript, all content shows with section labels as headings.
- [recommendation] Write heading and summary like button text: sentence case, describing the content, short. Long button text is hard for screen reader users to navigate.
- [recommendation] Only add a summary line if needed, and keep it as short as possible.
- [recommendation] Change the section heading level from `<h2>` if needed to fit the page's heading structure.
- [recommendation] By default session storage remembers expanded sections within the page session (turn off with `rememberExpanded: false`); use `govuk-accordion__section--expanded` (or `expanded: true`) to start sections open. You can make sections start and stay open, but not stay closed.
- [standard] Do not disable sections; remove a section with no content, or explain why it's empty when opened.

## Password input
https://design-system.service.gov.uk/components/password-input/
- [recommendation] Use whenever users create or enter a password; also read the passwords and creating user accounts patterns.
- [standard] Do not use it for anything other than a password; use text input for MFA codes, security questions and other personal information.
- [recommendation] It lets users show what they entered as plain text to check and reduce errors.
- [standard] On incorrect account details, do not reveal whether the username or password was wrong, and clear what was entered into the password input, to avoid helping fraudsters.
- [recommendation] Hide passwords by default until the user chooses to show them; users may not be in a private space.
- [standard] If you include two or more password inputs on a page, each show/hide toggle and label must be different (for example "show password" and "show re-entered password").
- [recommendation] Avoid adding a "confirm password" field; it's not necessary, particularly with show/hide.
- [standard] When the form is submitted, the input should change its `type` to `password` if not already, so browsers don't remember and autofill it on non-password inputs.
- [standard] Use `autocomplete`: `new-password` when creating, `current-password` otherwise; browsers may autofill anyway when it's missing or `off`.
- [standard] Always allow copy and paste in password fields (for example password-manager users).
- [standard] Support all characters users may need, including numbers and symbols; restrictions must be clear, consistent, identical everywhere, and existing passwords must keep working if restrictions change.
- [standard] Do not use `maxlength` to restrict password length; users get no feedback when text is truncated. If you must restrict length, show an error message instead.
- [standard] Set `spellcheck="false"` so browsers do not change what users type (also avoids spell-jacking), and `autocapitalize="off"` to stop autocapitalisation.
- [recommendation] Known issue: browsers, password managers and screen readers add their own show/hide functionality, which can cause a mismatch with the button label (for example after keyboard shortcuts or suggested passwords).

## Textarea
https://design-system.service.gov.uk/components/textarea/
- [recommendation] Use when users need to enter text longer than a single line.
- [recommendation] Open-ended questions can be hard to answer; consider breaking a complex question into simpler ones (for example radios).
- [standard] Do not use it for answers no longer than a single line (such as a phone number or name); use text input.
- [standard] You must label textareas; placeholder text is not a substitute for a label because it disappears on click.
- [standard] Labels must be above the textarea, short, direct, sentence case, with no trailing colon.
- [recommendation] Size the textarea height (`rows`) proportional to the expected amount of text.
- [standard] Do not disable copy and paste; users often need to paste information in.
- [recommendation] With more than one question on a page, do not set the label as the page heading.
- [recommendation] Use the Character count component if there's a good reason to limit characters.
- [standard] Give specific error messages per error state: "Enter [whatever it is]" when empty; "[whatever it is] must be [number] characters or less" when too long; "... or more" when too short; "between [number] and [number] characters" when both apply; "must not include [characters]" or "must only include [list]" for disallowed characters.

## Bank details
https://design-system.service.gov.uk/patterns/bank-details/
- [recommendation] Follow this pattern if you need users to provide bank details so you can pay them.
- [standard] Only ask for bank details securely within your service; for example, do not ask users to send them by email.
- [recommendation] This pattern does not cover bank details for Direct Debit; check GOV.UK Pay first.
- [recommendation] Include extra fields if your payment service provider needs them.
- [standard] Do not ask users whether they have a bank or building society account, as not all users know; if building society accounts aren't supported, remove that content and the roll number.
- [recommendation] Make the building society roll number optional ("(if you have one)"), since only some building societies use it.
- [standard] Let users enter the sort code in whatever format is familiar, allowing extra spaces, hyphens and dashes; use one input for it.
- [recommendation] Not everyone has a bank account or wants to share details online; use a branching question to offer an alternative payment method.
- [recommendation] For non-UK accounts, use different fields (usually BIC/SWIFT code and IBAN), research which fields each supported country needs, and only show fields for the selected country.
- [standard] Give specific error messages per state, for example "Enter a valid sort code like 309430", "Enter a valid account number like 00733445", "Account number must be between 6 and 8 digits", "Building society roll number must be between 1 and 18 characters", and "Building society roll number must only include letters a to z, numbers, hyphens, spaces, forward slashes and full stops".

## Email addresses
https://design-system.service.gov.uk/patterns/email-addresses/
- [recommendation] Follow this pattern whenever you need to capture an email address.
- [standard] Make it clear why you're asking, make the field work for all users, and help users enter a valid email address.
- [recommendation] If the field is part of a sign-in box, you do not need to say why you need the email.
- [standard] Make sure the field accommodates up to 254 characters, the longest an email address can be.
- [standard] To help valid entry: check the format, allow pasting, set `type="email"`, set `spellcheck="false"`, and confirm the address back to the user so they can check and change it.
- [standard] Set `autocomplete="email"`; in production this is needed to meet WCAG 2.2 1.3.5 Identify input purpose (not normally needed in prototypes).
- [recommendation] The field should be wide enough to show at least 30 characters at once; refine with user data.
- [recommendation] You can check for common misspellings of popular providers, warn the user, but allow them to proceed.
- [recommendation] Only ask users to repeat their email address if user research shows it's effective.
- [recommendation] Use an email confirmation loop only if email is essential (such as password reset), as they are disruptive.
- [standard] Error messages: "Enter an email address in the correct format, like name@example.com" when no example is on the page, or "Enter an email address in the correct format" when there is one.

## Equality information
https://design-system.service.gov.uk/patterns/equality-information/
- [recommendation] Collect equality information consistently across the public sector, based on Government Statistical Service harmonised standards, so data can be compared and services adjusted.
- [standard] Do not use this pattern to collect information for operational reasons, especially if you're legally required to ask in a particular way.
- [standard] Make it clear the questions differ from the rest of the service, why you're asking and what you'll do with the information, and that the questions are optional.
- [recommendation] One-off services: place equality questions between the Check your answers page and the Confirmation page, with an explainer screen explaining why you're asking.
- [recommendation] Longer-term services: decide where to place them (for example as an optional task) and let users update their information.
- [standard] Some equality information changes over time (marriage or partnership status, disability, religion, sexual orientation, gender identity); when possible, offer users a way to update it (online account, change request form or other contact).
- [standard] Much of this is 'special category personal data' with special legal protections: get advice and approval from your organisation's privacy or data protection expert before collecting it, and update the service's privacy notice.
- [recommendation] Work with whoever is responsible for the public sector equality duty to decide what to collect.
- [recommendation] The pattern covers age, disability, ethnic group, marital or partnership status, religion, sex and gender identity, sexual orientation.
- [recommendation] Start with the harmonised standards, keep response categories in the same order, and map any subcategories back to a 'parent' category.
- [standard] Ask date of birth with `autocomplete="bday-day|bday-month|bday-year"` and allow users to continue without entering anything if they prefer not to say.
- [recommendation] For disability, ask whether they have a condition or illness lasting 12 months or more, then if 'yes' ask about the impact on day-to-day activities; include "Prefer not to say".
- [recommendation] Ethnic group: ask the broad group first, then a detailed category, always offering a free-text "Any other..." option. The England categories are used here; Wales, Scotland and Northern Ireland use different ones, so accommodate where your service covers them.
- [recommendation] For each detail question, include a "Prefer not to say" option (marriage/civil partnership status has a full list of legal statuses).
- [recommendation] Religion: the categories are for England; Wales, Scotland and Northern Ireland use different harmonised categories, so accommodate differences where your service covers several nations, or use the English ones if not possible.
- [recommendation] Sex and gender identity and sexual orientation each have their own question examples to follow.
- [standard] If information is valid but incomplete, accept it (for example, just a year of birth without day or month).
- [recommendation] Error messages should follow the Error message component, for example "Select an ethnic group or 'Prefer not to say'".
- [recommendation] The two-step ethnicity approach is based on Race Disparity Unit research and examples from various government services; the ideal placement of the questions is still being researched.

## National Insurance numbers
https://design-system.service.gov.uk/patterns/national-insurance-numbers/
- [recommendation] Follow this pattern whenever you need to ask for a National Insurance number.
- [standard] Never use National Insurance numbers to verify a user's identity; if you do, find out how to protect your service against fraud.
- [standard] Use a single text input labelled "National Insurance number" - write it out in full, never abbreviate as "NINO" or "NI Number".
- [recommendation] Show the format as "QQ 12 34 56 C" - spaces break it up for readability, particularly for screen reader users.
- [standard] When asking: allow 13 characters (spaced in pairs plus a final letter), accept upper and lower case, extra spaces and punctuation, ignore unwanted characters before validating, avoid "AB 12 34 56 C" as an example (it belongs to a real person), and set `spellcheck="false"`.
- [standard] Error messages: "Enter a National Insurance number that is 2 letters, 6 numbers, then A, B, C or D, like QQ 12 34 56 C" when no example is shown; "Enter a National Insurance number in the correct format" when an example is shown.

## Payment card details
https://design-system.service.gov.uk/patterns/payment-card-details/
- [recommendation] Check if GOV.UK Pay is suitable first; if not and you build your own payment service, follow this pattern to collect card details.
- [standard] Let users enter card numbers in whatever format is familiar, allowing extra spaces, hyphens and dashes.
- [standard] Present all fields on a single page, in the order they appear on a credit or debit card, so users can transcribe easily.
- [recommendation] Show logos of accepted cards so users can see if theirs is supported.
- [recommendation] Use Issuer Identification Number lookups to validate the card number as it's entered; once the card type is identified, highlight only the relevant logo and grey out the rest.
- [standard] Without JavaScript, display all logos anyway, as they still help users understand supported card types.
- [recommendation] When validating the card number, update the card security code hint text and icon to match the card type (for example American Express shows the 4 digits on the front).
- [standard] Do not use "CVV" or other acronyms for the card security code.
- [standard] Do not assume the name on the card matches the user's name if you ask for their name elsewhere.

## Phone numbers
https://design-system.service.gov.uk/patterns/phone-numbers/
- [standard] Only collect phone numbers if you genuinely need them; not everyone has or can use a phone, so give users a choice about how they can be contacted.
- [standard] Let users enter numbers in whatever format is familiar, allowing extra spaces, hyphens, dashes and brackets, and accommodate country and area codes.
- [recommendation] Validate phone numbers so you can tell users if they entered one incorrectly; Google's libphonenumber validates most countries.
- [standard] Set `autocomplete="tel"`; in production this is needed to meet WCAG 2.2 1.3.5 Identify input purpose (not normally needed in prototypes).
- [standard] Error messages: "Enter a phone number, like 01632 960 001, 07700 900 982 or +44 808 157 0192" when no example is shown; "Enter a phone number in the correct format" when there is one.
- [recommendation] Use the label or hint to say whether you need a UK, international or mobile number (for example "For international numbers include the country code").
- [recommendation] If showing an example number, use Ofcom's reserved drama numbers (UK non-geographic 01632 960000-960999, London 020 7946 0000-0999, mobile 07700 900000-900999).
- [recommendation] Tell users why you might contact them and when.
- [standard] Do not display phone numbers as links on devices that cannot make calls; if you mark them up as links, make sure they don't display as links where calls aren't supported.
- [recommendation] Write numbers in GOV.UK style.
- [standard] Avoid input masking, which makes it harder to type in a preferred way or transcribe and check a number.
- [standard] Avoid reformatting numbers (for example adding +44), as users can become confused.

## Check a service is suitable
https://design-system.service.gov.uk/patterns/check-a-service-is-suitable/
- [recommendation] Follow this pattern if you have complicated eligibility requirements, so users don't have to read large amounts of documentation to work out if they can use your service.
- [recommendation] Use it to help users work out if they're eligible, how much it will cost, how much money they'll get, or how long it will take.
- [standard] Do not use it if you can reasonably include the information about eligibility requirements on a start page.
- [recommendation] Help people find out if the service is right for them as soon as you can.
- [recommendation] The pattern: ask a series of simple questions, automatically work out what the user needs to know, then present a results page.
- [recommendation] Put general rules (such as an age limit or fixed deadline) on the start page.
- [standard] Avoid asking questions the user will need to provide again when using your service.
- [recommendation] The results page should show eligibility and, where applicable, whether they have to use the service, the cost, the money they'll get, and how long the process takes.
- [standard] If a user is not eligible, explain why and, if possible, tell them what to do instead.

## Complete multiple tasks
https://design-system.service.gov.uk/patterns/complete-multiple-tasks/
- [recommendation] Use a complete multiple tasks page (built from Task list components) for longer transactions with multiple tasks users may complete over several sessions.
- [recommendation] Try to simplify the transaction first; fewer tasks or steps may remove the need for it.
- [recommendation] Show the page at the start of the transaction and at the start of each returning session.
- [recommendation] Group related actions into tasks, show task statuses, and group tasks further into steps if there are lots.
- [recommendation] Task names should describe what the task involves and start with verbs ("check", "declare", "report").
- [recommendation] Start with the fewest statuses you think might work ("Completed", "Incomplete") and add more only if research shows a need; more statuses are harder to remember.
- [recommendation] Completed status is black text with no background, drawing attention to tasks that need action.
- [recommendation] If research shows users need to distinguish not-started from started tasks, use "Not yet started" and "In progress" instead of "Incomplete"; different tag colours can help.
- [recommendation] If a task cannot be started yet (another must be done first), use the grey "Cannot start yet" status with no background, and do not link the task row.
- [standard] Avoid error statuses by showing error summary and error messages where the error is made; if an error can be saved with the task, use "There is a problem" with a red background, and never use red for other statuses.
- [recommendation] For your own statuses, use adjectives not verbs, sentence case, and keep them short.
- [recommendation] Use additional tag colours only if research shows a need to distinguish statuses.
- [recommendation] Allow users to complete tasks in any order where possible, so they can plan their time.
- [recommendation] When it's better to let users decide a task is done (optional questions, long answers, looking up information, answers to check with someone else), ask a radio question at the end of the task or on the check answers page: "Have you completed this section?" with "Yes, I've completed this section" / "No, I'll come back to it later".
- [standard] Always allow users to go back into a task and change their answer.
- [standard] If no option is selected, show "Select whether you've completed this section".

## Confirm a phone number
https://design-system.service.gov.uk/patterns/confirm-a-phone-number/
- [recommendation] Ask for a security code sent by text when the user signs in or completes a higher-risk task (such as changing a password); it adds a second layer over a password alone.
- [recommendation] You can ask every time they sign in or once per device, depending on the risk level.
- [recommendation] When creating an account, ask for password and mobile number together and say what the number will be used for; then send a 5-digit code formatted "12345 is your [service name] security code".
- [standard] Let users enter the code in any familiar format, allowing extra spaces, hyphens and dashes.
- [standard] Give the code a 15-minute time limit; it should expire afterwards.
- [standard] If an expired code was sent more than 15 minutes ago, show "code has expired" and send a new code; if more than 2 hours ago, show "incorrect security code" even if it was correct.
- [recommendation] On the "Not received a text message?" path, let users check and change the number they entered when creating an account, but do not let them change the number when signing in.
- [standard] A new code gets its own 15-minute limit and the previous code remains valid within its original limit.
- [standard] On sign in, verify the password first, then send the code; do not reveal the mobile number on the resend page.
- [recommendation] Tell users what to do if they no longer have access to the phone, for example contact an address.
- [recommendation] Optionally use domain-bound codes: the service domain on a new line, prefixed with `@`, followed by `#` and the code (`@www.example.service.gov.uk #12345`).
- [standard] Error messages: "Enter a correct security code"; "You've not entered enough numbers, the code must be 5 numbers"; "You've entered too many numbers, the code must be 5 numbers"; "The code must be 5 numbers" for non-numeric characters; "The security code has expired. New code sent."
- [standard] Use technical measures against automated attacks, such as a time delay after 10 incorrect entries, and monitor for malicious behaviour like unexpected geographical activity.

## Contact a department or service team
https://design-system.service.gov.uk/patterns/contact-a-department-or-service-team/
- [recommendation] Use whenever you need to help users contact your team or department; do contextual research to decide where in a page or service.
- [recommendation] Order contact channels by what research shows users need and what your service can support, and keep the same order throughout the service.
- [recommendation] List social media channels last, and tell users not to share personal information where others can see it.
- [recommendation] Write phone numbers in GOV.UK style.
- [standard] Tell users if they might have to pay to use any contact channel; for call charges, link to the GOV.UK call charges page after the contact list and opening hours.
- [recommendation] Give opening hours in GOV.UK style and explain exceptions, like bank holidays or different weekend hours.
- [recommendation] Tell users how long they'll wait for a response, so they can choose a channel.
- [recommendation] Use inset text to differentiate contact information from surrounding content.
- [recommendation] Enclose contact information in a Details component only when it's less important and there's a lot of it; with 1 or 2 lines, put it in the page body.

## Create a username
https://design-system.service.gov.uk/patterns/create-a-username/
- [recommendation] Before using this pattern, consider whether users really need to create an account in your service.
- [recommendation] Where possible, use email addresses for usernames: they're memorable, unique and often required anyway.
- [standard] Not everyone has or wants an email address, so research that group and plan how to help them use the service.
- [recommendation] Only ask users to create custom usernames if your service has user-generated content that needs attributing (such as a blog with comments), which lets users hide their identity.
- [standard] For custom usernames: tell the user if their proposed username is unique, suggest one where needed, make sure users can retrieve or reset it, and ignore letter case when accepting them.
- [standard] Whatever your approach, let people change their email address or username.

## Create accounts
https://design-system.service.gov.uk/patterns/create-accounts/
- [recommendation] Provide user accounts if users will need to regularly access or update their data.
- [standard] Do not create user accounts if you can provide a usable service without them: accounts are a barrier that makes drop-out more likely, and they're difficult to build and maintain.
- [recommendation] If users only need to check a one-off transaction, give them a unique reference number to use with their name or email, and send it by email or text (references are hard to remember).
- [recommendation] Let users use as much of the service as possible before creating an account; use clear consistent language, a simple journey, and a clear sign-up process.
- [standard] Use "Create an account" rather than "Register" or "Sign up", and labels like "Create a username" and "Create a password" rather than "Username" and "Password".
- [standard] Make a clear difference between creating an account and signing in; side-by-side options are not enough because users might miss or misunderstand one.
- [standard] Make the account creation screen solely about that task, with no distracting content or links, and do not make users enter the same information more than once.
- [recommendation] Avoid CAPTCHAs and similar tests: they test cognitive function and can be difficult, especially across cultures and locales; see the Service Manual and WCAG for alternative security measures.
- [standard] Never use National Insurance numbers to verify a user's identity.

## Navigate a service
https://design-system.service.gov.uk/patterns/navigate-a-service/
- [recommendation] Use this pattern to plan and design your navigation header with the GOV.UK header and Service navigation components, checking their "when to use" sections.
- [recommendation] Navigation links usually suit services used repeatedly, involving multiple tasks, without a clear order or end-to-end journey.
- [recommendation] Simplify the user journey first; it may remove the need for navigation.
- [standard] If your service has a clear end-to-end journey, avoid navigation links and use a Task list component instead, which better shows tasks, their order and completion (see the complete multiple tasks pattern).
- [recommendation] The GOV.UK header (blue) shows the GOV.UK logo linking to the homepage and GOV.UK-wide tools such as One Login; the Service navigation (light blue) shows the service name linking to the service homepage, a navigation menu and service-level tools.
- [standard] Do not show GOV.UK topic links in your service's header; users should get everything they need from your start page and in-page links.
- [recommendation] Make the service name a link to the service homepage; if none, link to the GOV.UK start page or the first question.
- [recommendation] Navigation links must point to the most important top-level sections, not every part of the service (it is not a site map).
- [recommendation] External links should usually be grouped after internal links, open in a new window, and warn the user; consider putting them in the page body instead.
- [recommendation] Order header elements from the most general (GOV.UK-wide) at the top to the most specific (service-level) below.
- [recommendation] Only GOV.UK-wide elements go in the GOV.UK header; important service-wide elements (such as organisation switchers) can go between the header and Service navigation.
- [recommendation] Put other service-level elements in the Service navigation after the service name (for example language navigation, search inputs via slots with "Search [your service]" placeholder).
- [recommendation] Phase banner directly under the Service navigation (or the GOV.UK header if no Service navigation).
- [recommendation] Page-specific elements go after the service navigation; breadcrumbs go just before `<main>` so the skip link can skip them.

## Start using a service
https://design-system.service.gov.uk/patterns/start-using-a-service/
- [standard] GOV.UK services must start on a GOV.UK content page, which links your service to the rest of GOV.UK and lets users find it via search or navigation.
- [recommendation] Use this pattern to prototype a start point so you can test as much of the journey as possible.
- [recommendation] Agree the content of the GOV.UK content page with the GDS content team, who create these start points using GOV.UK publishing apps, separate from GOV.UK Frontend.
- [standard] The start point should: give just enough information to understand what the service does and whether it meets their need; include a button whose text matches the action ("Start now", "Sign in", "Register or update your details"); let users sign in, resume an application or update details if relevant; include other information most users need (cost, roughly how long); and include details of other ways to access the service (phone, paper form).
- [standard] List any documents or information the user will need, excluding things they know from memory (such as their date of birth), either on the start point or on a separate "What you'll need" page on the service subdomain.
- [recommendation] Avoid complex eligibility information on the start point; ask questions inside the service instead.
- [recommendation] For mainstream content (created by the GDS content team), choose a simple start page if users need little context, or an "Apply" section within a multipart guide if the start point needs the surrounding explanation (for example proving right to work).
- [recommendation] For non-mainstream services, publishers with access to Whitehall can create a simple start page using the "detailed guide" format and this Markdown: `{button start}[Button text](https://servicename.service.gov.uk/first-page-within-service){/button}`.

## Confirmation pages
https://design-system.service.gov.uk/patterns/confirmation-pages/
- [recommendation] Use at the end of a transaction to let users know they've completed it.
- [recommendation] Include a link to the GOV.UK feedback page so users can say what they think.
- [standard] The confirmation page must include: a reference number if there is one; details of what happens next and when; contact details for the service; links to information or services users are likely to need next; a link to your feedback page; and a way to save a record of the transaction (for example as a PDF).
- [standard] Links, buttons or other interactive elements inside the green confirmation panel will not be accessible; if you add them you must change the panel or focus state style to make them accessible with at least 3:1 contrast.
- [recommendation] Some users bookmark the confirmation page as a receipt: allow them to return whenever possible.
- [recommendation] If you cannot, respond helpfully to bookmarked returns, for example with links on tracking the application, starting a new one, or what to do if there's a problem.

## Cookies page
https://design-system.service.gov.uk/patterns/cookies-page/
- [recommendation] Use a cookies page to tell users about any cookies or similar technologies (such as HTML5 local storage or service workers) that store information on their device.
- [standard] You must publish a cookies page by the time your service goes into public beta.
- [standard] The cookies page must be unique to your service; do not link to the main GOV.UK cookie policy.
- [recommendation] Create it by auditing cookies, categorising them, then writing the page.
- [standard] Audit: list all cookies, dividing them into essential, functional, analytics and any other types, and identify whether each is set on the server or client.
- [recommendation] Work with your organisation's privacy expert to write the page, in clear language.
- [standard] List cookies individually under their category, giving for each: name, brief description, for third-party cookies who sets it, and when it expires.
- [standard] Do not bury your cookie policy in a terms and conditions page.
- [standard] Have an agreed process for updating the policy when cookies are added or removed, and make sure the team knows it.
- [standard] No consent needed for essential or "strictly necessary" cookies (the ICO has guidance on what counts, for example load balancing is likely necessary, analytics is not); you must get consent for all others.
- [standard] Get consent via the cookie banner or by letting users change and save settings on the cookies page.
- [standard] Link to the cookies page from the Footer and from the Cookie banner.
- [recommendation] Let users accept or reject non-essential cookies on the page with Radios and a Button; on a first visit load the radios set to "no", otherwise load their saved preferences.
- [recommendation] After preferences are set, show a green notification banner confirming it, with a link back to the page they were viewing.
- [standard] If you depend on JavaScript for preferences and it isn't running, show a different version of the page: replace the radios with text explaining how to change settings.
- [standard] Update the page when cookies change, and check with your privacy expert how to classify new cookies and whether you need fresh consent from all users - likely if you use a new type of non-essential cookie, an intrusive one, or use data significantly differently from what was consented to.
- [standard] Do not set any new non-essential cookies until the user has consented again.

## Interruption pages
https://design-system.service.gov.uk/patterns/interruption-pages/
- [recommendation] Use them to pause the journey and give important information: to warn before something unusual that's probably a mistake, something that cannot be undone ("Are you sure?"), or an answer that conflicts with existing information.
- [recommendation] You can also use them instead of confirmation pages to show more varied journey outcomes, or to show important information ahead of a task.
- [standard] Do not use them unless you're confident there's evidence of a clear need to pause the journey, and it's the only way to give information users would otherwise miss.
- [recommendation] Use them sparingly; they get less effective the more often users see them.
- [recommendation] Show all important information inside an interruption panel so it's not missed; the panel includes a button the user must interact with to continue.
- [recommendation] Keep panel information short (usually a heading, description, possibly bullets or numbered steps); do not put other components or form elements inside the panel.
- [recommendation] Include a back link at the top to return to the previous page.
- [recommendation] To jump to another point in the journey (for example the start of a section), add a link grouped with the continue button, with text describing the action or destination.

## Page not found pages
https://design-system.service.gov.uk/patterns/page-not-found-pages/
- [recommendation] Use when someone tries to view a page that does not exist, whether linked, typed or copied incorrectly.
- [standard] Test all links and buttons, and make sure web addresses in your service, letters, forms and on GOV.UK exist or redirect to pages that exist.
- [standard] The page should have: page title "Page not found – service name – GOV.UK", H1 "Page not found", and contact information if it exists and meets a user need.
- [standard] Contact information should either link to a specific page with numbers and opening times, or include all numbers and opening times.
- [recommendation] Content should be clear and concise, and not blame the user.
- [standard] Do not use: breadcrumbs, technical jargon like 404 or bad request, informal or humorous words like "oops", or red text to warn people.

## Service unavailable pages
https://design-system.service.gov.uk/patterns/service-unavailable-pages/
- [recommendation] Use when a service has been closed on purpose, for a specific period or permanently (also called 503 or shutter pages).
- [standard] If there is a problem with the service, use the There is a problem with the service page instead.
- [recommendation] Have a general page ready in case you need to close a service before you can update it; update it as soon as you know when the service will be available.
- [standard] The page should have: title "Sorry, the service is unavailable – service name – GOV.UK"; H1 "Sorry, the service is unavailable"; the day, date and time it will be available or what to do if permanently closed; what happened to their answers if mid-transaction; contact information if it exists and meets a user need; and a link to another service if it can do what they came to do.
- [standard] Contact information should either be a link to a specific page with numbers and opening times, or include all numbers and opening times.
- [standard] Content should be clear and concise; do not use breadcrumbs, vague words like maintenance or improvements, or red text to warn people.
- [recommendation] The pattern was tested with 5 users; the needs were to say when the service will be available and how they can do what they came to do. Where you don't know what happened, give clear availability information, say what replaced a permanently closed service, say who to speak to, and link to another service or offline support.

## Step by step navigation
https://design-system.service.gov.uk/patterns/step-by-step-navigation/
- [recommendation] Presents an end-to-end journey in logical steps with links to content that helps users complete each step.
- [standard] You cannot publish your own step by step navigation on the live GOV.UK site; GDS builds them with departments, and this pattern is for prototypes only.
- [recommendation] Use it for end-to-end journeys with a specific start and end point, requiring interaction with several pieces of GOV.UK guidance or transactions, where a specific order helps users.
- [standard] Do not use it when most guidance or services are not on GOV.UK, when users only need to read guidance without acting, when there's no logical order (mostly a series of options), or inside a transactional service (use complete multiple tasks instead).
- [recommendation] A journey can span departments, be done in one go or return visits, link outside government, and include online and offline actions.
- [standard] Do not customise the design when prototyping, as it would not represent the live GOV.UK pattern.
- [recommendation] It appears as a right-hand sidebar on content pages that are part of it, or as a standalone page; content pages always link at the top to the standalone page.
- [recommendation] Elements: an introduction (a short statement; not shown in the sidebar, so don't put anything vital there), numbered steps that expand, and tasks (a link or list of links) that may be bullets for alternative ways or conditions.
- [standard] Order steps and tasks in the order users need them; if there's no set order, choose an order that helps.
- [standard] Make sure the step number is read out to screen reader users when they reach a step's main button.
- [recommendation] Use "and" when steps can or must be done at the same time, and "or" for a choice between 2 steps or circumstances-based alternatives; nest non-sequential and/or step names as sub-headings (usually `<h3>`) so screen reader users can tell them apart.
- [recommendation] Show a cost after the link text if there is one.
- [standard] Only include text in a step if it gives essential context before clicking, or the conditions a user must meet to complete the task.
- [recommendation] Known gaps: users rarely use the header, they get frustrated looping between step by steps (link forward, not back), and it can't currently be included on confirmation pages.

## There is a problem with the service pages
https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/
- [recommendation] Use when there is an unexpected problem with the service (also called 500 or internal server error pages), and use the same page for all unexpected problems.
- [standard] Log all errors and fix them as quickly as possible.
- [standard] Only display the page for a short time; if the problem cannot be fixed quickly, close the service and use a Service unavailable page.
- [standard] The page should have: title "Sorry, there is a problem with the service – service name – GOV.UK"; H1 "Sorry, there is a problem with the service"; "Try again later." as a normal paragraph; what happened to their answers if mid-transaction; contact information if it exists and meets a user need; and a link to another service if it can do what they came to do.
- [standard] Contact information should either link to a specific page with numbers and opening times, or include all numbers and opening times.
- [standard] Content should be clear and concise; do not use breadcrumbs, jargon like 500 or bad request, "We are experiencing technical difficulties", or red text to warn people.
- [standard] Store previously entered information for a reasonable time so users can resume with re-populated information when the service is available again.

## Accessibility strategy
https://design-system.service.gov.uk/accessibility/accessibility-strategy/
- [recommendation] Using the Design System does not make a service accessible; additional research, design, development and testing are needed.
- [recommendation] At least 1 in 5 people in the UK report having a disability, so accessibility is essential for all UK government services and websites.
- [standard] Follow the 4 WCAG principles: Perceivable, Operable, Understandable, Robust.
- [recommendation] Design to the 7 principles of universal design (equitable use, flexibility in use, simple and intuitive use, perceptible information, tolerance for error, low physical and cognitive effort, size and space for approach and use).
- [standard] Use progressive enhancement: start with semantic HTML, make the main content available without CSS, and build an experience that works without JavaScript, with accessible JS enhancements and fallbacks.
- [standard] Aim to meet WCAG level AA for styles, components and patterns, the Design System website, the Frontend docs site and other team content.
- [standard] Maintain AA against the latest published WCAG version that has been published for at least a year (with a one-year gap to update); regulatory requirements take precedence if they demand a newer version or earlier date.
- [recommendation] Where feasible, exceed AA: release at baseline AA first, then prioritise further improvements; AAA is not a requirement or guarantee.
- [standard] Pursue AAA only when: team capacity exists; it won't harm higher-priority accessibility work; it doesn't break previously met AAA criteria; all A and AA criteria still pass; it's easy or practical for service teams; it can be implemented consistently without significant risk; and it works across supported browsers and assistive technologies.
- [recommendation] Accessibility concerns are prioritised by user impact: evidenced concerns (new research, data, audits, AT behaviour) usually outrank theoretical ones. High severity requires all 3: reasonable evidence it makes tasks difficult or impossible, it affects essential services or critical infrastructure, and individual service teams cannot efficiently resolve it on their own.
- [recommendation] Disagreement escalation: internal confirmation first; if unresolved and not high-severity, keep discussing in the team and frontend/accessibility communities; if high severity, get a second opinion from the GDS accessibility monitoring team, whose decision ranks above the Design System team, then external auditors.
- [recommendation] Testing mixes tools (WAVE, Axe, browser accessibility reports), automated testing (jest-axe, @axe-core/puppeteer, html-validate) and manual testing with assistive technologies; automated tools find only about 30% of issues (2017 GDS study), so don't rely on them alone.
- [recommendation] User research must include disabled people and people with a variety of access needs and impairment types; the team doesn't do additional research for every contribution.
- [recommendation] Record accessibility concerns as GitHub issues (unless a quick question), and if a bug cannot be quickly fixed, decide whether it belongs in the accessibility statement; record relevant concerns in the component or pattern guidance.
- [standard] If the Design System does not meet level AA, update the accessibility statement and keep records of required changes until compliance is met.
- [recommendation] Proposed activities are prioritised in this order: legal must-dos; what only the team is positioned to do; what reduces risk of inaccessible implementations; what improves accessibility for many services; what makes service teams' jobs easier; what is good to do without adding risk.
- [recommendation] Measure performance with community engagement, use of the strategy in decisions, progress of activities, number of accessibility concerns as GitHub issues and in the accessibility statement; record results every 6 months, review the accessibility statement every 6 months, and feed into quarterly planning.

## Community
https://design-system.service.gov.uk/community/
- [recommendation] Everyone can help improve the Design System through community discussions, events and co-design collaborations.
- [recommendation] Join the #govuk-design-system Slack channel (government staff), GitHub Discussions, share your examples and research using the research template, and propose changes to pages via the "Help improve this page" section.
- [recommendation] Take part in ongoing "always on" continuous research interviews, the monthly Design systems catchup on Google Meet, and workshops.
- [recommendation] To propose or develop a component or pattern, start with the upcoming components and patterns, then follow the propose and develop guides against the contribution criteria.
- [recommendation] Read the community principles, contribution criteria, blog posts, and component lifecycle statuses under "How we work".

## Community principles
https://design-system.service.gov.uk/community/community-principles/
- [recommendation] 1. Start with what exists: reuse as much as possible and iterate based on user needs.
- [recommendation] Check what exists in the Design System first; if not there, check GitHub discussions and community resources and tools for what other departments have done.
- [recommendation] Reach out to the community for questions, examples and lessons from others' mistakes.
- [recommendation] 2. Contribute back and help others: anyone can contribute evidence-based changes.
- [recommendation] Think beyond your service: design components and patterns that are scalable, reusable and can evolve.
- [recommendation] Share research findings and examples, and be open to feedback or changes.
- [recommendation] Be kind and respectful when asking questions or giving feedback, to encourage others to contribute.
- [recommendation] The team publicly thanks contributors, asking permission first.
- [recommendation] 3. Prioritise openness and honesty: share components and patterns in the Design System and GitHub discussions so they're findable and effort isn't duplicated.
- [recommendation] Share work in progress as early as possible, be honest about the amount and nature of research and findings, and share what works and what doesn't.
- [recommendation] Promote awareness of existing work whenever possible.
