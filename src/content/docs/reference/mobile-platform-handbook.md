---
title: "Document 6 — Mobile Platform Design Handbook"
description: "A practical comparison of designing for iOS/iPadOS and Android (phone, tablet, foldable), with notes on where cross-platform products should stay consistent…"
sidebar:
  order: 6
---

A practical comparison of designing for iOS/iPadOS and Android (phone, tablet, foldable), with notes on where cross-platform products should stay consistent and where they must not.

Primary sources: Apple HIG (developer.apple.com/design/human-interface-guidelines), Material 3 (m3.material.io) and Android design (developer.android.com/design). Specific numbers cited below come from those sources where our extracts verified them; general convention is labelled [Convention].

---

## 1. Mental model

A mobile app is a guest in someone else's operating system. Users arrive with learned habits (back gestures, tab bars, share sheets, notification settings) and with platform-level accessibility settings already configured. Fighting the platform costs trust for no benefit. The documented consensus (Apple, Google, Microsoft) is **consistent intent, native form**: keep your product identity, content and information architecture; adapt controls, navigation containers, gestures and system integrations.

## 2. iOS / iPadOS

### Navigation
- **Tab bar** for 2–5 top-level destinations, icon + label, persistent. iPadOS often moves top-level navigation to a sidebar or split view.
- **Navigation bar** with title and a leading back button; large titles optional.
- **Modals**: sheets are the default presentation (detents: medium/large, grabber, swipe to dismiss); full-screen for immersive or blocking tasks; alerts for decisions.
- **Popovers** on iPad for contextual content that should not cover the whole screen.
- **Context menus** via long press, with previews.

### Interaction
- Touch first; edge-swipe back; pull to refresh where expected; long press for context; drag and drop on iPad; Apple Pencil and hover on iPad.
- Haptics are semantic and subtle.
- Standard gestures (three-finger undo, shake to undo) must not be redefined.

### Visual and type
- SF Pro and SF Symbols; Dynamic Type text styles (xSmall … AX5).
- Safe areas: notch/Dynamic Island, home indicator.
- Materials for translucency; respect reduced transparency and increased contrast.
- Light/dark/system appearance; avoid app-specific appearance switches.

### Accessibility
- VoiceOver: labels, hints, traits, rotor; groups.
- Dynamic Type, Reduce Motion, Reduce Transparency, Increase Contrast, Button Shapes, Bold Text, Voice Control, Switch Control, AssistiveTouch.
- Test with Accessibility Inspector and VoiceOver on a device.

### Platform integrations
- Share sheet, notifications (with authorization), widgets, Live Activities, Shortcuts, Sign in with Apple, Apple Pay, in-app purchase, files, handoff.

## 3. Android

### Navigation
- **Navigation bar** (compact, 3–5 destinations), **navigation rail** (medium), **navigation drawer** (expanded) per window size class.
- **Top app bar** for title and actions.
- **System back** is a first-class operation: back gesture/button, plus **predictive back** (preview of the destination before completing). Apps must handle back correctly and not intercept it unexpectedly.
- Dialogs, bottom sheets, full-screen dialogs for modes.

### Interaction
- Touch and long press; edge-to-edge is the platform norm (enforced for apps targeting recent SDK levels, Android 15+).
- FAB for primary create action on some screens; snackbar for transient feedback.
- Share via intents; app-to-app actions via the system.
- Gesture navigation + three-button navigation both exist; handle insets for both.

### Visual and type
- Material 3; dynamic colour (Material You) optional with a fixed fallback; Roboto by default; `sp` for scalable text.
- Adaptive layouts: compact/medium/expanded window size classes (roughly <600 dp, 600–839 dp, ≥840 dp; newer Material adds large and extra-large).
- Dark theme, elevation via tonal surfaces.

### Accessibility
- TalkBack: labels, roles, state descriptions, traversal order.
- Font scale and Display size, Magnification, Switch Access, Voice Access.
- Test with Accessibility Scanner and TalkBack.

### Platform integrations
- Runtime permissions with just-in-time requests (and a Settings deep link on denial).
- Notification channels and categories; POST_NOTIFICATIONS permission on newer versions.
- Widgets, shortcuts, intents, predictive back, photo picker, autofill.

## 4. Tablets and foldables

**iPadOS.** Split View, Slide Over, Stage Manager, external display; pointer and keyboard; drag and drop. Design for every size class; don't stretch the phone UI. Popovers rather than sheets when context should stay visible.

**Android tablets/foldables.** Resizable windows, split-screen, desktop windowing on large screens; hinge and posture; two-pane layouts; use the extra space for content, not giant versions of phone rows. Test posture changes mid-task.

## 5. Cross-platform matrix

| Concept | iOS | Android | Implication |
|---|---|---|---|
| Top-level nav | Tab bar / sidebar (iPad) | Navigation bar / rail / drawer | Same destinations, different container |
| Back | Leading nav-bar back, edge swipe | System back gesture/button, predictive back | Never override Android back with unexpected behaviour |
| Modal | Sheet (detents), alert, full screen | Dialog, bottom sheet, full-screen dialog | Same decision, platform-appropriate container |
| Context menu | Long press, secondary click (iPad) | Long press | Keep items identical |
| Transient message | Inline/HUD | Snackbar | Copy identical, presentation native |
| Destructive confirm | Action sheet/alert | Alert dialog | Same wording |
| Picker | Wheel/menu/sheet | Dialog/dropdown | Same options |
| Toggle | UISwitch | Material switch | Same semantics |
| Date | Wheel/calendar/menu | Date picker dialog | Same format conventions per locale |
| Share | Share sheet | Share sheet (intent) | |
| Permissions | Just-in-time, Settings app | Just-in-time, Settings deep link | Ask in context, explain benefit |
| Notifications | Authorization prompt; no channels | Runtime permission + channels | Different settings model |
| Keyboard | System keyboard, hardware keyboard support | IME, hardware support | Don't cover inputs |
| Haptics | Rich, semantic | Haptic feedback API | Supplement, never replace visuals |
| Dark mode | System appearance | System theme | Support both |
| Text scaling | Dynamic Type (up to AX5) | Font scale (sp) | Test extremes |
| Deep link | Universal links | App links | Same URLs where possible |

## 6. What to keep consistent vs adapt

| Keep consistent | Adapt |
|---|---|
| Brand, voice, content | Navigation container |
| Information architecture, labels | Back mechanism |
| Core flows and their sequence | Modal presentation |
| Data model and terminology | Native controls, type defaults |
| Accessibility requirements | Gestures and system APIs |
| Error principles and wording | Share, permissions, notifications |
| Iconography meaning (not style) | Haptics and motion details |

**Test.** A user switching from your iPhone app to your Android app should recognise everything and relearn nothing about *what* it does; only *how the platform does it* should differ.

## 7. Cross-platform strategy (brief)

- **Native** (Swift/Kotlin): best platform fidelity, two codebases.
- **Cross-platform framework** (React Native, Flutter, .NET MAUI): shared logic/UI with platform-specific components for key controls. Best when the product is similar across platforms.
- **Web/PWA**: one codebase, weakest system integration; best for content-heavy or admin-like products.

Whichever you choose, system-integrated moments (share, permissions, notifications, back, keyboard) are where fidelity matters most.

## 8. Testing matrix

- Small phone + large phone + tablet (or foldable) per platform.
- Light/dark; largest text size; screen reader; reduced motion; high contrast.
- Offline, slow network, low battery.
- RTL and a long-translation locale.
- Oldest supported OS version.
- Real devices for touch, haptics, camera, safe areas and performance.

## 9. Common mistakes

- Porting the iOS tab bar to Android (or a Material FAB to iOS) without reason.
- Breaking Android system back.
- Ignoring keyboard insets.
- Fixed heights that clip at large text sizes.
- Dark mode as an inversion.
- Permission prompts at first launch with no context.
- Haptics on every interaction.
- Assuming a tablet is a big phone.
- Testing only on one flagship device.
- Custom gestures that conflict with system gestures.
- Hardcoding status bar heights instead of using insets.
- Forgetting landscape and split-screen.
