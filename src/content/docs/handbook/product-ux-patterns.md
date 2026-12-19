---
title: "Part 13 — Product UX Patterns"
description: "This part covers recurring product flows."
sidebar:
  order: 13
---

## Preamble

This part covers recurring product flows. For each: what must be true, and the failure modes. Component-level details are in the encyclopedia (Doc 4); platform specifics in Parts 15 and 6.

Labels: [Standard] where a platform or regulation imposes a requirement; [Recommendation] for design practice.

---

## 13.1 Authentication

**Must be true**
- Clear choice: sign in vs create account, with a single primary action.
- Email/username + password with visible labels, show-password toggle, correct autocomplete (`username`, `current-password`, `new-password`).
- Errors that don't reveal whether an account exists ("Email or password is incorrect").
- Rate limiting and lockout with a human message and a recovery path.
- Password reset that works and doesn't leak account existence.
- MFA with a fallback (recovery codes) and clear explanation.
- Passkeys/biometrics where available, always with a fallback.
- Session expiry that warns and preserves work.
- Remember-me semantics explained.

**Avoid**: disabled submit with no explanation; CAPTCHA as the first answer; password rules hidden until after submission.

**Sources.** GOV.UK, Apple, Material, Shopify patterns; WCAG 3.3.8 accessible authentication (AA, 2.2) [Standard].

## 13.2 Registration

- Ask only what you need now; progressive profiling later.
- Explain why sensitive fields are needed.
- Validate after submission or on blur, not while typing.
- Password requirements visible before typing, with live strength feedback.
- Email verification: clear "check your email" state, resend, change address, deep link.
- Terms and privacy visible and linked, consent explicit where required.
- Preserve entered data on errors.

**Avoid**: multi-page registration without progress/back handling; requiring username uniqueness without suggesting alternatives.

## 13.3 Onboarding

- Fast, optional, skippable (Apple).
- Teach by doing; contextual tips over tours.
- Value proposition first: what this does for *you*.
- Sensible defaults; postpone non-essential setup.
- Personalisation only if it changes the experience.
- Re-findable help/tutorial after skipping.
- Measure time-to-first-success, not tour completion.

## 13.4 Search

- Prominent entry point when search matters (Apple).
- Placeholder indicates scope ("Search invoices, customers…").
- Suggestions, recent searches (clearable), and spelling tolerance.
- Results: relevance, snippets that show the match, count, sorting.
- No-results state: show the query, suggestions, and a way to broaden.
- Loading, error and slow-network states.
- Preserve query and scroll on back.
- Filters visible; applied filters shown as removable chips.
- Empty query behaviour: recent or popular, not an error.

## 13.5 Filtering and sorting

- Defaults sane and visible.
- Filters apply immediately (with feedback) or after an explicit "Apply" — decide and be consistent.
- Show the count and applied filters; allow clearing individually and all.
- Sort options named by outcome ("Newest first"), not field names.
- On mobile, filters often live in a sheet; keep the applied state visible.
- Preserve filters in the URL on web.
- Never silently ignore a filter.

## 13.6 Selection and bulk actions

- Checkbox per row, header select-all with indeterminate state.
- A persistent action bar showing "N selected" with the actions and a clear selection control.
- Selection survives pagination/filtering only if that is understandable; otherwise clear it visibly.
- Destructive bulk actions: confirm with the count and object type, or offer undo.
- Shift-click range selection on desktop.
- Disabled actions explain why (e.g. mixed states).

## 13.7 Uploading

- Accept list and limits visible before choosing a file.
- Drag-and-drop with a click alternative; paste where useful.
- Per-file progress, cancel, retry; errors per file (type, size, corrupt).
- Don't lose other files' progress when one fails.
- Validate before uploading where possible, and again server-side.
- Show what will happen after upload (review step).
- Large files: background upload with persistent status.

## 13.8 Downloading

- Name the format and size when offering choices.
- Provide progress for large exports and a notification when ready.
- Errors explain whether it's temporary and how to retry.
- Respect permissions (don't show a download that will 403).
- Avoid surprise downloads; label the action.

## 13.9 Sharing

- Permission model visible: who has access, at what level (view/comment/edit).
- Link sharing: scope (anyone/domain/specific people), expiry, revoke.
- Confirm the effect of changing access, especially revoking.
- Copy-link feedback.
- External vs internal sharing clearly distinguished.
- Invitations: email, pending state, resend/revoke.

## 13.10 Messaging

- Clear thread structure, unread state, timestamps that adapt (time today, date older).
- Optimistic send with visible failed state and retry.
- Long messages don't break layout; links auto-linked; markdown supported where expected.
- Attachments with progress.
- Empty and first-use states.
- Typing indicators and delivery states only if reliable.
- Accessibility: announcements for new messages only when appropriate, not every keystroke.

## 13.11 Social feeds

- Freshness and ranking rules explained only if material.
- Infinite scroll needs an anchor (scroll restoration) and a footer escape.
- Pull-to-refresh with real completion.
- Empty state for new users with suggested accounts/content.
- Content controls: mute, block, report.
- Performance: virtualise long lists.

## 13.12 Profiles

- Identity first (avatar, name, handle), then actions (follow/message), then content.
- Edit vs view modes clear.
- Privacy: who sees what, and how to change it.
- Image upload with crop and fallback avatar.
- Handle changes: warn about consequences.

## 13.13 Settings

- Group by user goal, not by internal service ("Notifications", not "Messaging service").
- Minimise settings (Apple); defaults that fit most users.
- Immediate vs save-on-submit: decide per section and be consistent; warn on unsaved changes.
- Search within settings for large products.
- Explain the effect of each setting; destructive settings separated.
- Respect system settings; don't duplicate them.
- Show current value and default; allow reset.

## 13.14 Payments

- Show total, currency and fees before confirmation; no surprise charges.
- Multiple payment methods with clear defaults; saved cards labelled.
- Validation inline; acceptable formats; no card data in logs [Standard: PCI DSS].
- Clear order summary and a review step.
- Idempotency: never double-charge on retry/double-click.
- Success: receipt, reference number, what happens next.
- Failure: what happened, whether charged, how to retry.
- Accessibility: labels, error text, single-field grouping (card inputs).

## 13.15 Subscriptions

- Plan comparison with price, billing period, what's included.
- Trial length, what happens after, how to cancel.
- Manage: change plan, payment method, invoices, cancel.
- Cancellation must be findable and no harder than signup (dark-pattern avoidance; some jurisdictions require online cancellation, e.g. FTC click-to-cancel rules in the US).
- Downgrade: effective date and what's lost.
- Dunning: failed payment emails with a clear fix and grace period.

## 13.16 Notifications

- Permission asked just in time with a reason, not at first launch.
- Categories users can control individually.
- Channels: push, email, in-app; consistent settings across them.
- Quiet hours, digest options.
- Every notification actionable or informative; no empty pings.
- Deep link to the relevant item.

## 13.17 Permissions

- Ask only when the feature needs it, and only for what's needed (Apple).
- Purpose string in one active sentence explaining the benefit.
- Denied state: explain, offer a deep link to Settings, and a degraded-but-usable path.
- Never block the whole app on a non-essential permission.
- Review permissions for privacy compliance (store labels, data-safety forms).

## 13.18 Moderation and reporting

- Report flow: reason categories, optional details, confirmation, what happens next.
- Block/mute with visible effects and undo.
- Moderation states transparent to the user (under review, removed, restored).
- Appeal path for content decisions.
- No retaliation; clear community guidelines.
- For admins: queues, filters, context, audit trail, bulk actions with care.

## 13.19 Analytics dashboards

- One question per dashboard; the key metric at the top.
- Time range visible and sticky; comparison periods explicit.
- Chart type from data: line for trend, bar for comparison, table when exact values matter.
- Colour consistent across charts; accessible palettes.
- Empty/loading/error states for each widget.
- Drill-down from summary to detail.
- Number formatting, units, and "updated X ago".
- Don't hide methodology; define metrics in a tooltip/glossary.

## 13.20 Data tables

- Column order by task importance; sortable with visible sort state.
- Filtering and search above, applied filters visible.
- Sticky header for long tables; row actions visible or in a consistent menu.
- Responsive strategy: priority columns, horizontal scroll, or card transformation on mobile.
- Loading skeleton matching row structure; empty and error states with actions.
- Pagination vs infinite scroll based on task (pagination for reference, virtualised for large).
- Column customisation for dense tools; persist preferences.
- Alignment: text left, numbers right, headers with columns.
- Row selection and bulk actions (13.6).
- Cell content truncation with a way to see full value.
- Accessible semantics: `<table>`, headers, caption; or ARIA grid when truly interactive.

## 13.21 User management

- Roles explained by what they can do, not just names.
- Invitation flow with pending states, resend, revoke.
- Least privilege by default; changing roles warns about the effect.
- Deactivation vs deletion: reversible first, with data implications explained.
- Audit log for sensitive changes.
- Search and filters for large orgs; bulk invite.
- Self-service: change own profile, leave org.

## 13.22 Empty states

See Part 12 §12.8. Product-level: every list, dashboard, search and inbox needs a designed empty state with an action.

## 13.23 Offline experiences

- Detect and indicate offline state (non-blocking).
- Queue writes with clear pending state; reconcile on reconnect.
- Conflict resolution: last-write-wins is usually wrong; show the conflict and let the user choose.
- Cache reads with "last updated".
- Retry with backoff; never silently lose queued work.
- Test cold start offline (Android process death).

## 13.24 Error recovery

- Preserve user input.
- Explain in plain language: what happened, whether it's their fault, what to do.
- Offer retry, an alternative path, and a contact route.
- Distinguish transient (retry) from permanent (cannot) from unknown.
- Log details for support but don't show raw stack traces.
- For partial failures (batch operations), show per-item status.
