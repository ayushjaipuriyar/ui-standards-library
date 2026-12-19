---
title: "Apple Human Interface Guidelines"
description: "Pages are JS-rendered; the structure was read from Apple's own Markdown alternates (<page>.md, advertised via <link rel=\"alternate\" type=\"text/markdown\">)."
---

- **Organisation:** Apple Inc.
- **Official hub:** https://developer.apple.com/design/human-interface-guidelines/
- **Status:** ◐ Structure mapped. Section-by-section rule extraction pending.
- **Platforms:** iOS, iPadOS, macOS, watchOS, tvOS, visionOS, games, iPhone Duo.

## Verification notes

Pages are JS-rendered; the structure was read from Apple's own Markdown alternates (`<page>.md`, advertised via `<link rel="alternate" type="text/markdown">`). Landing, Getting started, Foundations, Patterns, Components, Inputs and Technologies index pages were fetched. Leaf pages under Components were not checked. No per-page "updated" dates are visible; the landing page's "New and updated" section points to https://developer.apple.com/design/whats-new/.

## Documentation map

All slugs are relative to `https://developer.apple.com/design/human-interface-guidelines/`.

### Getting started (`/getting-started`)
- Design principles → `/design-principles`
- Designing for iOS → `/designing-for-ios`
- Designing for iPadOS → `/designing-for-ipados`
- Designing for macOS → `/designing-for-macos`
- Designing for tvOS → `/designing-for-tvos`
- Designing for visionOS → `/designing-for-visionos`
- Designing for watchOS → `/designing-for-watchos`
- Designing for games → `/designing-for-games`
- Designing for iPhone Duo → `/designing-for-iphone-duo`

### Foundations (`/foundations`)
Accessibility `/accessibility` · App icons `/app-icons` · Branding `/branding` · Color `/color` · Dark Mode `/dark-mode` · Icons `/icons` · Images `/images` · Immersive experiences `/immersive-experiences` · Inclusion `/inclusion` · Layout `/layout` · Materials `/materials` · Motion `/motion` · Privacy `/privacy` · Right to left `/right-to-left` · SF Symbols `/sf-symbols` · Spatial layout `/spatial-layout` · Typography `/typography` · Writing `/writing`

### Patterns (`/patterns`)
Charting data `/charting-data` · Collaboration and sharing `/collaboration-and-sharing` · Drag and drop `/drag-and-drop` · Entering data `/entering-data` · Feedback `/feedback` · File management `/file-management` · Going full screen `/going-full-screen` · Launching `/launching` · Live-viewing apps `/live-viewing-apps` · Loading `/loading` · Managing accounts `/managing-accounts` · Managing notifications `/managing-notifications` · Modality `/modality` · Multitasking `/multitasking` · Offering help `/offering-help` · Onboarding `/onboarding` · Playing audio `/playing-audio` · Playing haptics `/playing-haptics` · Playing video `/playing-video` · Printing `/printing` · Ratings and reviews `/ratings-and-reviews` · Searching `/searching` · Settings `/settings` · Undo and redo `/undo-and-redo` · Workouts `/workouts`

### Components (`/components`)
Eight groups, each with its own index page:
- Content `/content`
- Layout and organization `/layout-and-organization`
- Menus and actions `/menus-and-actions`
- Navigation and search `/navigation-and-search`
- Presentation `/presentation`
- Selection and input `/selection-and-input`
- Status `/status`
- System experiences `/system-experiences`

### Inputs (`/inputs`)
Action button `/action-button` · Apple Pencil and Scribble `/apple-pencil-and-scribble` · Camera Control `/camera-control` · Digital Crown `/digital-crown` · Eyes `/eyes` · Focus and selection `/focus-and-selection` · Game controls `/game-controls` · Gestures `/gestures` · Gyroscope and accelerometer `/gyro-and-accelerometer` · Keyboards `/keyboards` · Nearby interactions `/nearby-interactions` · Pointing devices `/pointing-devices` · Remotes `/remotes`

### Technologies (`/technologies`)
AirPlay · Always On · App Clips · Apple In-App Purchase · Apple Pay · Augmented reality · CareKit · CarPlay · Game Center · Generative AI · HealthKit · HomeKit · iCloud · ID Verifier · iMessage apps and stickers · Live Photos · Mac Catalyst · Machine learning · Maps · NFC · Photo editing · ResearchKit · SharePlay · ShazamKit · Sign in with Apple · Siri · Tap to Pay on iPhone · VoiceOver · Wallet (each at `/<slug>`)

## Extracted guidance

Labels: [standard] = Apple states a requirement or strong must/should; [recommendation] = softer best practice. URLs are on developer.apple.com.

### Accessibility https://developer.apple.com/design/human-interface-guidelines/accessibility
- [standard] Support text enlargement to at least 200% via Dynamic Type (iOS minimum text 11 pt).
- [standard] Meet WCAG AA contrast: 4.5:1 below 18 pt, 3:1 at 18 pt or bold, in light and dark.
- [standard] Meet minimum control sizes (iOS 28×28 pt) and add padding between controls.
- [standard] Never convey information with colour alone; add shapes, icons or labels.
- [recommendation] Honour Reduce Motion by replacing axis transitions with fades (fast or blinking motion can cause dizziness or epileptic episodes).

### Color https://developer.apple.com/design/human-interface-guidelines/color
- [standard] Don't rely solely on colour to differentiate objects, interactivity or essential information.
- [recommendation] Avoid using the same colour to mean different things.
- [recommendation] Provide light, dark and increased-contrast variants for every custom colour.
- [standard] Don't hard-code system colour values; use semantic colours through APIs.

### Dark Mode https://developer.apple.com/design/human-interface-guidelines/dark-mode
- [standard] Avoid app-specific appearance settings (people would adjust two settings, or think the app is broken).
- [standard] Ensure the app looks good in both appearances, including Auto.
- [standard] Keep contrast at least 4.5:1; strive for 7:1, especially for small text.

### Layout https://developer.apple.com/design/human-interface-guidelines/layout
- [standard] Order content by importance from top to leading edge, matching reading order.
- [standard] Respect safe areas, margins and guides so hardware like the Dynamic Island doesn't obstruct content.
- [recommendation] Decide layout from size classes, not device type or orientation: they describe actual available space.
- [recommendation] Keep functionality constant as size classes change; vary only how much is visible.
- [recommendation] Use progressive disclosure to keep layouts clean.

### Typography https://developer.apple.com/design/human-interface-guidelines/typography
- [standard] Use readable sizes and avoid light weights, which are hard to see when small.
- [recommendation] Prefer built-in text styles (hierarchy plus automatic Dynamic Type).
- [recommendation] Minimise typefaces; mixing many obscures hierarchy and feels inconsistent.
- [standard] Make layout adapt to all font sizes; keep truncation to a minimum.

### Motion https://developer.apple.com/design/human-interface-guidelines/motion
- [recommendation] Add motion purposefully; gratuitous animation distracts or discomforts people.
- [standard] Make motion optional; never use it as the only way to communicate information.
- [recommendation] Keep feedback animations brief and precise; skip motion on frequent interactions.
- [standard] Let people cancel motion; don't make them wait for an animation.

### Writing https://developer.apple.com/design/human-interface-guidelines/writing
- [recommendation] Be clear: cut every word that doesn't need to be there.
- [recommendation] Use active voice and verb labels ("Send" beats "Let's do it!").
- [recommendation] Put error messages near the problem, without blame, saying how to fix it ("Choose a password with at least 8 characters").
- [recommendation] Write for everyone: plain language, no jargon or gendered terms.

### Inclusion https://developer.apple.com/design/human-interface-guidelines/inclusion
- [recommendation] Address people as you/your, not "the user".
- [recommendation] Replace technical terms and colloquialisms with plain language.
- [recommendation] Avoid unnecessary gender references; use nongendered glyphs.
- [recommendation] Avoid stereotypes and culture-specific assumptions.

### Privacy https://developer.apple.com/design/human-interface-guidelines/privacy
- [standard] Request access only to data you actually need, and only when a feature needs it.
- [standard] Ask at launch only when the app requires the resource to function.
- [recommendation] Write purpose strings as one clear active sentence ("The app records during the night to detect snoring sounds").
- [recommendation] Process data on device where possible.
- [standard] Store sensitive data in a keychain, never plain-text files; prefer passkeys.

### Right to left https://developer.apple.com/design/human-interface-guidelines/right-to-left
- [standard] Align paragraphs by their language, not current context; short text can follow context.
- [standard] Never reverse digits within a number (phone numbers, card numbers).
- [standard] Flip controls showing progress or fixed order; keep controls that point to a real onscreen direction.
- [recommendation] Don't flip photos, artwork, logos or universal marks.

### Materials https://developer.apple.com/design/human-interface-guidelines/materials
- [standard] Don't use Liquid Glass in the content layer; use standard materials there.
- [recommendation] Use Liquid Glass sparingly, only on important functional elements.
- [standard] Use clear Liquid Glass only over rich backgrounds; consider a 35% dark dimming layer over bright content.
- [recommendation] Use vibrant colours on top of materials for legibility.

### Feedback https://developer.apple.com/design/human-interface-guidelines/feedback
- [recommendation] Deliver feedback through multiple channels: colour, text, sound, haptics.
- [recommendation] Match delivery to significance: passive inline status; interrupting alerts only for critical information.
- [standard] Warn before unexpected, irreversible data loss, but not when loss is expected.
- [recommendation] Confirm completion only for significant actions; people assume success otherwise.

### Loading https://developer.apple.com/design/human-interface-guidelines/loading
- [standard] Show something as soon as possible; a blank screen reads as a problem.
- [recommendation] Let people keep doing other things while content loads.
- [recommendation] Use a determinate indicator when duration is known, indeterminate otherwise.
- [recommendation] If loading is long, show something interesting timed to the wait.

### Modality https://developer.apple.com/design/human-interface-guidelines/modality
- [recommendation] Present content modally only with a clear benefit: it removes context and demands dismissal.
- [standard] Always give an obvious way to dismiss, following platform conventions.
- [recommendation] Keep modal tasks simple, short and streamlined; avoid an app-within-an-app hierarchy.
- [standard] Confirm before closing if unsaved changes could be lost.

### Onboarding https://developer.apple.com/design/human-interface-guidelines/onboarding
- [recommendation] Make onboarding fast, fun and optional; teach through interaction (people retain more by doing).
- [recommendation] Prefer context-specific tips over one long flow.
- [recommendation] If a tutorial is skippable, don't show it again but keep it findable.
- [recommendation] Postpone nonessential setup and customisation; provide sensible defaults.

### Searching https://developer.apple.com/design/human-interface-guidelines/searching
- [recommendation] Give search a primary position if it matters (dedicated tab or toolbar field).
- [recommendation] Make content searchable from a single clearly identified location.
- [recommendation] Show the current scope clearly; offer recent searches and suggestions.
- [recommendation] Consider privacy before showing search history; let people clear it.

### Settings https://developer.apple.com/design/human-interface-guidelines/settings
- [recommendation] Provide defaults that serve most people and minimise the number of settings.
- [standard] Respect systemwide settings; don't duplicate global options in your own settings area.
- [recommendation] Keep task-specific options in the task's screen, not in Settings.
- [recommendation] Put general, infrequently changed settings in the settings area.

### Undo and redo https://developer.apple.com/design/human-interface-guidelines/undo-and-redo
- [recommendation] Help people predict the outcome; label menu items with the result ("Undo Typing").
- [standard] Show the result of each undo/redo (e.g. scroll to the restored paragraph).
- [recommendation] Let people undo multiple times; avoid arbitrary limits.
- [standard] On iOS, don't redefine the standard undo gestures (three-finger swipe, shake).

### Components (representative leaf pages)

Note: component group pages are not under `/components/<group>` for Markdown; they live at top level (e.g. `/content.md`), and leaf pages likewise (`/lists-and-tables.md`). `navigation-bars` is no longer a separate leaf; its guidance is folded into Toolbars.

#### Text views https://developer.apple.com/design/human-interface-guidelines/text-views
- [recommendation] Use a text view for long, editable or specially formatted text; use a label or text field for small amounts.
- [recommendation] Keep text legible: Dynamic Type and accessibility options such as bold text.
- [recommendation] Make useful text selectable (error messages, serial numbers, IP addresses).
- [standard] Text views can be any height and scroll when content exceeds the view; editable ones show a keyboard in iOS, iPadOS and visionOS.

#### Collections https://developer.apple.com/design/human-interface-guidelines/collections
- [recommendation] Use the standard row or grid layout; avoid custom layouts that confuse.
- [recommendation] Consider a table instead of a collection for text.
- [recommendation] Adequate padding around images keeps hover/focus effects visible and prevents overlap.
- [recommendation] Avoid dynamic layout changes while people are viewing, unless responding to an explicit action.

#### Toolbars https://developer.apple.com/design/human-interface-guidelines/toolbars
- [recommendation] Choose items deliberately; define what moves to overflow as the toolbar narrows. [standard] macOS and iPadOS add the overflow menu automatically; don't add one manually.
- [recommendation] Group items by function and frequency; aim for at most three groups.
- [recommendation] `.prominent` style for the key action (Done, Submit): one primary action, trailing side.
- [recommendation] Prefer system symbols without borders; custom items should have corner radii concentric with the bar.
- [recommendation] Concise title under 15 characters; never title a window with the app name.

#### Sidebars https://developer.apple.com/design/human-interface-guidelines/sidebars
- [recommendation] Extend visually rich content beneath the sidebar (background extension effect).
- [recommendation] Generally no more than two levels of hierarchy; deeper data → split view with a content list.
- [recommendation] Group hierarchy with disclosure controls when there is a lot of content.
- [recommendation] Let people hide the sidebar with known interactions, but don't hide it by default.
- [recommendation] On iOS and iPadOS, consider a tab bar first.

#### Alerts https://developer.apple.com/design/human-interface-guidelines/alerts
- [recommendation] Use alerts sparingly; not merely to provide information people can't act on.
- [recommendation] Avoid alerts for common, undoable actions (even destructive ones) and at app startup.
- [standard] An alert displays a title, optional informative text and up to three buttons (iOS, iPadOS, macOS, visionOS can add a text field).
- [recommendation] Put the most likely button on the trailing side of a row or top of a stack; Cancel on the leading side or bottom, always titled "Cancel".
- [recommendation] If there is a destructive action, include Cancel; use destructive style only when people didn't deliberately choose the action.

#### Text fields https://developer.apple.com/design/human-interface-guidelines/text-fields
- [recommendation] Text field for a small amount of information; text view for larger input.
- [recommendation] Show a hint (placeholder) AND a separate label: placeholder disappears once typing starts.
- [recommendation] Always use secure text fields for sensitive data such as passwords.
- [recommendation] Match field width to anticipated text; validate at the right moment (on field switch for email; before leaving for username or password).
- [recommendation] On iOS and iPadOS, show a Clear button at the trailing end.

#### Progress indicators https://developer.apple.com/design/human-interface-guidelines/progress-indicators
- [recommendation] Prefer a determinate indicator and be as accurate as possible about advancement (even out the pace).
- [recommendation] Keep indicators moving; if a process stalls, explain the problem.
- [recommendation] Switch indeterminate to determinate once duration is known, but never switch circular style to bar style.
- [recommendation] Let people halt processing when feasible; warn when halting loses progress.
- [standard] Determinate = known duration; indeterminate (activity indicator) = unquantifiable. On macOS, avoid labelling a spinner.

#### Widgets https://developer.apple.com/design/human-interface-guidelines/widgets
- [recommendation] Simple ideas tied to the app's main purpose; prefer dynamic information that changes through the day.
- [recommendation] Multiple sizes only when valuable; don't stretch a small widget's content; balance density.
- [recommendation] Text at 11 pt or larger, system font and text styles, SF Symbols; never rasterise text.
- [recommendation] Standard margins (16 pt for most widgets); content corner radius coordinated with the widget's.
- [recommendation] Deep-link interactions to the relevant location; keep interactivity glanceable.

### Component index

All at `https://developer.apple.com/design/human-interface-guidelines/<slug>`.

- **Content**: charts · image-views · text-views · web-views
- **Layout and organization**: boxes · collections · column-views · disclosure-controls · labels · lists-and-tables · lockups · outline-views · split-views · tab-views
- **Menus and actions**: activity-views · buttons · context-menus · dock-menus · edit-menus · home-screen-quick-actions · menus · ornaments · pop-up-buttons · pull-down-buttons · the-menu-bar · toolbars
- **Navigation and search**: path-controls · search-fields · sidebars · tab-bars · token-fields
- **Presentation**: action-sheets · alerts · page-controls · panels · popovers · scroll-views · sheets · windows
- **Selection and input**: color-wells · combo-boxes · digit-entry-views · image-wells · pickers · segmented-controls · sliders · steppers · text-fields · toggles · virtual-keyboards
- **Status**: activity-rings · gauges · progress-indicators · rating-indicators
- **System experiences**: app-shortcuts · complications · controls · live-activities · notifications · snippets · status-bars · top-shelf · watch-faces · widgets

### Component pages (extended pass)

Pages already covered above (text views, collections, toolbars, sidebars, alerts, text fields, progress indicators, widgets) are not repeated.

#### Lists and tables https://developer.apple.com/design/human-interface-guidelines/lists-and-tables
- [recommendation] Prefer text in lists/tables: rows are easiest to scan; use a collection for wildly sized items or many images.
- [recommendation] Let people edit (reorder, add, delete) when it makes sense.
- [standard] iOS/iPadOS: an info button only reveals a row's details; a disclosure indicator drills into subviews.

#### Split views https://developer.apple.com/design/human-interface-guidelines/split-views
- [recommendation] Persistently highlight the current selection in each pane that leads to the detail view.
- [recommendation] iOS: prefer split view in a regular, not compact, environment.
- [recommendation] macOS: reasonable min/max pane sizes; prefer the thin divider style.

#### Labels https://developer.apple.com/design/human-interface-guidelines/labels
- [recommendation] Label for small non-editable text; text field for editable; text view for large amounts.
- [recommendation] System fonts and label colours (label, secondary, tertiary, quaternary) convey relative importance.
- [recommendation] Make useful label text selectable (error messages, IP addresses).

#### Disclosure controls https://developer.apple.com/design/human-interface-guidelines/disclosure-controls
- [recommendation] Most-likely-used controls at the top; hide advanced functionality by default.
- [recommendation] At most one disclosure button per view, near the content it reveals.
- [recommendation] Descriptive label such as "Advanced Options".

#### Tab views https://developer.apple.com/design/human-interface-guidelines/tab-views
- [recommendation] For closely related content; controls in a pane affect only that pane.
- [recommendation] Noun or short noun phrase labels, title-style capitalisation.
- [recommendation] Avoid more than six tabs.

#### Buttons https://developer.apple.com/design/human-interface-guidelines/buttons
- [standard] Hit region at least 44×44 pt (60×60 pt in visionOS).
- [recommendation] One or two prominent buttons per view; distinguish the preferred option by style, not size.
- [standard] Never give a destructive button the primary role; always include a press state for custom buttons.

#### Menus https://developer.apple.com/design/human-interface-guidelines/menus
- [recommendation] Succinct labels (verb phrases for actions), title-style capitalisation, no articles.
- [recommendation] Dim unavailable items but keep the menu openable; ellipsis when more input is needed.
- [recommendation] Important/frequent items first, logical groups with separators, short menus.

#### Context menus https://developer.apple.com/design/human-interface-guidelines/context-menus
- [recommendation] Only relevant, frequent commands; short menus.
- [recommendation] Hide unavailable items rather than dimming them.
- [recommendation] Always also expose context-menu items in the main interface; submenus at most one level.

#### Tab bars https://developer.apple.com/design/human-interface-guidelines/tab-bars
- [recommendation] For navigation, not actions.
- [standard] Never disable or hide tab bar buttons, even when content is unavailable.
- [recommendation] Single-word labels; badges only for critical information; avoid overflow tabs.

#### Search fields https://developer.apple.com/design/human-interface-guidelines/search-fields
- [recommendation] Placeholder text reinforces what can be searched.
- [recommendation] Start search immediately as people type when possible.
- [recommendation] Broad default scope, refine with a scope bar, most relevant results first; on iOS place search at the bottom if there is room.

#### Sheets https://developer.apple.com/design/human-interface-guidelines/sheets
- [standard] Only one sheet at a time from the main interface.
- [standard] Pair Done with Cancel or Back; never show Cancel, Done and Back together.
- [recommendation] Grabber in resizable sheets, swipe-to-dismiss, medium detent for progressive disclosure.

#### Popovers https://developer.apple.com/design/human-interface-guidelines/popovers
- [recommendation] Small amount of information or a few related tasks; one at a time, never cascading.
- [standard] Save work when a nonmodal popover closes automatically; discard only on explicit Cancel.
- [standard] Never use a popover for a warning; avoid popovers in compact views (use a sheet).

#### Windows https://developer.apple.com/design/human-interface-guidelines/windows
- [recommendation] Avoid custom window frames or controls; adapt fluidly to size.
- [recommendation] Don't open new windows by default; offer it when it aids multitasking.
- [recommendation] iPadOS: window controls must not overlap toolbar items. macOS: avoid critical information or actions in a bottom bar.

#### Pickers https://developer.apple.com/design/human-interface-guidelines/pickers
- [recommendation] Medium-to-long lists; pull-down button for short lists, list/table for very large ones.
- [recommendation] Predictable, logical value order.
- [recommendation] Keep the picker in context (below the field or in a popover); avoid switching views to show it.

#### Segmented controls https://developer.apple.com/design/human-interface-guidelines/segmented-controls
- [recommendation] Closely related choices affecting an object, state or view.
- [recommendation] ~5–7 segments in a wide interface, ~5 on iPhone; equal widths.
- [recommendation] Don't mix text and images, or actions and selection states; noun labels.

#### Sliders https://developer.apple.com/design/human-interface-guidelines/sliders
- [standard] Minimum on the leading side, maximum on the trailing side (bottom/top for vertical).
- [recommendation] Pair with a text field and stepper when exact values matter.
- [standard] iOS: don't use a slider to adjust audio volume (use a volume view).

#### Toggles https://developer.apple.com/design/human-interface-guidelines/toggles
- [recommendation] Only for two opposing values that affect state; clearly identify what it affects.
- [standard] Don't rely on colour alone to show state; make visual differences obvious.
- [recommendation] iOS: switch style only in a list row, otherwise a button that behaves like a toggle. macOS: radios for more than two mutually exclusive options.

#### Steppers https://developer.apple.com/design/human-interface-guidelines/steppers
- [recommendation] Make the affected value obvious; the stepper shows no value itself.
- [recommendation] Pair with a text field for large changes; macOS: Shift-click for bigger increments.

#### Rating indicators https://developer.apple.com/design/human-interface-guidelines/rating-indicators
- [standard] Never shows partial symbols; values round to complete symbols.
- [recommendation] Let people change rankings inline instead of navigating to an edit screen.
- [recommendation] If replacing the star, make the symbol's purpose clear.

#### Live Activities https://developer.apple.com/design/human-interface-guidelines/live-activities
- [recommendation] Only for tasks/events with a defined beginning and end, no longer than eight hours.
- [standard] No ads, promotions or sensitive information; show an innocuous summary instead.
- [recommendation] Update only on content change, alert only for essential updates, end immediately when the event ends.

#### Notifications https://developer.apple.com/design/human-interface-guidelines/notifications
- [recommendation] Concise and informative; don't send multiple notifications for the same thing.
- [standard] Avoid sensitive, personal or confidential information; don't repeat the app name or icon (the system adds them).
- [recommendation] Use an alert, not a notification, for errors; badges only for unread counts.

#### Charts https://developer.apple.com/design/human-interface-guidelines/charts
- [recommendation] Choose mark types by what you want to communicate; combine marks when it adds clarity.
- [recommendation] Never rely solely on colour to differentiate data; add shapes or patterns.
- [recommendation] Make every chart accessible (VoiceOver labels, Audio Graphs) and summarise its message in the title/subtitle.

#### Image views https://developer.apple.com/design/human-interface-guidelines/image-views
- [recommendation] Use when displaying an image is the primary purpose; a button for interactive images.
- [recommendation] Overlaid text needs contrast or a shadow/background.

#### Web views https://developer.apple.com/design/human-interface-guidelines/web-views
- [recommendation] Support forward/back navigation with controls when people visit multiple pages.
- [recommendation] Don't build a web browser in a web view; Safari is the primary browsing experience.

## What still needs doing

- Extract rules per Foundations and Patterns page (colour, typography, layout, motion, accessibility, privacy, writing).
- Enumerate leaf components and their guidance/variants.
- Record platform differences from each "Designing for …" page.
- Add direct quotes/paraphrases with links per finding, labelled [Recommendation].
