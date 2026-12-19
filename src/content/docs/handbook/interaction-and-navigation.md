---
title: "Part 08 — Interaction Design and Navigation"
description: "Interaction design is the behaviour of the interface over time: what happens when you tap, type, swipe, wait or go back."
sidebar:
  order: 8
---

## Preamble

Interaction design is the behaviour of the interface over time: what happens when you tap, type, swipe, wait or go back. Navigation is the subset that answers three questions at every moment: *Where am I? How did I get here? Where can I go?*

This part covers architecture, patterns and feedback. Platform specifics are in Part 15.

---

## 8.1 Navigation architecture and information architecture

**Definitions.** Information architecture (IA) is how content is organised and named; navigation is how users move through it.

**Rules.**
- Organise by the user's mental model and vocabulary, not by the organisation's internal structure.
- Prefer a shallow, labelled hierarchy over a deep one: users scan better than they remember (Part 02 §2.15).
- Limit top-level destinations: bottom navigation typically holds 3–5 items; a sidebar can hold more but should stay scannable.
- Choose a structure from the content shape: hub-and-spoke (many independent areas), hierarchy (deep content), flat/faceted (searchable sets), or a hybrid.
- Label categories with concrete nouns users recognize; test names with tree testing or card sorting rather than debating them.
- Every screen needs a location indicator (selected tab, breadcrumb, title) and a way back.

**Methods that inform IA.** Card sorting (how users group), tree testing (can users find), first-click testing (is the first step right), search-log analysis. See Part 11.

**Sources & confidence.** [Recommendation]; NN/g's IA research [Research].

## 8.2 Navigation patterns by platform

| Pattern | Where | Rules |
|---|---|---|
| Tab bar / bottom navigation | iOS, Android compact | 3–5 top-level destinations, icon + label, persistent for top-level only |
| Navigation bar (title + back) | iOS | Title states location; back returns in hierarchy |
| Navigation rail | Android/desktop medium widths | 3–7 destinations, icon + optional label |
| Navigation drawer / sidebar | Android expanded, web, desktop | Persistent when space allows; modal drawer on compact |
| Top app bar / header | All | Identity, primary actions; avoid duplicating actions below |
| Breadcrumbs | Web, deep hierarchies | Shows ancestry; last item is current page, not a link |
| Tabs | Within a page | Switch sibling views; content changes, URL should change |
| Command palette | Desktop/web power tools | Searchable actions; must complement, not replace, visible navigation |

**Rules.**
- One navigation model per level; don't mix tabs and a drawer for the same destinations.
- Keep navigation state in the URL on web (deep linking, back button correctness).
- Preserve scroll position and filters when returning from a detail screen.
- Don't nest the same pattern into itself (tab bar inside a tab, drawer inside a drawer).

**Sources & confidence.** [Recommendation] (Apple HIG, Material, Fluent guidance); the platform tables are [Convention].

## 8.3 Hierarchical navigation

**Rules.**
- Drill-down is expected on mobile: list → detail → back.
- The back action must be predictable: it goes to the previous screen (or the previous scroll position), not to the home screen.
- Keep the parent context visible (title, breadcrumb) on the child.
- Avoid more than ~3–4 levels before users lose the thread; add search or shortcuts instead.
- Handle the "edit then back" case: warn or autosave, never silently discard.

**Sources & confidence.** [Recommendation]; platform back conventions [Standard] (Android).

## 8.4 Modal navigation

**Definition.** A screen or sheet that interrupts the current flow until dismissed.

**Rules.**
- Modal only when the task must be completed or cancelled before continuing (login, payment, destructive confirmation).
- Always provide an obvious dismiss, respecting platform conventions (iOS: swipe-down for sheets, close button; Android: back).
- Don't stack modals; don't launch a modal from a modal.
- Keep modal tasks short and focused; long forms belong on a page.
- Confirm before dismissing with unsaved changes.
- On web, modals need focus trapping, `aria-modal`, labelled titles, Escape to close, and scroll locking done correctly.

**Sources & confidence.** [Recommendation] (Apple HIG Modality, Material dialogs/sheets, GOV.UK guidance).

## 8.5 Gesture-based navigation

**Rules.**
- Gestures must be discoverable or conventional: swipe back (iOS/Android), pull to refresh, swipe to dismiss.
- Never make a gesture the only way to do something critical.
- Avoid gestures that conflict with system gestures (edge swipes) or with scrolling.
- Provide forgiveness: gesture actions should be undoable; destructive swipes should require a second confirmation step by default.
- Use platform-native gestures; inventing novel global gestures costs learning.

**Sources & confidence.** [Recommendation]; system gesture conflicts are documented by Apple and Android.

## 8.6 Selection patterns

**Rules.**
- Single choice: radio buttons or a select for short lists; segmented for 2–4 options; select/combobox for long lists.
- Multiple choice: checkboxes; chips for filters; a "select all" for bulk where it makes sense.
- Show selected state persistently, distinct from focus, with a non-colour cue (checkmark).
- Entering a multi-select mode on mobile (long press → selection mode) needs an escape and a count of selected items.
- Selection should survive accidental navigation where possible (restore on return).
- Never mix radio semantics with checkbox visuals.

**Sources & confidence.** [Recommendation].

## 8.7 Multi-step flows

**Rules.**
- Show progress ("Step 2 of 4") when the flow has 3+ steps or takes long; skip it for 2 steps.
- Allow back without losing data; save drafts for long flows.
- State the expected length/time if significant.
- One topic per step; keep related fields together.
- Review step before irreversible submission, with change links.
- Survive interruption: deep-linkable state, session restore.
- Don't reset the flow on trivial errors; keep values.

**Sources & confidence.** [Recommendation] (GOV.UK check-answers pattern is the clearest published model).

## 8.8 Undo, redo and destructive actions

**Rules.**
- Prefer undo over confirmation for reversible actions: do it, show a toast with Undo for a few seconds.
- Confirm only irreversible, high-cost actions (delete permanently, send money, publish).
- For the most dangerous, require an explicit extra step (typed name, checkbox, hold-to-confirm).
- Make destructive actions visually distinct (danger colour + warning text + verb), and never the default focus.
- Soft-delete with a recovery window where possible.
- Support multi-step undo in editing contexts; label the action being undone.

**Sources & confidence.** [Recommendation] (Apple Undo/Redo; NN/g error prevention).

## 8.9 Drag and drop

**Rules.**
- Provide a visible drag handle or affordance; cursor and elevation changes while dragging.
- Auto-scroll near edges; drop targets highlight clearly.
- Always provide a non-drag alternative (move up/down buttons, keyboard).
- Announce drag state to assistive tech; support keyboard drag where feasible.
- On touch, distinguish drag from scroll with long-press or handle-only initiation.
- Make drops undoable.

**Sources & confidence.** [Recommendation] (Apple Drag and drop pattern; WCAG 2.5.7 "Dragging Movements" requires a simple-pointer alternative [Standard]).

## 8.10 Pull to refresh

**Rules.**
- Use where the platform expects it (feeds, inboxes) and content is live.
- Show a spinner that reflects actual refresh completion.
- Don't hide critical updates behind it; auto-refresh or notify as well.
- Avoid it where it conflicts with a scrollable list's top content (accidental refreshes).
- Preserve scroll position after refresh where possible.

**Sources & confidence.** [Convention].

## 8.11 Swipe actions and long press

**Rules.**
- Swipe: short reveal of secondary actions; full swipe for the primary one only with undo; always provide a non-swipe path.
- Long press: context menu on mobile; it must not be the only route to essential actions.
- Both need feedback (haptics, animation) and cancellation by reversing.
- In lists, keep the same swipe direction consistent for the same action.

**Sources & confidence.** [Recommendation]/[Convention].

## 8.12 Context menus

**Rules.**
- One canonical menu per object, whatever the trigger (right-click, long press, kebab).
- Item order: most common first, destructive last and separated.
- Include shortcuts, disable impossible items with a reason where useful.
- Menus close on selection, Escape or outside click and return focus to the trigger.
- Don't put primary actions only in a context menu; expose them visually.

**Sources & confidence.** [Recommendation].

## 8.13 Feedback and latency

**Response-time thresholds** (classic HCI guidance, still useful):

| Delay | Perception | Design response |
|---|---|---|
| < 100 ms | Instant | Direct feedback (pressed state) |
| ~1 s | Noticeable but acceptable | Small indicator; keep context |
| > 1 s | Flow interrupted | Progress indicator; allow cancellation |
| > 10 s | Attention wanders | Substantial progress, explanation, background option |

**Rules.**
- Acknowledge every action immediately, even if the result takes longer.
- Use optimistic UI only when failure can be reconciled visibly.
- Skeletons for structure, spinners for short waits, progress bars when duration is known, and text explaining long waits.
- Never leave a blank screen (Apple: a blank screen reads as a problem).

**Sources & confidence.** [Research]/[Recommendation]; the thresholds derive from Nielsen's response-time limits and are conventional rather than precise.

## 8.14 Confirmation patterns

**Rules.**
- Confirm only when the action is irreversible or costly; over-confirmation trains dismissal.
- The dialog should name the object and the consequence ("Delete 12 invoices?"), and the confirm button should state the verb, not "OK".
- Destructive confirm is never the default.
- Offer undo instead where possible.
- Use type-to-confirm only for truly high-stakes operations.

**Sources & confidence.** [Recommendation].

## 8.15 Deep linking and state restoration

**Rules.**
- Every meaningful screen and filter state should be reachable by URL on web, and by deep link on mobile.
- Restore state after backgrounding, process death (Android) or app relaunch where feasible.
- Handle the cold-start case: the link may arrive before data loads.
- Provide sensible fallbacks for links to deleted/unauthorized content.

**Sources & confidence.** [Recommendation] (Android app architecture guidance; web convention).

---

## Common mistakes

- Navigation that changes location without updating selection or URL.
- Back that exits the app or loses form data unexpectedly.
- Gestures as the only path to critical actions.
- Modals for long forms, or stacked modals.
- Confirmation dialogs for everything, or for nothing.
- No loading/error/empty handling in flows.
- Swipe-to-delete with no undo and no confirmation.
- Re-inventing platform back/navigation behaviour.
