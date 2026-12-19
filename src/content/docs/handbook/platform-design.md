---
title: "Part 15 — Platform-Specific Design"
description: "Users bring platform habits with them."
sidebar:
  order: 15
---

## Preamble

Users bring platform habits with them. A back swipe, a tab bar, a right-click, a title bar: these are learned motor and mental patterns. The consensus across Apple, Google and Microsoft is: **keep brand and content consistent, adapt interaction and navigation to the platform.** Apple's HIG, Material's platform guidance and Fluent's "Complete + Coherent" principle all make some version of this argument.

This part summarises the major platforms. The detailed comparison is in the Mobile Platform Handbook (`06-mobile-platform-handbook.md`).

---

## 15.1 iOS

**Navigation.** Navigation bar with back at the leading edge; tab bar for 2–5 top-level destinations; modals presented as sheets by default.

**Interaction.** Touch; edge-swipe back; long-press context menus; pull-to-refresh common; share sheet; haptics; Dynamic Type; VoiceOver.

**Visual.** SF Symbols; large titles optional; safe areas (notch, Dynamic Island, home indicator); sheets with grabbers; translucent materials.

**Rules.**
- Respect safe areas and system gestures.
- Prefer system controls and symbols.
- Present modals only with benefit; always provide dismissal.
- Support Dynamic Type at all sizes.
- Don't port Android/Material idioms (FAB, snackbar) without reason.

**Source.** Apple HIG (organisation doc `apple-hig.md`).

## 15.2 Android

**Navigation.** System back (gesture or button) with predictive back; navigation bar (compact), rail (medium), drawer (expanded); top app bar.

**Interaction.** Touch and long-press; edge-to-edge enforced for apps targeting recent SDKs (Android 15+); predictive back animation; share sheet; TalkBack.

**Visual.** Material 3 (dynamic colour optional), FAB for primary create actions on some screens, snackbars for transient feedback, sp for text scaling.

**Rules.**
- Handle system back and predictive back; don't override back with unexpected navigation.
- Draw edge-to-edge and inset content.
- Use notification channels and runtime permissions.
- Support font scaling and display size.
- Respect dark theme and dynamic colour, with a fixed alternative.
- Provide adaptive layouts (window size classes) for tablets/foldables.

**Source.** Material 3 + developer.android.com (organisation doc `google-material.md`).

## 15.3 iPadOS

**Navigation.** Sidebars for top-level on large screens; tabs can still work on compact; split views; popovers for contextual content.

**Interaction.** Touch, Apple Pencil, pointer/trackpad hover, keyboard shortcuts, drag and drop, context menus via long press or secondary click, multitasking (Split View, Slide Over, Stage Manager), external display.

**Rules.**
- Support all size classes; don't assume the iPhone layout scales.
- Use popovers instead of sheets where the context should remain visible.
- Support keyboard shortcuts and pointer hover.
- Handle multitasking and window resizing without losing state.
- Pencil interactions need alternatives for non-Pencil users.

**Source.** Apple HIG "Designing for iPadOS".

## 15.4 macOS

**Navigation.** Menu bar is the primary command surface; windows; toolbars; sidebars.

**Interaction.** Mouse pointer (hover), right-click, keyboard shortcuts, trackpad gestures, no touch assumptions, window management.

**Rules.**
- Menus in the menu bar, including every command; contextual menus on right-click.
- Support keyboard shortcuts for common actions; show them in menus.
- Hover states matter; don't rely on touch metaphors.
- Sheets attach to windows; alerts are app-modal or window-modal.
- Respect window resizing, multiple windows and full screen.
- Don't force mobile navigation (hamburger menus) on desktop.

**Source.** Apple HIG "Designing for macOS".

## 15.5 Windows desktop

**Navigation.** Title bar with commands, navigation view, command bar; ribbon where appropriate.

**Interaction.** Mouse and keyboard (mnemonics, accelerators), touch and pen where supported, right-click context menus, snap layouts.

**Visual.** Fluent 2; Mica for window base, Acrylic for transient surfaces; elevation levels.

**Rules.**
- Design for pointer and keyboard first; touch as an enhancement.
- Provide keyboard access to every command (Alt mnemonics, shortcuts).
- Use standard window chrome and title-bar behaviour (back button in title bar where appropriate).
- Respect high-contrast mode and system text scaling.
- Support right-click context menus consistently.

**Source.** Fluent 2 + Windows design (organisation doc `microsoft-fluent.md`).

## 15.6 Web

**Navigation.** URL is the source of truth: every view and filter state should be deep-linkable; browser back/forward must work; breadcrumbs for hierarchy, nav for top-level.

**Interaction.** Mouse, keyboard, touch, screen readers; hover exists but must never be required; focus visible; links navigate, buttons act.

**Rules.**
- Use real links for navigation (`<a href>`) and buttons for actions.
- Don't hijack scroll, back, or open links in new tabs unexpectedly.
- Responsive down to 320 px (WCAG reflow).
- Respect `prefers-reduced-motion`, `prefers-color-scheme` and `prefers-contrast`.
- Form autocomplete and native inputs where possible.
- Support keyboard-only operation fully.
- Handle slow networks and offline gracefully.

**Sources.** WCAG [Standard]; general web conventions.

## 15.7 Tablets and foldables

- Use two-pane layouts (list + detail) when space allows; collapse to one pane on compact.
- Handle resizing and hinges: don't put critical content on a hinge.
- Support split-screen and multi-window.
- Keep touch targets large even in dense desktop-ish layouts.
- Test posture changes mid-task (foldable opened/closed).

**Sources.** Material adaptive guidance, Apple iPadOS multitasking, Windows layout guidance.

## 15.8 Consistency vs adaptation

| Keep consistent | Adapt to platform |
|---|---|
| Brand identity, voice, content, terminology | Navigation container (tab bar vs bottom nav vs sidebar) |
| Information architecture concepts and labels | Back mechanism (swipe, system back, browser) |
| Design tokens for colour/type where the brand allows | Native controls and default type (SF, Roboto, Segoe) |
| Component names and semantics | Modal presentations (sheet vs dialog vs page) |
| Accessibility requirements | Gestures and platform APIs (share, permissions, notifications) |
| Error handling principles | Haptics availability, pointer vs touch |

**Rule of thumb.** Users should recognise the product instantly, but not have to relearn how to go back, share or pay on each platform.

## 15.9 Cross-platform comparison matrix

| Concept | iOS | Android | Web | Windows/macOS |
|---|---|---|---|---|
| Primary nav | Tab bar | Nav bar / rail / drawer | Top nav / sidebar | Navigation view / sidebar |
| Back | Nav bar back, swipe | System back / predictive back | Browser back, in-app | Title bar back, Alt+Left |
| Context menu | Long press, swipe | Long press | Right click | Right click |
| Transient feedback | HUD / toast-ish | Snackbar | Toast / inline | InfoBar / inline |
| Destructive confirm | Action sheet | Alert dialog | Modal / undo | Dialog |
| Share | Share sheet | Share sheet | Web Share API / copy link | System share |
| Date input | Wheel/menu/calendar | Date picker dialog | Native date / calendar | Calendar flyout |
| Text scaling | Dynamic Type | font scale (sp) | Browser zoom | System text size |
| Dark mode | System appearance | System theme | prefers-color-scheme | System setting |
| Haptics | Yes | Yes | Limited (Vibration API) | N/A |

**Status.** [Convention]/[Recommendation]; exact native APIs change per version and must be checked against current platform docs.

## 15.10 Testing matrix

- Small phone, large phone, tablet, desktop, ultra-wide.
- Light/dark, large text (200%), screen reader, keyboard only, reduced motion, high contrast.
- Slow network and offline.
- RTL and one long-language locale.
- Old supported OS versions.
- Real devices for touch, safe areas, haptics and performance.
