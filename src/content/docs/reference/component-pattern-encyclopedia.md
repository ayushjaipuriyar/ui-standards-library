---
title: "Document 4 — Component and Pattern Encyclopedia"
description: "A reference for individual components and patterns: purpose, usage, anatomy, variants, behaviour, states, accessibility, platform differences and common mist…"
sidebar:
  order: 4
---

A reference for individual components and patterns: purpose, usage, anatomy, variants, behaviour, states, accessibility, platform differences and common mistakes.

**Confidence.** General guidance is a synthesis across the surveyed systems [Interpretation]. Where a specific system states a rule, it is named. Platform specifics follow Apple HIG, Material and Fluent as recorded in the organisation docs. First pass: entries are added in batches; the coverage table shows what exists.

---

## How to read an entry

- **Purpose** — the job the component does.
- **Use when / Avoid when** — decision rules.
- **Anatomy** — parts and their rules.
- **Variants** — the semantic axes.
- **Behaviour** — interaction over time.
- **States** — visual states that must exist.
- **Accessibility** — role, name, keyboard, announcements.
- **Platform** — notable iOS/Android/web/desktop differences.
- **Mistakes** — common implementation errors.

---

## Coverage

| Batch | Entries |
|---|---|
| 1 | Button · Icon button · Text field · Select/dropdown · Checkbox · Radio button · Switch · Dialog · Bottom sheet · Snackbar/toast · Tooltip · Table |
| 2 | Link · Search field · Combobox · Slider · Tabs · Navigation bar · Bottom navigation · Rail & drawer · Menu/context menu · Card · Accordion · Chip · Badge · Progress · Skeleton · Empty state · Error summary · Banner · Popover · Date picker · Carousel · Pagination · Avatar · Command palette · Segmented control · File upload · Stepper |

Flow-level patterns (authentication, onboarding, checkout, etc.) are covered in Part 13 of the Master Handbook and in the UX Research Handbook.

---

## Button

**Purpose.** Trigger an action that changes the state of the system or submits input.

**Use when.** The action executes immediately or submits a form. **Avoid when.** The action navigates to another page or URL: that is a link, even if it looks like a button.

**Anatomy.** Container, label (required), optional leading/trailing icon, optional loading indicator.

**Variants.** Emphasis (primary, secondary/outlined, tertiary/text, danger), size (sm, md, lg), tone (default, danger), state.

**Behaviour.** One primary action per view. Click/tap/keyboard activation. Loading blocks repeat submission and keeps the label visible ("Saving…"). Disabled states are explained or avoided in favour of validation.

**States.** Default, hover, focus, pressed, loading, disabled. Focus visible in all themes [Standard].

**Accessibility.** Native `<button>` (or platform button). Accessible name from the visible label; icon-only needs a label. Keyboard: Enter/Space. Disabled buttons are focusable or explained; avoid removing them from the tab order without reason. Contrast ≥ 3:1 for the container and 4.5:1 for the label [Standard].

**Platform.** iOS filled/tinted styles; Material filled, tonal, outlined, text; Fluent primary/secondary/subtle. Placement differs: iOS actions often in nav bar; Android FAB for primary create; GOV.UK left-aligned "Continue".

**Mistakes.** Multiple primaries; vague labels ("Submit", "OK"); colour-only danger; no loading state; link styled as a button.

---

## Icon button

**Purpose.** A compact action represented by an icon.

**Use when.** The icon is universally understood and space is tight, and an accessible name is provided. **Avoid when.** The meaning is ambiguous: use an icon + label, or a labelled button.

**Anatomy.** Container, icon, accessible name (required), optional tooltip.

**Variants.** Size, emphasis, toggle (pressed) state, danger.

**Behaviour.** Same as a button. If it toggles, expose `aria-pressed`/selected state. Tooltips supplement but never replace the accessible name.

**States.** Default, hover, focus, pressed, selected, disabled, loading.

**Accessibility.** `aria-label` or visually hidden text is mandatory. Target ≥ 44×44 pt / 48×48 dp. Contrast 3:1 for the icon against the background [Standard].

**Platform.** iOS bar buttons; Material icon buttons (filled, tonal, outlined, standard); Fluent subtle icons.

**Mistakes.** No name; icon-only destructive actions without confirmation; tiny hit areas; icons whose meaning differs across cultures.

---

## Text field

**Purpose.** Collect a single line of text or a short value.

**Use when.** Free-form input, or when structured input would be slower than typing. **Avoid when.** A constrained set of values exists: use a select, radio group, date picker or combobox.

**Anatomy.** Label (persistent, visible), input, optional helper text, optional prefix/suffix, optional character count, error message.

**Variants.** Sizes, multiline (textarea), with icon, with adornment, password (with reveal), numeric input modes.

**Behaviour.** Label above, never a placeholder as label. Validate on submit or after leaving the field (decide and document). Keep value on error. Autocomplete attributes for known purposes. Never block paste. maxlength avoided or explained.

**States.** Default, hover, focus, filled, read-only, disabled, error, success (sparingly).

**Accessibility.** `<label for>` or equivalent; error text programmatically associated (`aria-describedby`, `aria-invalid`); required state exposed; keyboard operable; target height per platform. Zoom to 200% without clipping [Standard].

**Platform.** iOS text fields with clear button and keyboard types; Android TextInputLayout / OutlinedTextField with supporting text and error; web native input types.

**Mistakes.** Placeholder-as-label; error only via red border; clearing input on error; wrong keyboard type; no autocomplete; disabled instead of read-only.

---

## Select / dropdown

**Purpose.** Choose one (or several) values from a known set.

**Use when.** The list is long enough that radios waste space (> ~7 options), or space is constrained. **Avoid when.** Fewer than ~5 options (radios show all choices and are faster), or when the options are not known in advance (combobox).

**Anatomy.** Label, trigger showing the current value, menu of options, optional group headings.

**Variants.** Single, multi-select (often with checkboxes), native vs custom, size.

**Behaviour.** Opens on click/Enter/Space/Arrow; filter typing moves the highlight (native select) or filters (combobox); Escape closes; selection commits and closes for single-select; menu positions to stay on screen. Multi-select shows selected chips or a count and lets the user remove them.

**States.** Default, open, focus, selected, disabled, error, empty options.

**Accessibility.** Native `<select>` is best where possible. A custom listbox needs `role=listbox`/`option`, `aria-expanded`, `aria-activedescendant` or roving focus, full keyboard support (Up/Down/Home/End/Enter/Escape), and type-ahead. Label always associated.

**Platform.** iOS uses menus or wheel pickers; Android uses dropdown menus or dialogs; desktop web often native selects. Long lists on mobile favour full-screen pickers or dialogs.

**Mistakes.** Custom select that breaks keyboard/screen reader; placeholder option used as label; truncating the selected value with no way to see it; menu clipped by an overflow container.

---

## Checkbox

**Purpose.** Toggle one or more independent options, or acknowledge something.

**Use when.** Multiple selections are possible, or a single binary acknowledgement is needed (terms, remember me). **Avoid when.** The choice is mutually exclusive (radio), or the effect is immediate on/off (switch).

**Anatomy.** Input, label, optional description.

**Variants.** With/without label, indeterminate (parent of a partially selected group), size.

**Behaviour.** Clicking the label toggles. Indeterminate is a visual state only, not a value. In groups, "select all" reflects all/some/none.

**States.** Unchecked, checked, indeterminate, hover, focus, disabled, error.

**Accessibility.** Native `<input type=checkbox>` with `<label>`; keyboard Space toggles; grouped with fieldset/legend when the question has a heading. Target ≥ 44/48.

**Platform.** iOS checkmarks in lists or custom; Material checkboxes with 48 dp touch area; desktop web native.

**Mistakes.** Using a checkbox for an immediate setting (use switch); tiny target; label not clickable; missing group label; "select all" that does not reflect children.

---

## Radio button

**Purpose.** Choose exactly one option from a small set.

**Use when.** 2–7 mutually exclusive options visible at once. **Avoid when.** More options: use a select; long labels: use select or cards.

**Anatomy.** Group with legend (the question), inputs, labels.

**Behaviour.** Selecting one deselects others. No default unless there's a genuinely safe default; if one option is preselected, explain why. Arrow keys move within the group.

**States.** Unselected, selected, hover, focus, disabled, error.

**Accessibility.** `fieldset` + `legend`; native radios; arrow-key navigation per group; Space selects; error text associated.

**Platform.** iOS uses sections or list selection instead of radios in many cases; Android and web use radios.

**Mistakes.** One radio alone (use checkbox/switch); no legend; preselected option that causes accidental submissions; horizontal radios with long labels.

---

## Switch

**Purpose.** Toggle a setting on or off with immediate effect.

**Use when.** The change applies instantly (setting turned on). **Avoid when.** The value is only saved on submit (checkbox), or the options are not binary.

**Anatomy.** Track, thumb, label, optional description.

**Behaviour.** Toggles on tap with immediate visual feedback; if the operation is slow or fallible, show loading and a failure state that reverts. Label states what the setting is, not "On/Off".

**States.** Off, on, hover, focus, pressed, disabled, loading.

**Accessibility.** `role=switch` with `aria-checked`, or native platform switch; keyboard Space/Enter; label associated.

**Platform.** UISwitch on iOS (with tint semantics); Material switch; web checkbox with role or custom.

**Mistakes.** Switch that needs a Save button; switch for destructive/enabling-something-dangerous without confirmation; ambiguous label.

---

## Dialog

**Purpose.** Interrupt the user with a decision, short task or critical information.

**Use when.** The user must decide before continuing (confirmation, destructive action), or a short focused task (rename, invite). **Avoid when.** The content is long, reference-like, or navigational: use a page or sheet.

**Anatomy.** Scrim, container, title, body, actions (primary/secondary), optional close.

**Variants.** Alert (acknowledge/confirm), form, destructive, informational.

**Behaviour.** Opens focused (title or first field); traps focus; Escape closes unless destructive-with-changes; backdrop click behaviour is deliberate (not when data loss); actions are specific verbs; destructive action is not the default. No stacked dialogs.

**States.** Opening, open, submitting, error, closing.

**Accessibility.** `role=dialog`/`alertdialog`, `aria-modal`, labelled by title; focus trap and restore to trigger; keyboard reachable actions; content read before focus moves.

**Platform.** iOS alerts are short and constrained; Android AlertDialog/M3 dialogs; web custom dialogs must replicate the above.

**Mistakes.** Dialog for everything; no title; focus not trapped/restored; destructive default; content cut off at large text; closing loses data silently.

---

## Bottom sheet

**Purpose.** Contextual actions or short content anchored to the bottom of the screen on touch devices.

**Use when.** Actions on a selected object, short supplementary content, or a filter panel on mobile. **Avoid when.** Long forms or content needing deep reading: use a page.

**Anatomy.** Handle, title, content, actions, scrim.

**Variants.** Modal vs non-modal, standard vs expandable/full-height, with header.

**Behaviour.** Swipe down to dismiss (modal), drag handle affordance, detents (peek/half/full), action list closes on selection, scroll within content not conflicting with sheet drag.

**States.** Collapsed, part-expanded, expanded, dragging, dismissed.

**Accessibility.** Focus managed, dismissible, title announced, actions reachable, swipe alternative (close button).

**Platform.** iOS sheets with detents; Material bottom sheets; desktop rarely.

**Mistakes.** A bottom sheet containing a whole app; drag conflicting with scroll; no close button for screen-reader users; stacked sheets.

---

## Snackbar / toast

**Purpose.** Transient, non-blocking feedback, optionally with one action (Undo, Retry).

**Use when.** Confirming a completed action, offering Undo, reporting a brief non-critical error. **Avoid when.** The message is an error the user must fix (inline), a persistent status (banner), or requires a decision (dialog).

**Anatomy.** Message, optional action, optional dismiss.

**Variants.** Neutral, success, warning, error (with care: colour + icon + text), with action.

**Behaviour.** Appears after the action, auto-dismisses after a readable duration (longer with an action), pauses on hover/focus, one at a time or stacked with limits, does not obscure critical controls. Undo window must be long enough to act.

**States.** Entering, visible, exiting, paused.

**Accessibility.** Announced politely (`role=status`/aria-live=polite) unless urgent; focusable action; not the only way to perceive an error; dismissible.

**Platform.** Material snackbar (bottom, one action); iOS has no direct equivalent (use inline or alert); web toasts.

**Mistakes.** Toast for field errors; too fast to read; no action for undoable operations; stacking ten messages; covering the keyboard/nav bar.

---

## Tooltip

**Purpose.** A short, supplementary label for an unfamiliar control or a truncated value.

**Use when.** Extra explanation on hover/focus, or full text of a truncation. **Avoid when.** The content is essential, interactive, long, or the only label. Errors never live in tooltips.

**Anatomy.** Trigger, bubble, text, arrow (optional).

**Variants.** Hover/focus, with rich content (rare), placement.

**Behaviour.** Shows after a short delay, hides on Escape/blur/click, persists while hovered (WCAG 1.4.13: dismissible, hoverable, persistent), never traps focus.

**States.** Hidden, visible.

**Accessibility.** Associated via `aria-describedby`; keyboard-focusable trigger; dismissible with Escape; content not required to understand the page.

**Platform.** Long-press on mobile is a poor tooltip trigger; avoid tooltip-only content on touch.

**Mistakes.** Tooltip as label; tooltip on disabled elements (not focusable); long paragraphs; errors inside tooltips.

---

## Table

**Purpose.** Display structured rows and columns for comparison and scanning.

**Use when.** Data has multiple attributes per item and users compare across rows. **Avoid when.** The dataset is simple lists (use a list), or the layout is visual rather than tabular.

**Anatomy.** Caption/title, header row(s), rows, cells, optional footer, row actions, selection column, pagination/filter controls.

**Variants.** Simple, sortable, selectable, expandable rows, sticky header/columns, responsive (scroll, priority columns, cards on mobile), dense/comfortable.

**Behaviour.** Sortable columns show direction; filters show applied state; row actions consistent; loading skeleton matches rows; empty and error states; pagination or virtualisation; column customisation persists.

**States.** Loading, loaded, empty, filtered-empty, error, sorted, selected, expanded.

**Accessibility.** Native `<table>` with `<th scope>`, `<caption>`; sortable headers as buttons with `aria-sort`; row selection checkboxes labelled; keyboard navigation for interactive cells; responsive views keep headers associated.

**Platform.** On mobile, horizontal scroll with pinned first column, priority columns, or card transformation; desktop tables can be dense.

**Mistakes.** Div-based tables; numbers left-aligned; missing empty state; truncating key columns; sticky header overlapping content; no keyboard access to row actions.

---

## Link

**Purpose.** Navigate to another page, view or external resource.

**Use when.** The destination changes (URL, page, section). **Avoid when.** The action changes state, submits data or runs a command: that is a button.

**Anatomy.** Anchor text, optional icon, visited/active states.

**Variants.** Inline text link, standalone link, link with icon, external link (indicate if it leaves the app), skip link, breadcrumb link.

**Behaviour.** Follows the destination; opens in the same context by default (new tab only when the user expects it or for external documents). Underline or otherwise distinguish from surrounding text without relying on colour alone. Hover, focus, active, visited where appropriate.

**Accessibility.** Native `<a href>`; descriptive text out of context; no "click here"; focus visible; target size at least 24×24 CSS px or spaced (WCAG 2.5.8); external links announce the new context.

**Platform.** On mobile, links inside prose are rare; whole rows or buttons are used. iOS uses `UIButton` for actions and `UILabel` with links for text.

**Mistakes.** Link-styled buttons; button-styled links; "learn more" with no context; opening new windows without warning; colour-only link distinction.

---

## Search field

**Purpose.** Find content within a known scope.

**Use when.** Content volume exceeds what browsing can handle. **Avoid when.** The list is short and well grouped.

**Anatomy.** Search icon, input, placeholder indicating scope, optional clear button, optional filter/sort, suggestions panel, results area.

**Variants.** Inline page search, global search, search in a bar or sheet, search with filters, scoped search.

**Behaviour.** Focus expands suggestions (recent, popular, predicted); typing updates results or previews; Enter commits; Escape clears or closes; clear button empties; search state is deep-linkable; back restores the query and results. Show count and applied filters. Empty query shows recents, not an error. No results state offers alternatives.

**States.** Rest, focus, typing, loading, results, no results, error, disabled.

**Accessibility.** `role=search` landmark, labelled input (`type=search` or role), results announced politely, keyboard navigation through suggestions, `aria-expanded`/`aria-controls` for the panel, escape closes.

**Platform.** iOS search tab or toolbar field; Android search bar / SearchView; web standard input with form.

**Mistakes.** Search icon without label; no no-results handling; losing query on back; autocomplete that fights typed text; search not covering what it claims.

---

## Combobox / autocomplete

**Purpose.** Type to filter and pick from a list.

**Use when.** The option set is long or remote, or you want free text plus suggestions. **Avoid when.** Fewer than ~7 options (a select is simpler).

**Anatomy.** Label, input, listbox popup, options, optional clear, optional loading indicator.

**Variants.** Single/multi-select, editable/non-editable, async suggestions, grouped options.

**Behaviour.** Input filters; Arrow keys move the active option; Enter selects; Escape closes; blur closes; selected option can be removed (multi-select chips); if free text is allowed, make it explicit. Loading and "no matches" states in the listbox.

**Accessibility.** ARIA combobox pattern: `role=combobox`, `aria-expanded`, `aria-controls`, `aria-activedescendant` (or roving focus), listbox/option roles, full keyboard support. Label always visible.

**Platform.** iOS often uses a search field with a results list; Android uses `AutoCompleteTextView`/ExposedDropdownMenu; web sees the most custom implementations.

**Mistakes.** Broken keyboard support; dropdown cut off by overflow; selecting clears the input unexpectedly; no way to clear; required field with no non-JS fallback.

---

## Slider

**Purpose.** Pick a value (or range) from a continuous or stepped scale.

**Use when.** The exact value matters less than the relative position and the range is bounded (volume, brightness, price filter). **Avoid when.** Precision matters or the range is huge: use a text field (often with a slider as a secondary control).

**Anatomy.** Track, active track, thumb(s), optional tick marks, value label, min/max labels.

**Variants.** Single, range (two thumbs), stepped, vertical, with input.

**Behaviour.** Drag the thumb; tap the track to jump; arrow keys adjust by step; Home/End jump to bounds; show the current value (persistently or on interaction); ranges validate min ≤ max.

**Accessibility.** `role=slider` with `aria-valuemin/max/now/text`, keyboard operable, labelled. Never the only way to set a value.

**Platform.** Native where available (iOS `UISlider`, Android `Slider`, web `input[type=range]` styled).

**Mistakes.** Tiny thumb (target too small), no keyboard support, hidden value, slider for exact amounts, no min/max context.

---

## Tabs

**Purpose.** Switch between sibling views of the same context.

**Use when.** 2–7 peer sections that the user may alternate between. **Avoid when.** The content is sequential or the views are unrelated destinations (use navigation).

**Anatomy.** Tab list, tabs (label, optional icon, optional count), active indicator, panel.

**Variants.** Primary/secondary, scrollable, fixed, with badges, vertical (desktop).

**Behaviour.** Selecting a tab shows its panel without a page reload; state often lives in the URL; keyboard arrows move between tabs; the active tab is visually distinct and persists on scroll where sticky. Keep tab content loading fast; preserve state per tab where expected.

**Accessibility.** `role=tablist/tab/tabpanel`, `aria-selected`, `aria-controls`, roving tabindex, arrow/Home/End keys, panel labelled by tab.

**Platform.** iOS often uses segmented controls; Android tabs in app bars; web varies.

**Mistakes.** Tabs used as navigation to unrelated pages; too many tabs; tabs that look like buttons; no keyboard support; content jumping when heights differ (reserve space or accept).

---

## Navigation bar / top app bar

**Purpose.** Identify the current location and expose top-level actions.

**Use when.** Almost always on mobile screens.
**Anatomy.** Leading (back/menu), title, trailing actions, optional bottom search/tabs.

**Behaviour.** Title reflects the screen (not the app name, unless home). Leading action is conventional back where a parent exists. Trailing actions are limited (1–3); overflow into a menu. Large-title variants collapse on scroll.

**Accessibility.** Heading semantics for the title, back labelled, actions labelled.

**Platform.** iOS navigation bar (centred title, back chevron); Android top app bar (leading title, actions); desktop uses headers/toolbars.

**Mistakes.** Duplicated actions below the bar; title truncation without context; too many trailing icons; back behaving unexpectedly.

---

## Bottom navigation

**Purpose.** Persistent access to top-level destinations on compact screens.

**Use when.** 3–5 peer destinations on phones.
**Anatomy.** Items (icon + label), active indicator, optional badges.

**Behaviour.** One item selected; switching preserves each section's state (or resets deliberately); re-tapping the active item can scroll to top; hide on full-screen/immersive tasks, not on ordinary scroll unless tested.

**Accessibility.** `role=tablist` or nav landmarks, labels, selected state, adequate target size.

**Platform.** iOS tab bar (bottom); Android navigation bar (Material 3).

**Mistakes.** More than 5 items; icon-only unlabeled; using it for actions (not destinations); covering content (insets).

---

## Navigation rail and drawer

**Purpose.** Destinations on medium (rail) and expanded (drawer/sidebar) screens.

**Anatomy.** Rail: icons + labels, FAB slot. Drawer: modal or standard panel, header, items, sections.

**Behaviour.** Rail for 3–7 destinations at medium width; drawer modal on compact, persistent on expanded. Selection state visible. Drawer closes after selection when modal.

**Accessibility.** Landmark nav, labels, focus management for modal drawer.

**Platform.** Android tablet/desktop; iPadOS sidebar; web side navigation.

**Mistakes.** Phone drawer on desktop; no selected state; drawer that traps focus incorrectly; overloading the rail.

---

## Menu / context menu

**Purpose.** A list of actions, either from a trigger (menu button) or context (right-click/long-press).

**Anatomy.** Trigger, popup, items, separators, icons, shortcuts, submenus (sparingly).

**Behaviour.** Opens with keyboard/click; Arrow keys navigate; Enter activates; Escape closes and returns focus to trigger; outside click closes; disabled items explain where useful. One canonical menu per object regardless of trigger. Destructive items last and separated.

**Accessibility.** `role=menu/menuitem` (or native popover), `aria-haspopup`, focus management.

**Platform.** iOS context menu on long press; Android dropdown menus and long-press context menus; desktop right-click.

**Mistakes.** Different actions depending on how the menu was opened; primary actions hidden only in menus; menus inside scroll containers clipping.

---

## Card

**Purpose.** Group a discrete object's content and actions.

**Use when.** Each item is a self-contained object (a product, a document, an invoice). **Avoid when.** The content is just a section of a page (use a section/panel) or a long list of rows (use a list/table).

**Anatomy.** Container, media (optional), title, body, metadata, actions, selection affordance.

**Variants.** Elevated, outlined, filled; horizontal/vertical; interactive/static; selectable.

**Behaviour.** One primary action per interactive card; the whole card may be clickable only if there is a single action, otherwise use explicit buttons; hover/focus states; don't nest interactive elements inside a clickable card.

**Accessibility.** If clickable, use a single link/button with the card as presentation or an overlay link; heading for the title; actions have names.

**Mistakes.** Cards as a universal wrapper; multiple competing actions; nested links; equal visual weight for unequal content.

---

## Accordion / disclosure

**Purpose.** Expand and collapse sections of content.

**Use when.** Users need a subset of content, or space is constrained and sections are independent. **Avoid when.** The content is essential for the task, short enough to show, or the user needs to compare sections.

**Anatomy.** Header (title, icon indicator), panel.

**Variants.** Single-expand, multi-expand, with controls (expand all), nested (discouraged).

**Behaviour.** Toggle on click/Enter/Space; indicator rotates; optional animation of height; deep-link to an expanded section where relevant; state persists if useful.

**Accessibility.** Native `<details>/<summary>` where styling allows; otherwise button with `aria-expanded` and `aria-controls`, panel labelled by the header.

**Mistakes.** Hiding critical errors or required info; accordions inside accordions; indicator that does not reflect state; content not focusable when expanded.

---

## Chip

**Purpose.** Compact token for an input, filter or attribute.

**Use when.** Showing selected filters, tags, or choices in a compact row. **Avoid when.** The value is an action (use a button) or a long label (truncate with care).

**Anatomy.** Container, label, optional leading icon/avatar, optional remove (×).

**Variants.** Input (removable), filter (selectable), suggestion, display, assist.

**Behaviour.** Selectable chips toggle; removable chips delete with clear hit area; keyboard focus per chip; in a group, wrap rather than overflow.

**Accessibility.** Button or checkbox semantics; remove action labelled ("Remove filter: Invoices"); group labelled.

**Mistakes.** Tiny remove target; chips without text; using chips for primary actions.

---

## Badge

**Purpose.** A small indicator of count, status or newness attached to another element.

**Use when.** Unread count, status dot, "new". **Avoid when.** The information is critical and could be missed: also expose it in text.

**Anatomy.** Anchor element, badge (dot or count), max count ("99+").

**Variants.** Dot, numeric, status colour, positioned (top-right).

**Accessibility.** The badge count should be included in the accessible name ("Inbox, 12 unread"), not a separate unlabelled element. Colour is not the only signal.

**Mistakes.** Number with no limit, colour-only status, badge covering the label, count that doesn't clear reliably.

---

## Progress indicator

**Purpose.** Show that work is happening, and how much remains.

**Use when.** Operations longer than ~1 s. **Determinate** when progress is measurable; **indeterminate** otherwise; **skeleton** when structure is known and content is coming.

**Anatomy.** Track, indicator, optional percentage/label.

**Behaviour.** Start immediately after the action; don't fake progress; announce completion; allow cancellation for long work; keep the rest of the UI usable where possible.

**Accessibility.** `role=progressbar` with `aria-valuenow/min/max` and a label for determinate; `aria-busy` for regions; announce completion politely; respect reduced motion.

**Mistakes.** Spinner for a 10-minute task; progress that jumps backwards; blocking the whole page for a partial load; no label.

---

## Skeleton

**Purpose.** Reserve layout while content loads.

**Use when.** Structure is known and loading exceeds ~300–500 ms. **Avoid when.** Loading is instant (flicker) or structure is unknown (use a spinner).

**Anatomy.** Placeholder blocks matching the final layout, optional subtle shimmer.

**Rules.** Mirror the real layout; limit shimmer; respect reduced motion (static); never persist forever (timeout into an error state); don't use for content that might fail silently.

**Accessibility.** `aria-hidden` on the decoration; the region labelled busy; announce when content arrives.

**Mistakes.** Skeleton different from the final content, aggressive shimmer, skeleton shown for milliseconds, skeleton for a failed request.

---

## Empty state

**Purpose.** Explain an empty area and what to do next.

**Use when.** Any list, search, inbox, dashboard or table can be empty.
**Anatomy.** Icon/illustration (optional), title, explanation, primary action, secondary help.

**Variants.** First-use (nothing created yet), no-results (search/filter), error (failed to load), cleared (all done), permission-limited.

**Rules.** Say why it's empty and what the next step is; show the action inline; for no-results show the query and how to broaden; keep it short; no dead-end.

**Mistakes.** "No data" with no action; same empty state for all causes; illustration larger than the action.

---

## Error summary

**Purpose.** Aggregate form errors at the top of a page so users can see everything wrong at once.

**Use when.** A form submission fails with one or more validation errors.
**Anatomy.** Alert container, heading ("There is a problem"), list of links to each field, matching inline messages.

**Behaviour.** Focus moves to the summary on error; links jump to the field; wording matches the inline message; errors are listed in the same order as the fields; the page title is prefixed "Error: " (GOV.UK convention).

**Accessibility.** `role=alert` or `tabindex=-1` with focus; links descriptive; inline messages associated with fields.

**Mistakes.** Summary without inline errors (or vice versa); focus left at the top without announcement; mismatched wording; generic messages.

---

## Banner / inline message

**Purpose.** Persistent page-level status or informational message.

**Use when.** Status that must remain visible: service outage, maintenance, permission state, success after a redirect. **Avoid when.** Transient confirmation (toast) or field error (inline).

**Anatomy.** Container, icon, title, body, optional action, dismiss.

**Variants.** Info, success, warning, error, neutral; page-level, section-level, inline.

**Rules.** Colour + icon + text; action when there is something to do; dismissible unless critical; don't stack many.

**Accessibility.** `role=status`/`alert` appropriately; not the only error route; dismiss button labelled.

**Mistakes.** Banner for every message; error banner without details; non-dismissible marketing.

---

## Popover

**Purpose.** A floating container anchored to a trigger, for rich contextual content (forms, filters, details, menus).

**Use when.** Supplementary content or a short task should stay anchored. **Avoid when.** The task is long or must block (dialog/sheet), or on touch where a sheet is expected.

**Anatomy.** Trigger, arrow (optional), container, content.

**Behaviour.** Opens on click, closes on Escape/outside click, returns focus, positions to stay on screen, should not be the only way to access critical content.

**Accessibility.** `aria-expanded`, `aria-controls`, focus management for interactive content; role appropriate (dialog for interactive popovers, menu for menus).

**Mistakes.** Popover forms on mobile, clipped positioning, content too long, focus escaping.

---

## Date picker

**Purpose.** Enter a date (or range).

**Use when.** A date is needed and a calendar helps. **Avoid when.** Users know the date and typing is faster: provide a text input with a calendar picker as a secondary option.

**Anatomy.** Input(s), calendar popover/dialog, month/year navigation, day grid, optional time, optional shortcuts (today, yesterday).

**Behaviour.** Accept multiple formats and normalise; validate real dates (31 Feb impossible); show format example; allow keyboard entry; range pickers show both ends; disable impossible dates with an explanation.

**Accessibility.** Grid semantics with arrow-key navigation, labelled inputs, selected/disabled states announced.

**Platform.** iOS wheels/menus/calendar; Android date picker dialog; web input + calendar.

**Mistakes.** Calendar-only input, ambiguous formats (01/02/03), timezone bugs, blocking typing, no past/future constraints explained.

---

## Carousel

**Purpose.** Horizontally cycle through a small set of peers (cards, images, banners).

**Use when.** Peers are equal and optional. **Avoid when.** Content is critical or must be compared; carousels hide content and are often ignored.

**Anatomy.** Viewport, slides, controls (arrows, dots), pagination, optional autoplay.

**Behaviour.** Swipe/scroll/drag; arrows on desktop; dots reflect position; autoplay pauses on hover/focus and respects reduced motion; keyboard arrow support; snap points.

**Accessibility.** Landmark labelled, slides announce position ("1 of 5"), controls labelled, pause for autoplay (WCAG 2.2.2).

**Mistakes.** Autoplay without pause, hero carousel hiding key content, dots-only navigation, no keyboard, slides with unequal heights jumping.

---

## Pagination

**Purpose.** Move through a long set of results.

**Use when.** Reference browsing, stable page identity, deep-linking matters. **Avoid when.** Continuous feed behaviour is expected (infinite scroll) or the set is small.

**Anatomy.** Previous/next, page numbers, current page, ellipsis, optional page size and total count.

**Behaviour.** Current page visible, disabled prev/next at bounds, deep-linkable, preserves filters, scroll to top on change, count updates.

**Accessibility.** `nav` landmark with a label, current page `aria-current="page"`, buttons/links properly named.

**Mistakes.** Losing filters between pages, no current indicator, tiny targets, pagination plus infinite scroll mixed.

---

## Avatar

**Purpose.** Represent a person or entity visually.

**Anatomy.** Image, fallback initials, optional status indicator.

**Variants.** Sizes, circle/square, with badge, stackable group.

**Rules.** Alt text carries the name (or empty if decorative beside the name). Fallback initials deterministically. Status dot accompanied by text where it matters. Group avatars show a count.

**Mistakes.** Alt text "avatar", no fallback, status by colour only, inconsistent size in the same context.

---

## Command palette

**Purpose.** Searchable list of actions and destinations for power users.

**Anatomy.** Shortcut trigger, input, grouped results (actions, pages, recent), keyboard hints.

**Behaviour.** Opens with a shortcut (⌘K/Ctrl+K) and a visible trigger, fuzzy search, arrow navigation, Enter to run, Escape to close, shows shortcuts, ranks recent/frequent.

**Accessibility.** Dialog semantics, labelled input, listbox pattern, focus trapped and restored.

**Rules.** It complements visible navigation, never replaces it. Mobile may omit it or offer search instead.

**Mistakes.** Hidden actions only here, no grouping, slow search, no empty state.

---

## Segmented control

**Purpose.** Pick one of 2–5 mutually exclusive views or values, visible at once.

**Anatomy.** Container, segments, selected segment.

**Use when.** Few options, switching is frequent and lightweight. **Avoid when.** More than 5 options, long labels, or the options are not peers.

**Behaviour.** Selection moves the indicator; keyboard arrows move; equals tabs when it swaps views, radios when it picks a value.

**Accessibility.** `tablist`/`tab` or radiogroup semantics per function; label the group.

**Platform.** UIControl on iOS; Material segmented buttons; web custom.

**Mistakes.** Using it for navigation between unrelated pages, unreadable labels, no selected state, more than 5 segments.

---

## File upload

**Purpose.** Get a file from the user's device into the product.

**Anatomy.** Drop zone, browse button, accepted types and size limit, file list with progress, per-file status, remove/retry.

**Behaviour.** Drag and drop plus a click alternative; validate type/size before upload where possible and again server-side; per-file progress and errors; cancel; retry; don't lose successful files when one fails; show a preview for images; large files run in the background with persistent status.

**Accessibility.** Button to open the picker, labelled input, progress announced, errors in text.

**Mistakes.** Hidden input with no visible control, accepting a file then failing silently, blocking the whole UI during upload, no size/type guidance.

---

## Stepper / multi-step progress

**Purpose.** Show position in a multi-step flow.

**Anatomy.** Steps (number/icon, label, state), connector, current step.

**Use when.** Flows of 3+ steps where the sequence matters. **Avoid when.** Steps are non-linear or trivial.

**Behaviour.** Current/complete/upcoming states; clickable completed steps where allowed; labels visible; errors marked per step; progress text ("Step 2 of 4") for accessibility.

**Accessibility.** Ordered list semantics, current step with `aria-current="step"`, state in text not colour.

**Mistakes.** Decorative steppers that don't match the flow, too many steps, no back, completed steps losing data.
