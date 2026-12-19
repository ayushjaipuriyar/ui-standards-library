---
title: "Part 12 — UX Writing and Content Design"
description: "Interface text is not decoration on top of the design: it is the design for most screens."
sidebar:
  order: 12
---

## Preamble

Interface text is not decoration on top of the design: it *is* the design for most screens. Content design decides what to say, when, and in what structure; UX writing crafts the exact words. The surveyed sources differ in emphasis: Mailchimp and GOV.UK are content-first; Apple, Microsoft and Atlassian integrate content into design systems; Material and Carbon treat content as a foundation.

---

## 12.1 Voice and tone

**Voice** is the constant personality of the product. **Tone** adjusts to context (success, error, stress, celebration).

**Rules.**
- Define voice in a few adjectives with examples and counter-examples (Mailchimp: subtle over noisy, wry over farcical, never condescending).
- Adjust tone to stakes: calm and direct in errors, warm in success, neutral in legal contexts.
- Be funny only when appropriate and natural; forced humour is worse than none (Mailchimp).
- Don't anthropomorphise in ways that confuse trust (Mailchimp: Freddie doesn't talk).
- AI products need an explicit voice: honest about limits, no filler disclaimers, lead with the answer (Atlassian Rovo).

## 12.2 Terminology

- One concept, one term, everywhere: UI, docs, marketing, support.
- Use the user's vocabulary, not internal jargon or codenames.
- Keep a glossary and a word list; review it as the product evolves.
- Avoid synonyms that imply distinctions that don't exist.
- Define abbreviations on first use; avoid them when localising (Fluent/Windows).
- Be careful with "AI" claims: say what the feature does, not what it is.

## 12.3 Labels

**Field labels.**
- Short, sentence case, no colon, above the field (Carbon, GOV.UK).
- Describe what to enter, not the format ("Date of birth", not "DOB (DD/MM/YYYY)").
- Mark optional fields, not required ones, when most are required (GOV.UK) — and be consistent across the product.
- Never use placeholder text as a label (GOV.UK, Carbon, NN/g).

**Button labels.**
- Verb + object: "Save changes", "Send invoice", "Delete 3 items".
- Never "OK"/"Submit" when a specific verb fits.
- Destructive labels name the destruction ("Delete invoice"), not "Yes".
- Match the result of the action.

**Link text.**
- Descriptive and front-loaded, no "click here"/"learn more" (Mailchimp, GOV.UK, Fluent).
- Never link punctuation; don't include preceding articles.
- Links must look like links and differ from other text styles.

## 12.4 Instructions and helper text

- Put help next to the thing it explains; don't make users hold it in memory.
- One short sentence where possible; hint text without full stops (GOV.UK convention).
- Explain *why* when asking for unexpected or sensitive data.
- Examples are more useful than format rules ("e.g. AB12 3CD").
- Don't repeat the label in the hint.

## 12.5 Errors

**The formula:** what happened + why (if known) + what to do now. In plain language, without blame.

**Rules.**
- Place the message next to the field; also provide a summary on submit for long forms (GOV.UK error summary pattern) [Recommendation].
- Say what the user can do: "Choose a password with at least 8 characters" (Apple).
- No error codes, jargon, "please", "sorry", "invalid", humour, or exclamation marks (GOV.UK).
- Don't blame the user ("You entered…" → "Enter a date in the format…").
- Keep entered values; never clear the form on error.
- Pair with colour and icon, never colour alone (NN/g).
- Validate on submit or after leaving a field, not while typing (GOV.UK; NN/g).
- After repeated errors, offer help: the design may be the problem (NN/g).
- Server errors: say whether it's temporary, what was saved, and what to do.

## 12.6 Success messages

- Confirm only significant actions; users assume small actions succeeded (Apple).
- Say what happened and what's next ("Invoice sent to 3 recipients. View invoice").
- Use toasts for transient confirmation, inline text for persistent state.
- Don't celebrate routine actions; save delight for meaningful moments.

## 12.7 Notifications

- One clear action per notification; the title carries the message, not just the product name.
- Respect urgency: informational, action needed, critical.
- Push notifications: short, specific, timely; never use them for marketing without consent.
- In-app banners: persistent status with a dismiss and a next step.
- Let users control frequency and categories (settings, not just a global off switch).

## 12.8 Empty states

- Explain what this space is, why it's empty, and the one thing to do next.
- Show the primary action inline; don't just say "No data".
- Distinguish first-use empty from "no results" empty and error empty.
- For search/filter empties: show the query, suggest removing filters or alternatives.
- Keep it brief; illustrations optional, action mandatory.

## 12.9 Onboarding copy

- Teach through doing, not a wall of text (Apple).
- Contextual tips beat a single long tour.
- State value in the first screen ("What this does for you"), not feature lists.
- Postpone non-essential setup; provide defaults.
- Keep it skippable and re-findable.

## 12.10 Forms

- Only ask what you need and will use (Mailchimp, Carbon).
- One question per field; group related fields.
- Mark optional/required consistently.
- Use `autocomplete` for known purposes (WCAG 1.3.5).
- Inline examples where format is ambiguous.
- Never block paste (GOV.UK).
- Review step before submission for consequential forms.

## 12.11 Dialogs and bottom sheets

- Title states the question or outcome ("Delete 3 invoices?").
- Body: consequence + irreversibility + what to do instead, if anything.
- Actions: specific verbs ("Delete invoices", "Keep invoices"), destructive not default.
- Keep to one decision; long content belongs on a page.
- For sheets on mobile: title, short body, actions at the bottom.

## 12.12 Accessibility in content

- Alt text: describe purpose, not appearance; empty alt for decorative images; data for charts (Mailchimp, Material).
- Headings: real hierarchical structure, no skipping for styling.
- Links: descriptive out of context.
- Captions/transcripts for media.
- Avoid directional language ("on the right") (Mailchimp).
- Plain language: short sentences, common words, reading level around 12–14 years old (Atlassian).
- Don't use emoji as the only carrier of meaning.
- Expand abbreviations on first use.

## 12.13 Grammar, capitalisation, punctuation and localisation

**Conventions to decide and record.**
- Sentence case vs title case (most systems: sentence case; Apple/Windows differ by platform).
- Oxford/serial comma (pick one, be consistent).
- Contractions (usually yes for conversational tone; no in legal text).
- Numbers, dates, currency, units: use locale-aware formats; never assume.
- Quotes, dashes, ellipses: define.
- "We" vs "the product": Windows says never "I"/"me"; GOV.UK prefers neutral.

**Localisation.**
- Externalise strings, avoid concatenation, allow 30–40% expansion.
- Avoid idioms, puns, culture-specific references.
- Provide context to translators (screenshots, notes).
- Don't embed text in images.
- Test RTL (Arabic/Hebrew) and CJK.

## 12.14 Content hierarchy and scanning

- Front-load the key word in headings, links and list items.
- Inverted pyramid: conclusion first, detail after.
- Short paragraphs, scannable subheads, lists only for genuinely list-like content.
- One idea per sentence; one topic per page.
- Cut ruthlessly: if a word doesn't change meaning, remove it (Apple: "cut every word that doesn't need to be there").

## 12.15 Editorial standards and governance

- Publish a style guide (voice, grammar, word list, web elements), and a changelog.
- Nominate an owner; review contributions.
- Store strings in a single source of truth with context.
- Run content QA as part of design QA: truncation, overflow, tone, accuracy, localisation.

## Common mistakes

- Placeholder used as label.
- Generic "Something went wrong".
- Blaming users in errors.
- Marketing tone in error states.
- Button text that doesn't name the action.
- Inconsistent terminology across screens.
- Long onboarding text instead of contextual tips.
- Empty state with no action.
- Alt text like "image".
- Hard-coded strings, unlocalisable concatenations.
- Humour that punches down or fails in translation.
