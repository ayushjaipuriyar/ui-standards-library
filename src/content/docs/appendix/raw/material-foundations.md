---
title: "Material 3 (m3.material.io) — Foundations and Styles, raw extraction"
description: "Source: m3.material.io content endpoint (/dsm/content/m3/2026-12-1712-20-16/<fileId>.json)."
---

:::caution[Unedited extraction]
This page was written by research agents directly from the source documentation. It is **unedited**: expect uneven depth, duplicated rules and extraction artefacts. The reviewed summaries live in **Organisations**.
:::

Source: m3.material.io content endpoint (`/_dsm/content/m3/2026-12-17_12-20-16/<fileId>.json`). Pages already covered in `../google-material.md` are skipped or only their uncovered tabs are captured. Labels: [standard] = Material states a requirement or specification; [recommendation] = stated best practice.

## Selection
https://m3.material.io/foundations/interaction/selection
- [standard] Selection is shown through changes to surface color or other visible elements; an entire component or just parts of it can be selected, and selection can be performed via tap, cursor, keyboard or voice.
- [standard] Selections are displayed using a check mark icon, a checkbox component, a change in surface color, or a combination.
- [standard] Components with an active indicator (navigation bar, drawer, rail, tabs) show selection there; only one item should be selected at a time in these.
- [standard] On touch devices, select items with long press or two-finger touch, or a selection shortcut if available (such as tapping the item's avatar); to select additional items, tap each.
- [standard] To exit selection mode, tap each selected item until unselected, or tap an action on the toolbar.
- [standard] To select multiple items at once, long press and drag across items; don't use this gesture if it is already used to pick up and move items, such as cards.
- [standard] On desktop, checkboxes are always visible when selection is the primary activity; when selection is secondary they show as a single checkbox on hover, or for all items once one item is selected.
- [standard] To make a selection, hover over an item to reveal its checkbox, then click it.

## Alt text
https://m3.material.io/foundations/content-design/alt-text
- [standard] Alt text is off-screen text used by screen readers; it also displays when an image fails to load, and should tell people what they need to know about the image.
- [standard] If removing the image loses no information, the image is decorative and needs neither alt text nor a caption; mark it decorative with a null alt attribute (`alt=""`) to hide it from screen readers.
- [recommendation] Describe the context and overall meaning of the image rather than its details (for example, the item for sale rather than the surroundings).
- [recommendation] Alt text can improve SEO, but its primary purpose should be making sites usable for all.
- [recommendation] The recommended length for alt text is 140 characters; overly long alt text may be cut off by screen readers.
- [standard] Don't start alt text with "image of" — screen readers already announce "image".
- [recommendation] Use adjacent text (body text, captions, headlines) to establish context and word choices for the alt text.
- [standard] Don't repeat the caption in alt text; the user would hear the same text twice.
- [recommendation] Be consistent in word choices between caption and alt text (don't mix "antique" and "vintage").
- [recommendation] The same image should have different alt text in different settings; use the app/article information and caption to decide what to emphasize.
- [recommendation] A caption should be useful to someone who can see the image as well as a screen reader user, supporting the image rather than duplicating it.
- [recommendation] Occasionally name the type of image (chart, infographic, map, graph, screenshot, headshot, diagram).
- [recommendation] For charts, consider the core purpose and what information someone needs to use it; link to the source data when available; explain key takeaways in context rather than every data point.
- [recommendation] A general chart alt-text formula: "Summary of [data type] + [reason for showing the chart]".
- [recommendation] To avoid bias in charts with many possible takeaways, highlight opportunities for exploration (such as a link to the source data), emphasize key points, or state that there isn't a single takeaway.
- [recommendation] Consider interactive charts instead of static images for complex analysis visualizations; a tooltip can show detail for specific data points.
- [standard] Animated information that isn't elsewhere on screen is informative and needs alt text; long-form video uses video description instead.
- [recommendation] Alt text for informative GIFs or motion assets should highlight the important points — think of the heading or title you would give it.

## Global writing
https://m3.material.io/foundations/content-design/global-writing
- [recommendation] Use global examples and explain local references; references to local places, holidays and companies won't make sense to global audiences. If a global example doesn't fit, explain the reference in the message description so a translator can substitute a locale-specific one (locations, names, currencies, temperatures, date formats, internet/cable providers).
- [recommendation] Use short, simple sentences; break text into shorter sentences, bullets, or sections with headings. Other languages average 1.5 times longer than English, so short English text may become long when translated.
- [recommendation] Avoid abbreviations; spell things out whenever possible. Common time abbreviations are acceptable.
- [recommendation] Clarify pronouns ("it" is tricky for translators, especially with gendered nouns) by repeating or clarifying the noun in a message description.
- [standard] Don't start a sentence with "this" or "that" unless immediately followed by the noun.
- [recommendation] Avoid idiomatic, colloquial and polite expressions; if used, clarify purpose and context for the translator.
- [recommendation] Avoid polite expressions such as "Please", "Sorry" and "Thank you", especially in error messages; "please" may be used when asking the user to do something inconvenient.
- [recommendation] Reduce technical jargon; keep descriptions simple and sometimes literal to avoid translation confusion.
- [recommendation] Avoid using two meanings of an ambiguous word ("traffic", "filter", "change") in the same string; provide context in the message description when a word could confuse.

## Building for all
https://m3.material.io/foundations/building-for-all
- [recommendation] Prioritize engaging with people of varied backgrounds and experiences, and treat building with everyone as an ongoing process.
- [recommendation] Validate assumptions and discover new opportunities by conducting market research with a broad range of people.
- [recommendation] Consider: who else can benefit from the product, what their needs are, whether overlooked communities are included in ongoing testing, how community members and experts are engaged early and often, how their feedback shapes feature priorities, functionality and messaging, what harms result from excluding overlooked communities, and how to mitigate ML/AI bias.

## Writing and text
https://m3.material.io/foundations/writing/best-practices
(The Best practices tab is already in ../google-material.md; the following are the Text truncation and Text resizing tabs.)
- [standard] Information should always be available to readers, even if text is truncated or wrapped.
- [standard] Content, understandability, and functionality must not be lost when users modify their type settings; exceptions may exist for non-Latin alphabet languages.
- [recommendation] Text should be wrapped when it's critical to understandability, or when there's space in the component.
- [recommendation] Some components can extend vertically or horizontally to hold more text.
- [standard] Truncated text can be replaced with an ellipsis if the text is available through a tooltip or link.
- [standard] Links can be used when they're contained in the truncated text, and when the link displays what's been truncated.
- [standard] If there's an ellipsis but no way to show the truncated text, it is not accessible.
- [standard] UIs should support a minimum text increase of 200%.
- [standard] Most components behave the same when text is resized: text and line height scale up proportionally, padding remains 1x the default, and spacing between elements remains 1x the default.
- [recommendation] When text resizing isn't controlled by the device OS, offer multipliers such as 1.5x or 2x; multipliers may produce decimals but are more feasible to implement.
- [standard] To calculate a font's size using multipliers, take the default font size (density = 0) and multiply by the scale value.
- [standard] Components that don't include text (progress indicators, checkboxes, radio buttons) aren't affected by text resizing.
- [recommendation] Avoid common text resizing issues by increasing container size, reflowing layout, enabling scrolling, and adding tooltips.
- [recommendation] Increase container size to prevent text from overlapping, clipping or truncating, and consider how text reflows so the eye can follow one line to the next.
- [recommendation] Reflow the layout, especially when components grow very long: stack components rather than keeping them fixed side-by-side.
- [recommendation] Enable content to scroll when enlarged text doesn't fit; vertical scrolling is preferable to horizontal, and users should only be asked to scroll in one direction.
- [recommendation] Use touch & hold tooltips to show enlarged labels where space is strict (top app bar, navigation bar, navigation rail, tabs fixed at the top); the component text stays at 1x while the tooltip shows the scaled text.

## Notifications
https://m3.material.io/foundations/content-design/notifications
- [recommendation] Notifications should be about the user, not the product; precise, timely, actionable, contextual and relevant; give easy controls to opt out; and not be used for unsolicited ads.
- [recommendation] Put the most important information at the beginning and make it easy to understand; people skim in an F shape, so move critical information to the front of sentences where it won't be overlooked or truncated.
- [recommendation] If prompting someone to act, make it clear: CTAs should be concise, specific and actionable, and add what motivates people when known.
- [recommendation] Make notifications relevant and personal: consider user segments, in-app behaviour and personalized information rather than sending the same message to everyone.
- [recommendation] Avoid dynamic text (engineering-inserted words that change by user or context) because it often breaks character limits, especially translated headlines; if used in a headline, pair it with no more than one additional word and have a backup notification that fits.
- [recommendation] Stay within suggested character counts: title < 29 characters, collapsed body < 40, expanded body < 80 (start from the collapsed body and add), 1–2 buttons of 1–2 words each.
- [recommendation] Use SMS for important or urgent communication only; keep to < 160 characters for Latin languages and < 134 for non-Latin to avoid multi-part messages and extra cost, and tell translators the limits.
- [recommendation] Use emoji sparingly; many don't translate or are not universally understood, face and hand-gesture emoji perform better, and don't use emoji to accentuate bad news.
- [recommendation] Don't overdo delight: what seems funny or cute may not come across that way; be useful and prefer delicately added, tested polish.
- [standard] Use the days of the week, not "today", "tomorrow" or "tonight", because about 20% of users don't see notifications the day they're sent; exception when a notification auto-dismisses at a specific timestamp.
- [recommendation] Notifications or emails tied to onboarding shouldn't trigger during onboarding.
- [standard] Don't name the product again: the app's name or logo is already included in a notification's design.
- [recommendation] Give users a way to opt out of notifications in context, and make clear what benefit they gain or lose from opting in or out.

## Style guide
https://m3.material.io/foundations/content-design/style-guide
- [recommendation] Emphasize the results of the user's potential action in neutral, direct language; avoid cautions or warnings that sound alarming, intimidating or condescending.
- [recommendation] Use specific titles and headings that clearly describe a topic, so skimming users avoid mistakes and unintentional actions.
- [standard] Use sentence-style capitalization unless otherwise specified: only the first letter of the first word in a sentence or phrase, for all text including titles, headings, labels, menu items, navigation components, app bars and buttons. Products and branded terms may also be capitalized.
- [recommendation] Spell out words whenever possible and skip Latin abbreviations in UI text such as e.g. or etc.; use "for example" or "and more" instead.
- [recommendation] Use second-person pronouns ("you", "your") so the UI speaks to the user about their actions.
- [recommendation] Don't combine first and second person ("me"/"my" with "you"/"your") in the same context.
- [recommendation] Use caution with "I" and "we"; focus on the user's point of view. Legal texts may merit the first person ("I agree to the terms of service").
- [recommendation] Avoid periods and unnecessary punctuation to help readers scan; skip periods for labels, tooltip text, bulleted lists, dialog body text and hyperlinked text, but use them for multiple sentences and long or complex sentences when it suits the context.
- [recommendation] Use contractions to make text easier to understand and scan, though "do not" can give more emphasis than "don't" when caution is needed.
- [standard] Use the serial (Oxford) comma, except before an ampersand; always place commas inside quotation marks.
- [standard] Use commas for numbers over 1,000; don't use commas for street addresses, radio frequencies or years; for numbers over 1 million, comma use depends on context.
- [standard] For headings on lists of items, do not use colons; for lists within body text, use a colon.
- [recommendation] Use exclamation points sparingly, as they can come across as shouting or overly friendly.
- [recommendation] Use ellipses sparingly, to indicate an action in progress or incomplete text; don't add a space before ellipses; omit them from menu items or buttons that open a dialog or start a process.
- [recommendation] Use parentheses to define acronyms or jargon or to reference a source, not for side notes or afterthoughts.
- [recommendation] "&" may replace "and" in headlines, column headers, table headers, navigation labels and buttons; spell out "and" in sentences and paragraphs, before the final item in a 3+ item list, and in email subject lines.
- [recommendation] Use dashes with caution; em dashes are best avoided in UX writing, and an en dash without spaces indicates a range (9 AM–Noon).
- [standard] Never use spaces surrounding hyphens.
- [standard] Hyphenate multi-word adjective phrases (case-by-case basis); proper nouns and common, easily understood phrases don't need it (cell phone number).
- [standard] Hyphenate a noun phrase containing a verb followed by an adverb (sign-off, drive-through) or an adjective phrase functioning as a noun (higher-up, jack-of-all-trades); long or complicated noun phrases are always hyphenated.
- [standard] Don't hyphenate verb phrases (check in to the room).
- [recommendation] Use italics sparingly; use bold weight to emphasize text.
- [standard] Don't use caps blocks; they're not accessible.

## Design tokens
https://m3.material.io/foundations/design-tokens/overview
(The Overview tab is already in ../google-material.md; extra rules from the page and the How to use tokens tab.)
- [standard] Token names are separated by periods and proceed from the most general ("md") to the most specific ("on-secondary"): system name, then class abbreviation ("ref", "sys", "comp"), then descriptive words for the role.
- [standard] Reference tokens point to a static value (hex code, font size) or another reference token, and don't change based on context; they start with `ref`.
- [standard] System tokens define the purpose a reference token serves in the UI and are where theming occurs (light/dark); they start with `sys`.
- [recommendation] Whenever possible, system tokens should point to reference tokens rather than static values.
- [standard] Component tokens represent the elements that compose a component and start with `comp`.
- [recommendation] Whenever possible, component tokens should point to a system or reference token, not contain hardcoded values such as hex codes.
- [recommendation] Whenever a design choice applies to multiple components of similar intent, a token should be used.
- [standard] Tokens can point to different values depending on contexts (device form factor, dark theme, dense layouts, RTL); a context acts like a tag that overrides the default value.
- [recommendation] Use tokens for design and implementation so style updates propagate consistently and designers and engineers share one language.
- [recommendation] Tokens are most helpful when building or updating a product, when the design system spans a suite of products or platforms, when styles must be maintained or updated later, or when using Material features such as dynamic color.
- [recommendation] Tokens are less helpful for an existing app on hardcoded values unlikely to change in the next year or two, or a product without a design system.

## Usability
https://m3.material.io/foundations/usability/overview
(The Overview tab's first four bullets are in ../google-material.md; the page adds the following, including the Applying M3 Expressive tab.)
- [recommendation] Leverage expressive design tactics (containment, size, shape, color, typography) to guide users and emphasize key actions.
- [recommendation] Use eye-catching primary and secondary colors to create hierarchy and emphasize key actions; prefer contrasting colors over similar ones (for example purple and green), and always follow basic accessibility guidelines.
- [recommendation] Group related elements in subtle containers, breaking content into manageable sections using containment, spacing and headings.
- [recommendation] Use motion to emphasize key moments or unique experiences, but sparingly since it can distract.
- [recommendation] Use shape to add emphasis and delight, guide focus, differentiate containers/buttons/animations, signal interaction and set emotional tone; every shape in the 35-shape library can morph into another.
- [recommendation] Use shape morph to communicate interaction states (selected, tap, swipe, scroll, release, long press) and emphasize actions in progress.
- [recommendation] Size and scale show importance: the most important action or main CTA should be the largest element; larger key actions improve efficiency, satisfaction, errors and learnability.
- [recommendation] Use typography to separate hierarchies: the largest, most legible text can signal a primary action, smaller text secondary or tertiary actions, and group similar content with the same font style.
- [recommendation] Identify primary, secondary and tertiary goals, and give primary goals the strongest emphasis while keeping other goals discoverable.
- [recommendation] To guide people to the primary goal: create a strong visual hierarchy, simplify to one primary task per page, make core actions recognizable and reachable (large buttons for frequent actions), keep the experience harmonious, and don't stack too many expressive tactics at once.
- [recommendation] Test, iterate and gather feedback early and often from a range of users and contexts to validate choices and minimize errors.
- [recommendation] Use clear scale and placement: avoid crowding the screen with too many large or equally prominent elements so scale and placement create a clear focal point.
- [recommendation] Reinforce with consistent color roles: use different roles for actions and data to make it simple to identify what can be done.
- [recommendation] Create calm, balanced layouts with uniform shapes and sizes, space between shapes and data for comparison, and a gentle visual rhythm by aligning elements in a consistent flow.

## Design for desktop
https://m3.material.io/foundations/desktop/overview
(The Overview tab is already in ../google-material.md; the following adds its principles and the Layout, Components and Interaction tabs.)
- [recommendation] Adapt to desktop from the start: design layout and information hierarchy in a flexible, modular way so it adapts from mobile to larger screens.
- [recommendation] Use the expanded window to show more information in a denser layout rather than simply scaling elements to fill space.
- [recommendation] Refine motion: desktop transitions can be faster for small elements and short distances, but slow down or simplify when moving large elements across long distances.
- [recommendation] Support multitasking within an app as well as across apps, since people expect to work on more than one thing at a time.
- [recommendation] Balance efficiency with simplicity: shorten task flows, but keep layouts clear to avoid overwhelming people with information.
- [recommendation] Support pointer and keyboard interactions, since people frequently switch between touch, pointer and physical keyboard on desktop.
- [standard] Desktop apps typically open at medium or large breakpoints and can expand to extra-large; the quality bar is higher because of the larger window sizes and expected information density.
- [recommendation] Use multi-column or multi-pane layouts at medium, large and extra-large breakpoints to show more content at once.
- [recommendation] Start with Material canonical layouts to adapt mobile layouts to desktop: feed (long scrolling pages), list-detail (selecting and opening an item), supporting pane (additional tools or supporting information).
- [recommendation] At extra-large breakpoints, consider expanding the navigation rail by default to improve label readability.
- [recommendation] Replace bottom sheets with context menus, side sheets or dialogs on desktop.
- [recommendation] Use right-click context menus when replacing bottom sheets triggered by press-and-hold or overflow actions on mobile.
- [recommendation] Use a side sheet with no scrim to show complex tools or configuration panels without obstructing the main content.
- [recommendation] Use a dialog when replacing modal bottom sheets that require a decision.
- [recommendation] For carousels, display direct targets on hover for cursor and keyboard control; only hero carousels have built-in next/previous actions, and if these buttons are added to other carousels they should appear on hover or focus.
- [recommendation] Consider adding a Show all button near the carousel, and pagination dots on hero and full-screen carousels for quicker navigation.
- [standard] Desktop carousels must keep a single-pointer alternative: the mouse wheel scrolls vertical hero carousels, Shift+wheel scrolls horizontal carousels, and touchpads use a two-finger swipe.
- [recommendation] Provide single-click controls, keyboard shortcuts, and clear hover and focus states across inputs.
- [recommendation] During drag and drop, apply the dragged state and elevation at start, make the dragged item translucent so drop targets show through, and highlight valid drop targets with a border or insertion point.
- [standard] All drag-and-drop actions should include a single-click alternative, such as a + icon button that opens an upload menu.
- [standard] Show a prohibitive cursor over invalid drop targets, and return a dropped item to its original location or visually dissolve it when the action can't complete.
- [standard] Pointer dragging should be instantaneous, unlike touch interactions that often require a long press.
- [standard] Support zooming and panning across pointer, keyboard and touch inputs.
- [recommendation] Provide multiple ways to zoom: scroll-to-zoom on zoom-first content, Control or Cmd + scroll on pan-first content, dedicated + and − icon buttons for single-pointer control, and two-finger pinch on touchpads.
- [recommendation] For zoom-first content, allow panning by click-dragging once zoomed in; for pan-first content, allow vertical scroll, Shift + horizontal scroll, or two-finger touchpad swipe.
- [recommendation] Hide secondary actions and reveal them only when needed to save space and reduce visual complexity.
- [standard] Context menus should open with a secondary click, a long press, or an overflow icon button.
- [standard] Secondary actions can appear on hover, but hover must not be the only way to access them.
- [standard] Desktop multi-select: Control/Cmd + click for one-by-one, Shift + click for a range, click + drag for a group, Control/Cmd + A for all.
- [standard] For refresh, support Control + R (Cmd + R on Mac) and include a dedicated button so non-touch pointer and assistive-technology users can refresh with one click.

## Design for watches
https://m3.material.io/foundations/watches/overview
- [recommendation] Tailor layouts for different screen sizes with adaptive design, design for short interactions to conserve battery, focus on one or two tasks at a time rather than a full app experience, and test designs in situations involving movement to ensure they're usable at a glance.
- [recommendation] Consider how to update app content based on context such as time, place and activity, since watches are always with people.
- [recommendation] Design for slow connections and offline use, such as exercising and commuting.
- [recommendation] Consider how watch and phone experiences can be consistent and complement the strengths of each device.
- [recommendation] For always-on displays, limit the number of illuminated pixels since ambient content stays on screen for long periods; they're especially helpful for ongoing experiences like a timer or workout.
- [recommendation] Use numeral text styles for a few digits at a time; they can take more expressive properties at large display sizes without localization accommodations.
- [recommendation] Use arc text for text following a curved path on a round screen (page titles, confirmation overlays, a call to action); it optimizes character spacing along the top or bottom curve.
- [standard] Watches are designed with a black background, rather than the tinted background phones use.
- [standard] Wear OS color tokens are tailored for dark themes in low-light environments and light themes in daylight environments.
- [recommendation] Use primary dim to highlight important elements and tertiary for standout feedback such as tap responses.
- [recommendation] When the main action isn't clear, use tertiary and primary for main actions and secondary container for complementary actions.
- [recommendation] Use secondary and primary container to show two equally important options or containers while maintaining contrast.
- [recommendation] Use transitions to give intuitive feedback showing how an app works, such as standard patterns for changes in state or hierarchy.
- [recommendation] Use system-defined haptic patterns and tokens when available, synchronize haptics with UI motion and sound, use stronger haptics for key interactions (such as payment confirmation) and subtler haptics for precision interactions (such as scrolling a list).
- [standard] In watch layouts, show the time on most app screens, use edge-hugging buttons for round screens, and show an indicator when more content is available on scrolling apps.
- [standard] Tiles are designed for glanceability, have a fixed screen height and don't scroll; use them for timely updates or frequent tasks.
- [recommendation] For adaptive layout on Wear OS: design for the smallest common screen first, define margins and padding as percentages rather than fixed pixels, add value on larger screens, and test all font sizes including accessibility settings such as bold text.

## Design for immersive XR
https://m3.material.io/foundations/xr/design/overview
- [recommendation] Use depth and expanded space to create believable environments, map interactions (gaze, gestures) to real-world expectations, group UI on floating spatial panels, design for comfort to minimize motion sickness and strain, and provide feedback through spatial audio, haptics and visual cues.
- [recommendation] Use familiar Material patterns so people navigate spatial apps confidently; place content in the center of the field of view and design for seated, standing and reclined positions; use elevation and 3D models to add volume and spatial understanding.
- [recommendation] Design XR apps to work with system-level assistive technologies (screen readers, voice commands, text resizing), provide large target sizes, support multimodal inputs, and ensure text is legible against any background.
- [recommendation] Gestures should be easy to learn, follow familiar patterns (press, pinch, swipe), and be comfortable to repeat.
- [standard] Support one-handed interactions for essential actions; don't require large, repetitive arm movements that cause fatigue.
- [standard] People should be able to open a navigation menu anywhere, anytime; Android XR's system menu includes back, launcher and recents.
- [recommendation] Support flexible multimodal inputs: hand and eye tracking, voice, keyboard and mouse, and controllers.
- [recommendation] Use hand tracking direct (touch, grab, push in arm's reach) or ray-based (a ray from the hand targets distant items, pinch selects); eye tracking enables gaze/dwell and hover on objects.
- [recommendation] Support voice for hands-free text entry and common commands, mouse and keyboard for precision and text-heavy work, and 6DoF controllers for gaming or complex 3D manipulation.
- [recommendation] To keep people comfortable in XR motion: use standard easing and long-duration motion tokens, maintain a stable horizon line, limit continuous motion (use teleportation or instant jump to switch locations), and use tunnel vision or vignetting to reduce the field of view while moving.
- [recommendation] Since virtual objects lack physical resistance, confirm interactions with visual, audio and sensory feedback: hover icons, focus indicators, ripples, text labels and elevation changes for state; spatial elevation or a highlight state for targeting; 3D-positioned sound emitters; and optional controller vibration.
- [standard] Spatial panels launch at 1024x720dp, 1.75 meters away, with 32dp rounded corners; there is no minimum panel size in full space and the maximum is 2560x1800dp.
- [standard] Stay within default movement limits to avoid system UI conflicts: minimum depth 0.75 meter, maximum depth 5 meters.
- [recommendation] Use orbiters for navigation UI that must stay accessible without obscuring the main content.
- [recommendation] Use Z-axis depth to create hierarchy, bring active elements forward, push background elements back, and layer UI physically (for example a scrim floating several centimeters behind a dialog).
- [standard] Avoid locking UI directly to a person's head view; use a lazy-follow behavior where UI gently drifts to catch up.
- [standard] Use standard surface tokens so panels handle contrast automatically: the system dims a bright passthrough background, and panels adapt to virtual-environment lighting.
- [recommendation] Design for system-level accessibility features such as TalkBack, voice to text, live captions, dwell control, magnification, and color inversion and correction.
- [standard] Use a minimum 14dp body font size and ensure high contrast between text and background.
- [recommendation] Use standard background color roles like surface container rather than custom colors so they dim automatically, and support light and dark themes.
- [standard] Actions should be achievable with one hand, voice, or eye control; don't require two-handed gestures.
- [recommendation] Design for seated, standing and reclined positions, and allow people to recenter and pull the UI closer.
- [standard] Interactive elements should have a 56x56dp or larger target, a 48x48dp or larger visual affordance, and a 4dp offset; don't overlap targets of different elements.
- [standard] Targets and icons should scale with their parent container or label text.

## Bidirectionality & RTL
https://m3.material.io/foundations/layout/bidirectionality-rtl
- [standard] Layouts should support both LTR and RTL languages through mirroring and other best practices, since over 2 billion people read RTL languages (Arabic, Hebrew, Farsi, Urdu).
- [standard] Material components support RTL (elements and tokens are named "leading"/"trailing"), but extra configuration may be needed for specific RTL situations.
- [standard] In RTL, text is usually right-aligned and elements flow right-to-left; reading starts at the top right.
- [standard] Not all elements mirror: graphs and charts maintain LTR directionality for Persian and Urdu.
- [standard] Pay attention to text entry, cursor position, punctuation, phone numbers and URLs, which commonly break in RTL rendering.
- [standard] Mirror directional UI icons such as back and forward in RTL, but in Hebrew, timelines and media controls on a page should retain LTR directionality.
- [standard] Linear progress indicators should move right-to-left for most RTL languages, except Hebrew where they remain LTR; circular representations of time stay the same.
- [standard] Media controls for video or audio players are always LTR.
- [standard] For RTL languages, time directionality remains LTR and clocks still turn clockwise; AM/PM symbols on 12-hour clocks should be placed to the left; clock icons, circular refresh icons, and clockwise arrow progress indicators shouldn't be mirrored.
- [standard] The list-detail, feed and supporting-pane canonical layouts are mirrored in RTL.
- [standard] Change badge position and alignment for RTL; mirror toolbar tool order; mirror app bar layout and flip appropriate icons such as arrows.
- [standard] The navigation rail sits on the leading edge (left LTR, right RTL); expanded navigation rails that open from the side are always on the leading edge.
- [standard] Text field leading and trailing icons change position based on LTR/RTL; an input chip's trailing icon aligns to the end side (right LTR, left RTL).
- [standard] RTL swipe gestures should mirror their LTR counterparts (for example, a delete icon revealed by swiping from the right in LTR should appear on the left in RTL); RTL predictive back should mirror LTR.

## Breakpoints
https://m3.material.io/foundations/layout/breakpoints/overview
- [standard] There are five breakpoints: compact (under 600dp), medium (600–839dp), expanded (840–1199dp), large (1200–1599dp), extra-large (1600dp+).
- [standard] Layouts typically transition from a single pane to two or three panes as window size increases; when moving across breakpoints, decide which elements to reveal, divide, resize, reposition or swap.
- [recommendation] Design for breakpoints instead of specific devices, because available window space is dynamic (multi-window, unfolding) and devices fall into different breakpoints by orientation.
- [standard] On Android, compact, medium and expanded breakpoints are also available for height, but since most layouts contain vertically scrolling content, layouts rarely need to adjust to available height.
- [standard] Each product view should have a layout for the breakpoints most appropriate for its platform and users.
- [standard] Recommended panes and components by breakpoint: compact = 1 pane, navigation bar or modal expanded navigation rail, simple or full-screen dialog, bottom sheet; medium = 1 (recommended) or 2 panes, navigation bar or modal expanded rail, simple dialog, menu; expanded/large = 1 or 2 (recommended) panes, modal or standard expanded rail, simple dialog, menu; extra-large = 1 to 3 (recommended) panes, modal or standard expanded rail, simple dialog, menu.
- [recommendation] Start by designing for one breakpoint, then adjust for the next size by asking: what should be revealed, how should the screen be divided, what should be resized, what should be repositioned, and what should be swapped.
- [recommendation] Divvy panes by breakpoint: compact and medium single pane works best; expanded and large two panes recommended; extra-large consider three panes. Two panes at medium are useful for low-density content with clear actions, but don't use two panes in medium layouts with high information density.
- [recommendation] Single-pane layouts can focus attention for one action or view (games, movies, video calls, creative apps).
- [recommendation] Resize cards, feeds, lists and panes as breakpoints increase; across all breakpoints, adjust margins and type styles to keep text between 40–60 characters per line.
- [recommendation] Reposition elements to use extra space and match changing ergonomics and input needs (for example, moving actions from the bottom of a compact window to the leading edge at medium and expanded); ensure navigation and interactive elements stay reachable.
- [recommendation] When swapping components across breakpoints, make sure they are functionally equivalent and the swap serves a functional and ergonomic purpose; don't swap a button for a chip, and be careful changing between list items and cards.
- [standard] Compact layouts (width under 600dp): use a navigation bar or modal expanded navigation rail, place navigation close to the edge where it's easier to reach, use a single pane, and use 16dp leading/trailing margins.
- [standard] Compact layouts must transition dynamically to medium or expanded when a foldable unfolds, a device rotates, a tablet exits split-screen, the product is resized in multi-window, or a free-form window is resized.
- [standard] Medium layouts (600–839dp): single-pane layouts use a navigation rail, two-pane layouts use a navigation bar; the rail can be hidden in secondary destinations if the primary destination is still reachable with back.
- [standard] Medium layouts: a single pane is recommended due to limited width; two panes are for lower-density content such as a settings screen, each pane taking 50% of window width (avoid custom widths; a drag handle can expand/collapse to 100%).
- [standard] Medium layouts have 24dp margins and a 24dp spacer between panes.
- [recommendation] On horizontal tablets and unfolded foldables, limit interactions in the top 25% of the screen (likely out of reach) and avoid essential interactive elements too close to the bottom edge (challenging for larger hands).
- [standard] Expanded layouts (840–1199dp): use a navigation rail, collapsed or expanded, and use tabs or other components directly in the pane for sorting, filtering or secondary navigation.
- [standard] Expanded layouts: two panes are often best, though one pane can work for visually or information-dense content such as video; in a fixed-and-flexible layout the fixed pane defaults to 360dp width; a split-pane layout uses two flexible panes and visually centers the spacer.
- [standard] Expanded layouts have 24dp leading/trailing margins and a 24dp spacer between panes.
- [standard] Large (1200–1599dp) and extra-large (1600dp+) layouts: use a navigation rail, collapsed or expanded depending on content; an expanded rail suits extra-large windows, and it can collapse when space is needed or on deeper pages.
- [standard] Large and extra-large: a two-pane layout is often best, though a single pane can work for dense content such as video; in a fixed-and-flexible layout the fixed pane defaults to 412dp; a split-pane spacer should be visually centered even with an expanded rail.
- [standard] The extra-large breakpoint supports a standard side sheet as a third pane; the navigation rail can remain visible, collapse or hide completely; don't use more than three panes.
- [standard] Large and extra-large layouts have 24dp leading/trailing margins and a 24dp spacer between panes.
- [standard] Large and extra-large layouts must transition dynamically to a smaller layout when the app goes split-screen, multi-window starts, or a free-form window is resized; pay attention to line length for readability.

## Canonical layout examples
https://m3.material.io/foundations/layout/canonical-examples/overview
- [recommendation] Use the canonical layout examples (feed, list-detail, supporting pane) as a starting point; each has configurations for compact, medium and expanded breakpoints.
- [recommendation] To create a custom layout, build on canonical layouts or layer scaffold elements; use the levitate adaptive strategy for layered, focused, task-oriented experiences (reviewing a basket, responding to comments, creating a calendar event).
- [recommendation] Use a feed layout (grid composition of cards/lists) for quick content browsing and discovery such as news, photos and social media; feeds support almost any size because grids adapt from single to multi-column.
- [recommendation] In feeds, use size and position to establish relationships among content, and let items reflow when available space changes (rotation, unfolding, multi-window); item order is determined by position.
- [standard] Feed across breakpoints: compact stacks vertically like a list of cards filling the pane width; medium can split across multiple columns with different widths; expanded, large and extra-large support multiple columns, and the number of columns should usually increase at expanded breakpoints.
- [recommendation] Use list-detail for quickly accessing details of an item from a long list (conversations + message, files + details, albums + tracks, settings + category, inbox + email).
- [standard] List-detail pane visibility: compact (0–599dp) = 1 pane; medium (600–839) = 1 (recommended) or 2 panes; expanded (840+), large and extra-large = 2 panes.
- [standard] List-detail behavior: in single-pane layouts, the back button appears only in the detail view; in two-pane layouts, the selected state appears only in the list view.
- [recommendation] In two-pane layouts, use explicit and implicit grouping to direct visual focus; at medium, use a bottom navigation bar or modal navigation rail to maximize horizontal space.
- [standard] List-detail transitions: with no selected item, single pane shows the list and two panes show placeholder detail content; in some cases such as multi-select, the most recently used pane should stay visible when switching to single pane.
- [standard] When switching single-to-two pane with a selected item, show both panes with the item's details; going two-to-single, the detail pane should typically show with an app bar, or the list with the item selected if the product supports selection without deep navigation; be consistent with whichever view was shown before.
- [standard] In most cases, state (including read/unread) should be saved when navigating between detail views.
- [recommendation] Use supporting pane when secondary content is only meaningful in relation to primary content; for parent-child content, use list-detail instead.
- [standard] Supporting pane placement by breakpoint: below the focus pane at compact or medium (flexible width); leading or trailing at expanded, fixed at 360dp.
- [recommendation] At compact and medium, the supporting pane should appear below the focus pane; a bottom sheet can keep focus on the primary pane while giving access to supporting information.
- [standard] At expanded breakpoints, the supporting pane should appear on the leading or trailing side of the focus pane.

## Scaffold
https://m3.material.io/foundations/layout/scaffold/overview
- [standard] The layout scaffold structures every piece of an adaptive layout into bars, rails and panes: bars frame the page for navigation, rails create perimeter space for navigation and toolbars, and panes hold primary content and adapt to breakpoints.
- [standard] Bars typically contain an app bar or bottom navigation bar and can span a single pane or the full window width.
- [standard] App bars sit at the top, provide a title and 1–2 essential actions (search, back); navigation bars let people switch between 3–5 primary views at compact or medium breakpoints.
- [standard] Bars are placed adjacent to safety regions, which contain system UI elements; the safety region shouldn't contain primary content.
- [standard] Rails fill the perimeter space around panes or float above them; on compact screens the top and bottom rail regions can hold toolbars, chat inputs, FABs and other primary controls; on larger screens the leading side rail commonly holds the navigation rail and the trailing side can hold supporting controls.
- [standard] In XR, rail components can become orbiters that float outside the visible content area.
- [standard] All layouts are made up of 1–3 visible panes; the number depends on the breakpoint and product type.
- [standard] Recommended pane totals: compact 1; medium 1 (2 possible); expanded 2 (1 possible); large 2 (1); extra-large 2 (1 or 3).
- [standard] Panes can be fixed (width doesn't change) or flexible (grows/shrinks with space); all layouts need at least one flexible pane.
- [standard] Panes can be permanent or temporary; temporary panes appear and are dismissed when necessary, affecting the layout and size of other panes.
- [standard] Single-pane layouts use one flexible pane that extends to fit the available width; they can be used at any breakpoint but are recommended for compact and medium.
- [standard] A split-pane layout keeps the spacer visually centered and is best for foldables and dynamic layouts.
- [standard] When a navigation rail or drawer is present in a split-pane layout, it only reduces the size of one pane; the other remains at 50% of the window width. With a navigation bar or no navigation, both panes span 50% by default.
- [standard] Fixed-and-flexible layouts are common at expanded, large and extra-large; the fixed pane is often temporary and used for side sheets or low-density lists, and panes can appear in whichever order best serves the content.
- [standard] Three-pane layouts: only extra-large supports a standard side sheet as a third pane; the expanded navigation rail can remain visible, become collapsed, or hide completely. Don't use more than three panes.
- [standard] Fixed panes at extra-large are recommended to be 412dp, but side sheets have a default maximum width of 400dp.
- [standard] Panes can be resized, expanded and collapsed with drag handles; in split-pane both flexible panes can be freely adjusted or snap to widths; in fixed-and-flexible the handle can fully collapse and expand the fixed pane, switching between one- and two-pane layouts.
- [standard] The drag handle should also toggle between layout sizes when selected, via tap, double tap or long press.
- [standard] At expanded, large and extra-large, two-pane layouts can snap to set widths: 360dp, 412dp, or split-pane with the spacer visually centered.
- [standard] Persistent pane resizing remembers a person's pane-width preference and is recommended for most resizable layouts; the width persists even after a breakpoint change.
- [standard] Temporary resizing doesn't remember preferences (used mainly in supporting-pane layouts); panes return to the default layout after the pane or product is closed and reopened.
- [standard] Multiple panes can be displayed co-planar (side by side), floating (small pane above larger panes), or docked (pinned to a window edge, like a bottom sheet).
- [standard] Persistent utilities like tool panels should be co-planar with primary content to stay accessible; temporary tasks such as dialogs should remain floating regardless of breakpoint.
- [standard] Floating panes can be customized to be dragged or resized; when adding controls that resize or move them, provide accessible controls.
- [standard] On large screens, floating panes are the default and the scrim behind them is optional.
- [recommendation] At medium and expanded, docked panes can adapt into floating or co-planar panes; on large screens, consider changing docked panes into co-planar panes.
- [standard] Pane layouts adapt using three strategies: show and hide, levitate (elevate above other content), and reflow (reorganize). Reflow lets a supporting pane move underneath the primary pane in vertical orientation, and panes can stack vertically when there isn't enough horizontal space.
- [standard] On XR, pane layouts can be presented in disconnected spatial panels, which must have clear containment to be easy to see on any background; implicit grouping can be used when a pane has an explicit container.
- [standard] Accessibility for co-planar panes: focus order should match the visual arrangement of panes on screen.
- [standard] Modal floating pane: elements behind it can't be interacted with; focus moves automatically to its first element and returns to the trigger when closed; if triggered automatically, focus still moves to it but on close goes to the next most logical element; it disappears when a person interacts with something behind it.
- [standard] Non-modal floating pane: other parts of the product can be interacted with; focus should be able to move to and from the pane; the pane should be in a logical reading order.
- [standard] Docked panes have the same focus requirements as modal and non-modal panes, and focus order should match the visual arrangement.

## Grids & spacing
https://m3.material.io/foundations/layout/grids-spacing/overview
- [standard] Material layouts are based on a grid that adapts across breakpoints; scaffold parts like rails and panes are positioned on it, and grid structure and spacing values add personality.
- [standard] As size increases, column count, column width and spacing change; column count may increase to show more content or controls.
- [recommendation] When building a layout, place bars and rails (regions closest to the screen edges) first, then populate the main region with panes.
- [standard] Rulers are recommended global alignment lines that create consistent focal points and keep content and components aligned.
- [standard] Bar and safety rulers reserve space for system UI like the status bar and gesture navigation, ensuring actionable content such as app bars isn't covered.
- [standard] The title ruler creates consistency for the screen title, aligning text, icons and other components in an app bar.
- [recommendation] Use content rulers to align and anchor key content: the first content ruler emphasizes major blocks (hero images, headlines, primary components), and secondary rulers determine where supplementary text or actions begin.
- [recommendation] Margin rulers have wiggle room: a narrower or wider margin can create or remove negative space or expressive moments; rulers can also make immersive experiences (a photo grid at full width while search uses wider margins).
- [recommendation] Use spacing to group content, direct attention and shape personality: denser layouts feel serious and focused, spacious layouts calm and open.
- [recommendation] Use spacing to visually tie related elements together and establish boundaries between unrelated items.
- [standard] Explicit grouping uses visual boundaries like outlines, dividers and shadows in an enclosed area; it can also indicate interactivity (list items between dividers, a card with image and caption).
- [standard] Implicit grouping uses close proximity and open space rather than lines and shadows (carousel items placed close together with space around the composition).
- [recommendation] Use rhythm (consistent spacing between related elements), similarity (same spacing and sizing; always align leading elements like thumbnails, avatars, icons), proximity (buttons close to the content they affect), and continuity (container, row or column) to distinguish and highlight elements.
- [recommendation] Give the most important content, tasks or actions visual prominence with generous spacing and the brightest surfaces; consistent placement builds recognizable focal points.
- [recommendation] Allow negative space to give form and meaning; framing important actions or content with generous spacing creates emphasis.
- [standard] The default target size should be at least 48x48 CSS pixels.
- [standard] People can change density as long as the density controls are accessible.
- [recommendation] Apply density thoughtfully; not every layout needs it, and some people may not benefit from increased density.
- [standard] Don't apply component scaling by default if it would result in a target below 48x48 CSS pixels.
- [standard] Density shouldn't automatically change across breakpoints or orientation unless a person changes it.
- [standard] The component density scale starts at 0 for default density and moves to negative numbers (-1, -2, -3) as space decreases; higher density is typically applied by decreasing top/bottom padding or overall height by 4dp.
- [standard] Center the grouped element within the component container, and don't change text size as the container scales.
- [recommendation] People should be able to opt in to dense layouts and components.
- [standard] To ensure density settings can be reverted, settings interactions must use default target sizes (48x48 CSS pixels); don't scale layouts below 48x48dp by default.
- [standard] Accessible targets should retain a minimum of 48x48dp even if the visual element (such as an icon) is smaller.
- [standard] dp (density-independent pixels) scale to uniform dimensions on any screen; 1dp equals one physical pixel at 160 screen density. Pixel density = screen width/height in pixels ÷ width/height in inches; dp = (width in pixels × 160) ÷ screen density.

## Inputs
https://m3.material.io/foundations/interaction/inputs
- [recommendation] Design for touch, keyboard and mouse interactions, and embrace multiple input methods and gestures within the app.
- [standard] When an external mouse is used, show a mouse cursor regardless of device type; on devices that don't specifically recognize mouse input, cursor input maps to touch input.
- [standard] A mouse click should demonstrate the same feedback as touch input (for example, a ripple for pressed state).
- [standard] The secondary button of an external input should activate a context menu with additional options for the clicked object.
- [standard] Enable visual changes on hover so people discover interactive objects; hovering with a cursor or stylus should also invoke tooltips when applicable.
- [standard] Cursor conventions: pointer by default, hand for links or linked images, resize arrows at the boundaries of resizable elements, I-beam over text.
- [standard] Editable text: single click places the cursor, double click selects a word, triple click selects a paragraph, single click deselects text and repositions the cursor.
- [standard] When selecting text with mouse, trackpad or stylus, highlight the selected area with a single color and don't show touch controls next to it.
- [standard] When interacting by touch, always show touch controls even if other inputs are connected; when using a mouse, trackpad or stylus, show the I-beam and context menu even on a touch device.
- [standard] Stylus cursors are usually unnecessary unless they communicate tool properties such as brush size or shape.
- [standard] Mouse wheel and two-finger trackpad gestures should scroll a list vertically, scroll horizontally, and pinch-to-zoom an element or page.
- [standard] With a physical keyboard connected, people should be able to perform any action the virtual keyboard provides, and more; a virtual keyboard should appear or hide in response to a physical keyboard's presence.
- [standard] Tab focus on interactive items must follow a logical order (on most pages, left to right, top to bottom), and the focused state includes a ring-like keyboard focus indicator.
- [standard] Enter should be enabled for common functions like sending a message; Spacebar (or media keys) should play and pause music or video; Escape should dismiss elements, remove focus, or clear selections.

## Designing
https://m3.material.io/foundations/designing/overview
(The Overview tab is already in ../google-material.md; the following covers the Color contrast, Structure, Flow and Elements tabs.)
- [standard] Disabled states do not need to meet contrast requirements.
- [standard] Some non-text elements, such as button containers, should meet 3:1 contrast between their container color and the background color.
- [standard] Elements clustered with others (such as a group of buttons) benefit from 3:1 contrast against the background so each can be distinguished; standalone prominent elements such as a FAB are already distinguishable and don't benefit from it.
- [recommendation] When placing components together in a cluster, use components that each achieve at least 3:1 contrast between themselves and the background.
- [recommendation] Use multiple visual and textual cues (color, shape, text, motion) to emphasize important information and make navigation easy.
- [recommendation] Provide visual feedback (labels, colors, icons) and touch feedback to show what is available.
- [recommendation] Keep clear task flows with minimal steps, easy-to-locate controls and clear labeling; implement focus control for frequently used tasks.
- [recommendation] Simplify a UI by using clearly visible elements, sufficient contrast and size, a clear hierarchy of importance, and key information discernible at a glance.
- [recommendation] To convey relative importance, place important actions at the top or bottom of the screen (reachable with shortcuts) and place related items of similar hierarchy next to each other.
- [standard] Designers should collaborate with developers on HTML order and on how screen readers interpret the design, because screen readers rely on the top-down HTML structure rather than CSS layout.
- [standard] For web, use the eight ARIA landmark roles (navigation, search, main, banner, complementary, contentinfo, region, form) to structure pages; there should be only one main, banner and contentinfo.
- [standard] Add clear, specific labels to landmark roles that appear multiple times (regions, navigation), and label all regions where a label enhances meaning; don't repeat the landmark role within a label.
- [standard] Identify headings based on content hierarchy, not visual styling; don't skip heading levels (no H2 to H4 without H3); map content to H1–H6 in sequential order; a single H1 for the page title is recommended.
- [recommendation] If headings don't correspond with meaningful titles, change the UI titles or add a label for assistive tech; heading levels come from information architecture, not visual prominence.
- [recommendation] For most platforms, make touch targets at least 48x48dp (about 9mm physically); the recommended touchscreen target size is 7–10mm, and larger targets may accommodate a larger spectrum of users (iOS recommends 44x44dp).
- [recommendation] Make pointer targets (mouse, stylus) a minimum of 44x44dp.
- [recommendation] In most cases, separate targets by 8dp of space or more to promote balanced information density and usability.
- [recommendation] Support navigation by keyboard, screen reader or other assistive technology using tab, arrow and other common keys; simplify flows by strategically ordering tab stops and reducing page complexity.
- [recommendation] Use predefined/default tab ordering unless a user journey needs special tailoring; the default follows DOM order (generally left to right, top to bottom), and common components may predefine key traversal.
- [recommendation] Group use cases into primary and secondary journeys, and let their priority influence user-flow priority.
- [recommendation] Define initial focus on screen load, and component-level focus for components with multiple interactive elements (complex card, dialog); when a dialog opens, focus should go to it (often a specific element such as a text input), and when it closes, focus returns to the element that initiated the action.
- [recommendation] Users should be able to complete primary and secondary journeys with tab, arrow keys and other shortcuts: Tab moves between interactive elements (Shift+Tab reverses), arrow keys navigate within components, Enter activates a link/button or sends a form.
- [standard] Keyboard shortcuts should use a combination of two or more keys by default.
- [standard] Include a tutorial, list or help-center page of all custom keyboard shortcuts.
- [standard] If a shortcut uses a single key, do at least one of: (most preferred) remap to include a non-printable key; (preferred) activate only when a relevant component is focused; (not preferred, temporary) turn it off.
- [standard] Do not include an element's role (button, menu) in its accessibility label; the role is added automatically when assigned.
- [standard] Add accessibility labels to interactive icons/buttons with no visible text or insufficient context, interactive images, visual cues (progress bars, error handling), meaningful icons and meaningful images.
- [standard] Add labels to text elements needing more context, such as generic links ("Learn more") and buttons with generic text ("Save") when several exist.
- [standard] Don't label non-interactive UI text (screen readers read it automatically) or buttons with sufficient text (for example "Download image").
- [standard] Labels should concisely describe an element's content, purpose and behavior; annotate decorative icons and images as decorative so they're hidden in code.
- [standard] For web, assign ARIA roles to all interactive elements; for non-web, assign roles based on design-system components (button, slider, menu).

## Color system
https://m3.material.io/styles/color/system/overview
(The Overview tab is already in ../google-material.md; the following is the How the system works tab.)
- [standard] Color roles are assigned to specific UI elements, with semantic names like primary, on primary and primary container, and matching color tokens.
- [standard] Dynamic color takes a single color from a user's wallpaper or in-app content and creates an accessible scheme; the colors change if the source changes. Static color doesn't change based on wallpaper or in-app content.
- [standard] Dynamic color can be customized by setting the color source, adding static or harmonized colors, and changing which roles are assigned to which elements.
- [standard] A source color can come from a user wallpaper (quantized to one color), from in-app content such as an album thumbnail, logo or video preview (quantized), or be picked by hand by a designer; the baseline static scheme uses a hand-picked source color.
- [standard] Dynamic color is powered by Material Color Utilities (MCU) algorithms: user-generated color maps tones according to system choices and user preferences, content-based color adjusts tones to match the source image while keeping accessible contrast, and custom colors closely match chosen input colors for brand or semantic meaning.
- [standard] The algorithms generate five key colors (primary, secondary, tertiary, neutral, neutral variant) and a tonal palette for each; palette tones are numbered 0–100 in increments of 10, plus 95, 98 and 99.
- [standard] The algorithm assigns specific tones to the 26 color roles in both light and dark theme (for example primary40 to primary and primary100 to on primary), so a single set of roles yields both themes.
- [standard] Color roles support three contrast levels: standard (default), medium and high; the setting is applied to both light and dark themes.
- [standard] The standard contrast level emphasizes visual hierarchy using high- and low-contrast elements; people with vision disabilities may choose medium or high.
- [recommendation] Custom components can support contrast levels by using the appropriate color roles (for example primary container and on primary container), applied with design tokens.
- [standard] The system uses HCT (hue, chroma, tone): hue is 0–360 on a circular spectrum, chroma runs from 0 (grey/black/white) to roughly 120 in practice, and tone runs 0 (pure black) to 100 (pure white). Tone determines contrast, so greater tone difference means higher contrast.
- [standard] Don't conflate HCT with other color spaces such as HSL or RGB; values won't map perfectly (equal HCT tone can have different HSL lightness).

## Choosing a scheme
https://m3.material.io/styles/color/choosing-a-scheme
- [standard] A color scheme describes all of a product's colors, color roles and color relationships across light and dark themes; Material has static and dynamic schemes.
- [standard] Static colors never change based on user input or in-app content; Material provides a static baseline scheme with default assignments. It gives accessible colors, a pre-made baseline, M2 compatibility and an easy path to dynamic color later, but no personalized colors or user-controlled contrast.
- [recommendation] Use static (baseline) color if you're not ready for dynamic color, you're migrating from M2 without breaking the app, your product is for enterprise users who wouldn't benefit from personalization or user-controlled contrast, or you're building for iOS.
- [standard] Dynamic color automatically creates an accessible scheme from a source color, providing accessible and personalized colors, advanced customizations (such as chroma fidelity) and user-controlled contrast, but not identical UI colors across devices.
- [recommendation] Use dynamic color to showcase personalization, to change colors with wallpaper or in-app content, to offer user-controlled contrast settings, or when unsure whether you'll mix dynamic and static colors.
- [recommendation] When designing for dynamic color, initially design with the baseline scheme so the right roles map to the right components, then preview across source colors with Material Theme Builder and adjust.

## Color roles
https://m3.material.io/styles/color/roles
- [standard] Color roles are mapped to Material components; custom components need to be properly mapped to this role set.
- [standard] Color roles ensure accessibility: the system is built on accessible color pairings providing a minimum 3:1 contrast, and roles are implemented through tokens.
- [standard] Apply colors only in the intended pairs or layering orders; combining colors improperly may break contrast, particularly when adjusted through dynamic color features such as user-controlled contrast.
- [recommendation] Assign accent roles (primary, secondary, tertiary) based on importance and needed emphasis, and use caution when changing color roles for visual effect.
- [recommendation] Primary roles are for the most prominent components and important actions (FAB, high-emphasis buttons, active states); secondary roles for less prominent elements that don't need immediate attention (selected navigation icon, dismissive button); tertiary roles for smaller elements needing special emphasis without immediate attention (badge, notification).
- [standard] Container roles are fill colors for foreground elements like buttons; they should not be used for text or icons.
- [standard] "On" roles are for text or icons on top of their paired parent color (on primary against primary); "variant" roles are a lower-emphasis alternative to their non-variant pair (outline variant vs outline).
- [standard] Error roles communicate error states; error is static by default even in dynamic schemes, but still adapts to light and dark theme.
- [standard] Surface roles are for neutral backgrounds and component containers; surface container is the default, and the other levels (lowest, low, high, highest) help create hierarchy and nested containers on expanded screens.
- [standard] Text and icons typically use on surface and on surface variant across all surface types.
- [standard] All color mappings, especially surface colors, should remain the same for layout regions across breakpoints (for example body = surface, navigation = surface container on both mobile and tablet); add-on surface colors in larger window sizes are acceptable as long as they're consistently applied.
- [standard] Neutral components such as navigation bars, menus and dialogs map to specific surface container roles by default, but makers can remap them.
- [standard] Inverse roles (inverse surface, inverse on surface, inverse primary) are applied selectively to achieve colors that reverse the surrounding UI for a contrasting effect.
- [standard] Outline is for important boundaries such as text field outlines; outline variant is for decorative elements such as dividers and when other elements provide 4.5:1 contrast.
- [recommendation] Most products won't need the add-on color roles; if you aren't sure whether your product should use them, it probably shouldn't.
- [standard] Fixed accent roles (primary/secondary/tertiary fixed) keep the same tone in light and dark themes; fixed dim provides a stronger, more emphasized tone; on fixed is for text/icons atop fixed colors, and on fixed variant for lower emphasis.
- [standard] Surface dim and surface bright are add-on surface roles that keep their relative brightness across light and dark theme (bright stays brightest, dim stays dimmest), unlike the default surface which inverts.

## Static color schemes
https://m3.material.io/styles/color/static
- [standard] Baseline is the default static color scheme; it uses accessible color pairings and includes colors for both light and dark themes.
- [recommendation] A brand-based static scheme is hand-picked by your team to align with brand color; it is entirely created and maintained by your team and requires a larger investment of time and effort.
- [recommendation] Select the baseline color role that most closely matches the use case and intent; any color that doesn't start with "M3" needs to be replaced with a corresponding baseline role.
- [recommendation] Generate state layers when building a theme so the colors needed to design interactions exist.

## Dynamic color schemes
https://m3.material.io/styles/color/dynamic
- [recommendation] Choose a user-generated (wallpaper) source if users would benefit from a personalized experience that tests well, or if you want to showcase Material's latest features.
- [recommendation] Choose a content-based source if content is front-and-center, your team can do advanced customization, or it supports usability of specific features like media players; it's best for contained screen elements adjacent to the source image, though the image isn't always visible.
- [recommendation] Use multiple color sources if requirements meet multiple criteria and you don't mind advanced customization.
- [recommendation] Because final colors are generated per device, design with the system's color roles rather than particular hex values; use a Material Theme Builder scheme and test how the design functions across potential user-generated color options.
- [recommendation] Apply content-based color in apps and areas where it can enhance brand identity and personalization, within a specified area such as a set of components or a screen; check the preferred scheme is selected and use the tokens and roles built into the Theme Builder.

## Color resources
https://m3.material.io/styles/color/resources
- [standard] Material Theme Builder (MTB) is a Figma plugin that emulates dynamic color extraction and creates custom tonal schemes; it produces a full tonal scheme, contrast checking and tokens.

## Advanced color customizations
https://m3.material.io/styles/color/advanced
- [recommendation] To combine multiple schemes, start from a baseline or user-generated dynamic scheme for a consistent foundation, then map content-based color roles to contained spaces to emphasize or celebrate content.
- [recommendation] Consider where content exists in the UI, use content-based color to build hierarchy and direct attention, to link related elements, to immerse people in content color, and keep the source content visible wherever its color is applied.
- [recommendation] Limit a screen to two color schemes from different source types; too many schemes cause confusion and visual disarray.
- [recommendation] Don't replace semantic colors (such as a red error message or green positive action) with content-based dynamic color, since it can interfere with understanding.
- [standard] When remapping colors on components, choose the role based on how the color is used; roles starting with "on-" are guaranteed to have sufficient contrast with their corresponding role, but other pairs may not meet 4.5:1 (small text) and 3:1 (large text).
- [recommendation] For dynamic schemes, test how a component's color appears under different themes (light and dark; red, yellow, green, blue).
- [standard] Always apply color roles rather than static values or tonal palette values, because those break with light and dark themes, contrast control and other features.
- [standard] To define static colors, input a reference color in Material Theme Builder and Material returns four derived roles (main, on-main, container, on-container) following the conventions of accent colors.
- [recommendation] If the derived colors appear differently than expected, enable or disable color fidelity, which adjusts tones to match the input color.
- [standard] Material provides the red Error color out of the box as an example of a static color; you don't need to define your own semantic red.
- [recommendation] In a dynamic scheme, static colors can be harmonized to the scheme's primary color, shifting their hue slightly warmer or cooler while retaining semantic meaning.
- [standard] To define a custom color role: assign its value from a Material palette (primary, secondary, tertiary, neutral, neutralVariant, error) and a reference tone for both light and dark themes; specify color pairings and any required tone delta; confirm foreground/background pairings meet Material's contrast minimums. Then define the role in your own dynamic color object and call Material Color Utilities to generate values per condition (user theming, contrast level).
- [recommendation] Only define custom color roles if you can't achieve the desired colors with other Material color solutions.
- [recommendation] When defining your own baseline scheme, conventionally primary and tertiary are the most visually prominent (tertiary complementary by hue), while secondary, neutral variant and neutral match primary's hue but are progressively less chromatic.
- [standard] To define your own dynamic scheme, provide hue and chroma values for the primary, secondary, tertiary, neutral and neutral variant groups, then define a scheme variant and call Material Color Utilities to generate role values.
- [standard] Color fidelity adjusts tones to match input colors without harming contrast; it's enabled by default in the theme builder for custom baseline schemes and static colors, and can be toggled per color role with a boolean in code.
- [recommendation] Because color fidelity changes tone to ensure contrast, pair appropriate color roles together, such as a background with its corresponding foreground "on" color.
- [recommendation] Harmonization shifts static colors' hue toward the scheme primary but limits the amount of change to preserve semantic meaning; check the results under a variety of schemes and don't harmonize colors whose appearance must stay absolutely consistent, such as brand colors.

## Typography
https://m3.material.io/styles/typography/overview
(The Overview tab is already in ../google-material.md; the following covers Fonts, Type scale & tokens, Applying type and Editorial treatments.)
- [standard] M3 has one type scale with 15 baseline and 15 emphasized styles, both running Display Large to Label Small; emphasized styles have a higher weight and minor adjustments, and are meant to be used together with baseline styles.
- [recommendation] Use emphasized styles for selection, actions, headlines and editorial treatments, and on text that already uses weight to communicate hierarchy (active/selected components, unread messages, key interactions); context and weight can be combined.
- [standard] Each of the 30 styles has one token capturing all default properties, plus individual tokens for each axis and property (font, line height, size, tracking, weight).
- [recommendation] Emphasized styles work well with badges, buttons for primary actions, extended FABs, selected list items and selected menu items.
- [standard] Components don't use emphasized styles by default; swap the baseline token for the emphasized token of the same style (for example `md.sys.typescale.emphasized.display-large`).
- [recommendation] Use the brand typeface for larger styles (headline, display) to focus on expression and the plain typeface for smaller styles (body, label) to focus on readability; Roboto is the default for both, and replacing it can boost brand expression.
- [standard] The type scale can adapt line height by language height category: small (base: Cyrillic, Greek, Hebrew, Latin except Vietnamese), medium (~7% taller: Arabic, Chinese, Hindi, Japanese, Korean, Thai, Vietnamese and most others), large (~30%: Burmese, Telugu), extra large (~100%: Nastaliq).
- [recommendation] Default to medium language height, since most languages fall there, and switch based on detected language.
- [standard] Components that use vertical padding should adapt to language height automatically; fixed-height components are built for small values and may not adapt by default.
- [standard] Ignoring language height can lead to overlapping text and broken UI, causing internationalization issues and failing readability standards.
- [recommendation] To customize type styles: change the brand and plain typeface tokens if using a different typeface, adjust line height and letter spacing, avoid changing type size (it affects component rendering and reflow), and repeat for both baseline and emphasized styles, keeping emphasized styles visually consistent.
- [recommendation] Heavier fonts may require wider letter spacing, and fonts with long ascenders/descenders need different line heights.
- [standard] Customizing the M3 type scale or individual styles may prevent receiving typography token updates from Material.
- [standard] Different typefaces can be used for baseline and emphasized styles.
- [recommendation] To customize the type scale, add or remove styles or swap fonts; Material uses the Major Second scale with 14 as its key base size, and sizes should aim for impactful contrast by avoiding small differences.
- [standard] Font size units: sp on Android, rem on web; rem = sp/16 (conversion ratio 0.0625). Letter spacing is em on Android and rem on web, calculated as tracking in px ÷ font size.
- [recommendation] Use display styles for short, important text or numerals, best on large screens; consider a more expressive font and set the appropriate optical size.
- [recommendation] Use headline styles for short, high-emphasis text on smaller screens, primary passages or important regions; expressive typefaces are acceptable if line height and letter spacing maintain readability.
- [recommendation] Use title styles for medium-emphasis, relatively short text that divides secondary passages or regions; use caution with expressive fonts (including display, handwritten, script).
- [recommendation] Use body styles for longer passages, with typefaces intended for body text that are readable at smaller sizes; avoid expressive or decorative fonts for body text.
- [standard] Label styles are smaller utilitarian styles for text inside components or very small body text such as captions; buttons use label large.
- [recommendation] For vertical typesetting, use padding and bounding boxes for web (and iOS where applicable), and the baseline for Android or platform-agnostic specs.
- [standard] On the web, line height and bounding box height are the same, text is vertically centered in the box following CSS half-leading, and vertical position comes from the bounding box plus font metrics rather than being controlled directly.
- [standard] Padding is the space between UI elements, or between the inner edge of a bounding box and the text; specify distances from fixed reference points and automate the calculation with Sass or CSS on web.
- [standard] With padding/bounding boxes: line height = bounding box height, centering = equal top and bottom padding with center align, spacing = bounding box height plus top and bottom padding.
- [standard] With the baseline: line height = distance between baselines, centering = use center alignment as reference, spacing = distance from a reference point to the baseline.
- [standard] Line height is the space between lines and is directly connected to type size; Material's type tokens are optimized for their intended size and use.
- [recommendation] Use tabular (monospaced) figures rather than proportional digits in tables or where values change often, such as clocks, so values stay optically aligned for scanning.
- [standard] Text should achieve sufficient contrast with its background; Material aims for 3:1 for large text and 4.5:1 for small text.
- [standard] The default typography color is on surface; on surface variant is a strong alternative. For hyperlinked text on a surface, use primary (tertiary can make links less prominent), and links must also be underlined.
- [recommendation] Scale type by device: increase headlines, display and body from watch to mobile; increase display and headline from mobile/tablet to desktop; increase headlines and body from desktop to TV.
- [recommendation] In multi-column layouts, increase the type size of the most prominent element to maintain focus and hierarchy as the layout adapts.
- [recommendation] For longer body text, keep line length between 40 and 60 characters; for shorter lines, 20 to 40 characters.
- [standard] Editorial treatments are standalone showcase moments driven by type, using dynamic custom sizes and departing from purely functional layouts; in the expressive system they can combine with motion, shape or color for product-wide hero moments.
- [recommendation] Use editorial treatments to celebrate content, highlight the voice of the user, or draw attention to bespoke functionality.
- [recommendation] Editorial best practices: ensure consistency between similar-looking editorial moments (creating tokens where needed), match the emotional tone of text to the task, don't mix multiple or clashing styles in one layout, and don't mimic personalization theming.
- [recommendation] Use variable axes (weight, grade, width, optical size) to match the font to the feeling; baseline and emphasized styles can still be used, but editorial treatments shouldn't be used in labels or just to give information.
- [standard] Weight is the primary attribute defining stroke thickness; grade is a secondary optical-weight modifier that is more granular and doesn't change letter widths or line breaks; width changes horizontal space per character; optical size provides versions optimized for different sizes (small for readability, large for intricacies and more weights/widths).

## Shape
https://m3.material.io/styles/shape/overview-principles
(The Overview & principles highlights are already in ../google-material.md; the following covers the rest, including Corner radius scale and Shape morph.)
- [recommendation] Leverage Material shapes for built-in shape morphing, and use shape and text in harmony so products feel cohesive and polished.
- [recommendation] Morph shapes to improve understanding and add delight: communicate interaction states (button selected), actions in progress (typing, loading), and environment changes (sound, temperature, time of day); consider how shapes react to tapping, swiping, scrolling, releasing and long pressing.
- [recommendation] Embrace tension by contrasting square and rounded shapes or using unconventional shapes; tension conveys states, draws attention and creates more memorable design.
- [recommendation] Use abstract shapes sparingly and intentionally; don't compromise clarity for visual design, consider balance with the whole composition, and ensure shapes resonate with the product's narrative.
- [recommendation] Use shape creatively for aesthetic moments in graphics, photography cropping, avatar masking and other non-interactive elements; shape plus motion can make 2D visuals feel 3D (2.5D).
- [standard] The corner radius scale has ten styles: none 0dp, extra small 4dp, small 8dp, medium 12dp, large 16dp, large increased 20dp, extra large 28dp, extra large increased 32dp, extra extra large 48dp, full (fully rounded).
- [standard] Material has shape corner tokens for all corners and corner-value tokens for individual corners; symmetric and asymmetric shapes use the same 10-step scale, with asymmetric shapes used for closely grouped items such as menus and split buttons ("inner corners").
- [recommendation] Products should generally use M3 shape styles consistently, but customization is encouraged for hero moments or custom components.
- [standard] A style change (for example resizing "medium") applies to all components mapped to that style unless overridden; a component change remaps which style it uses (buttons default to full and can be remapped to small or medium).
- [recommendation] The shape style family can change from rounded to cut; add extra padding to avoid cutting off content in information-dense components, since a large cut corner clips more than a rounded one.
- [standard] For optical roundness when nesting rounded objects, avoid identical radii; instead use outer radius − padding = inner radius (for example 48dp − 14dp = 34dp).
- [recommendation] Use the shape library for mostly visual elements, avoid unconventional shapes on text-heavy containers, and use shapes sparingly for stronger emphasis and delight.
- [standard] Shape morph uses the expressive motion scheme by default and can be switched to standard; it's available through platform APIs (Android: Shapes in Compose; web not currently available).

## Spacing
https://m3.material.io/styles/spacing/overview
(The Overview highlights are already in ../google-material.md; the following covers the rest, including Applying spacing and Tokens.)
- [standard] Spacing is applied to the flow of elements (horizontal, vertical) or in relation to elements (leading, trailing, top, bottom, gap).
- [standard] Spacing follows an 8dp scale (space100 = 8dp); Material defines only the most recommended unit values and the system can be extended.
- [standard] In components, spacing units define padding and gaps between individual elements (text, icons, controls); in layouts, panes, spacers and margins structure the page while padding and gaps organize content within panes.
- [standard] Spacing has three categories: padding (inside an element), gap (between elements in a grid or container) and margins (outside an element); position can be vertical, top, bottom, horizontal, leading or trailing, and leading/trailing swap in RTL.
- [recommendation] Use a horizontal and vertical gap for simple components where gaps are always the same size; complex components with many different gaps should define them by the elements on each side (such as an icon-label gap).
- [recommendation] Use padding and gaps before margins: Material rarely uses margins in components, and they should only add spacing beyond the parent container's padding or in layouts.
- [standard] Some components map to spacing tokens out of the box, and products can customize the mapping for form factor or density.
- [recommendation] Apply system spacing tokens to custom components and layouts instead of hardcoded values; if the right token doesn't exist, customize the system and add one.
- [standard] When text is scaled up to 200%, preserve the same spacing by default.
- [recommendation] To customize spacing: change existing component spacing mappings (for example button top padding), add custom system tokens following the multiplier pattern (space225 = 18dp = 8dp × 2.25) and tokenize recurring patterns, or add adaptive layout and density mappings per device type and setting.
- [standard] Values that aren't multiples of 8 (2dp, 4dp, 6dp, 10dp) are also used; Material only defines the most recommended nested units.
- [standard] Component spacing attributes use padding, margin and gap with positional language (horizontal, vertical, leading, trailing, top, bottom); older tokens used "space" for all of these.

## Elevation
https://m3.material.io/styles/elevation/overview
(The Overview highlights are already in ../google-material.md; the following covers the rest, including Applying elevation and Tokens.)
- [standard] Tokens codify z-axis distance so components appear consistently relative to each other; tokens have no shadows or color, and each platform determines the specific shadows and values per level.
- [standard] Elevation can be depicted as tonal surface colors or shadows.
- [standard] Surfaces at different elevations can move in front of and behind other surfaces (content scrolling behind app bars), reflect spatial relationships (a FAB's shadow separates it from a card collection), and focus attention on the highest (a dialog).
- [standard] All components have a default resting elevation; components should change elevation in response to system events or user interaction consistently across similar elements (a hovered FAB goes from level 3 to 4; all Material buttons raise one level on hover).
- [standard] M3's elevation system is deliberately limited to a handful of levels, so make thoughtful decisions about the UI's elevation story.
- [standard] Elevation can be depicted with shadows or other cues such as surface fills with tone difference or scrims; to successfully depict elevation, a surface must show edges contrasting with its surroundings, overlap with other surfaces, and distance from other surfaces.
- [standard] By default M3 surfaces use tonal difference to indicate separation; alternatives include a drop shadow or a scrim behind the surface.
- [standard] For interactive components, edges must create sufficient contrast between surfaces (meeting or exceeding accessible contrast ratios) to be seen as separate.
- [standard] Surface and surface container color roles are not tied to elevation; any overlapping containment areas or components should use different color roles to communicate separation.
- [standard] Shadow size and softness express distance: a small, sharp shadow indicates close proximity, while larger, softer shadows express more distance. Fewer levels give shadows more power to direct attention.
- [recommendation] Use visible shadows to protect elements on patterned or busy backgrounds (where a hairline may not suffice) and to encourage interaction (elements temporarily lift on focus, selection or swipe, and can lower when a higher element appears).
- [standard] Use a scrim beneath modals and expanded navigation menus; the scrim uses the scrim color role at 32% opacity.
- [standard] Surface tint color is deprecated; use elevation level tokens (0–5).
- [standard] Hovered or focused components usually raise elevation by one level.
- [standard] Resting elevation levels: level 3 = 6dp (date pickers, modal dialogs, extended FAB, FAB, FAB menu close button, search, time pickers); level 2 = 3dp (scrolled app bar, menu, navigation bar, rich tooltip, toolbar); level 1 = 1dp (banner, modal bottom sheet, elevated button/card/chips, modal navigation drawer, modal side sheet); level 0 = 0dp (unscrolled app bar, filled/tonal/outlined buttons, button groups, filled/outlined cards, carousel, chips, full-screen dialog, extended FAB and FAB in navigation rail, FAB menu list items, icon buttons, list, navigation rail, segmented button, docked side sheet, slider, split button, tabs). Levels 4 (8dp) and 5 (12dp) are not assigned as resting levels.

## Icons
https://m3.material.io/styles/icons/overview
(The Overview highlights are already in ../google-material.md; the following covers Designing icons and Applying icons.)
- [standard] Material Symbols support three styles (outlined, rounded, sharp) and four adjustable variable-font axes: weight, fill, optical size and grade.
- [standard] Icons also support 20dp, 40dp and 48dp sizes: 20dp primarily for desktop, dense layouts and small visuals; 40dp and 48dp optimized for display or headline type and larger screens.
- [standard] Icon content should remain inside the live area; if more visual weight is needed it may extend into the padding between live area and trim area, but no part should extend outside the trim area.
- [standard] The icon grid establishes positioning rules and keyline shapes maintain consistent proportions across icons.
- [standard] Corner treatment by style: rounded symbols have both exterior and interior corners rounded; sharp symbols reduce both from 2dp to 0dp.
- [standard] The recommended stroke weight is 2dp or regular weight (400); Material Symbols provide weights from thin (100) to bold (700).
- [standard] Optical corrections should use the same geometric forms as other icons, without skewing or distorting them.
- [recommendation] Outlined symbols suit dense UIs, and their stroke weight can complement or contrast typography.
- [recommendation] Rounded symbols pair with heavier typography, curved logos or circular elements; sharp symbols give a crisp style that stays legible at smaller scales and can support brand styles not reflected by rounded shapes.
- [standard] Weight defines stroke weight (100–700) and can affect overall symbol size; fill (0–1) shifts from outlined to reversed/filled and can convey a transition state; grade is more granular than weight with less size impact and can match text grade, compensate for visual bleed (default grade 0 for dark icon on light, −25 for light icon on dark), and emphasize active states with positive values; optical size (20–48dp) automatically adjusts stroke weight as size scales.
- [recommendation] Use label text to provide short, meaningful descriptions when symbols are abstract, especially in navigation.
- [recommendation] Simple symbols (such as stars for ratings) can stand alone at any size if identifiable; other symbols should have an accompanying text label below 20dp, including complex icons and icons with a key action.
- [standard] Icons 24dp in size should have a 48dp target by default; when mouse and keyboard are primary, measurements may be condensed for denser layouts, and a 20dp symbol can use a 40dp target.
- [recommendation] To localize icons: test across age groups, cultures and languages, use labels for abstract symbols, always label navigation items, consider varying tech knowledge, and be mindful that color and symbol meanings vary across cultures (for example white for purity vs mourning, owls for wisdom vs a negative omen).

## Easing and duration
https://m3.material.io/styles/motion/easing-and-duration
- [standard] In the expressive update, components and motion use the motion physics system (springs) and products should migrate to it; the easing and duration system is still used for transitions and can be used by teams that haven't updated, but it is no longer maintained.
- [recommendation] Suggested easing/duration defaults: emphasized 500ms for begin-and-end on screen, emphasized decelerate 400ms for entering, emphasized accelerate 200ms for exiting; standard 300ms for begin-and-end, standard decelerate 250ms for entering, standard accelerate 200ms for exiting.
- [recommendation] Use the emphasized easing set for most transitions to capture the M3 style; use the standard set for small utility-focused transitions that need to be quick, and as a fallback on platforms that don't support emphasized easing (iOS, web).
- [standard] Choose easing by how the transition relates to the screen: begin & end on screen = emphasized (speeds up quickly, gentle rest); enter = emphasized decelerate (starts at peak velocity, rests); exit permanently = emphasized accelerate (ends at peak velocity, implying the component can't be retrieved); exit temporarily = emphasized (ends at rest just off screen, implying it can be retrieved).
- [standard] Choose duration by transition size (small areas short, large areas long, for a consistent sense of speed) and by enter vs exit (exit/dismiss/collapse shorter because it needs less attention; enter/persistent longer to focus attention on what's new).
- [standard] Duration tokens: short1 50ms, short2 100ms, short3 150ms, short4 200ms; medium1 250ms, medium2 300ms, medium3 350ms, medium4 400ms; long1 450ms, long2 500ms, long3 550ms, long4 600ms; extra-long1 700ms, extra-long2 800ms, extra-long3 900ms, extra-long4 1000ms.
- [standard] Easing tokens: `md.sys.motion.easing.emphasized`, `.emphasized.decelerate`, `.emphasized.accelerate`, and `md.sys.motion.easing.standard`, `.standard.decelerate`, `.standard.accelerate`.

## Transitions
https://m3.material.io/styles/motion/transitions
- [standard] Transitions are short animations connecting elements or full-screen views; they help people understand how an app works and should be the top priority for a strong motion implementation.
- [standard] There are six common transition patterns: container transform, forward and backward, lateral, top level, enter and exit, and skeleton loaders.
- [recommendation] Use a container transform to seamlessly transform an element into more detail (a card expanding to a details page), commonly with cards, lists, image galleries, search boxes, sheets, FABs and chips; persistent elements (a container or hero image) connect start and end state, creating the strongest relationship and the most expressive feel.
- [recommendation] Use forward and backward for navigating between consecutive levels of hierarchy (inbox to message thread), with a horizontal slide; Android uses a fade as screens slide, iOS uses parallax with the background sliding slower.
- [recommendation] Use lateral transitions for peer content at the same level (tabs, carousels, image galleries): grouped elements slide in unison without fade or parallax, hinting that the content can be swiped.
- [recommendation] Use top-level transitions between top-level destinations (navigation bar, rail, drawer): the exiting screen quickly fades out, then the entering screen fades in, with no grouping or persistent elements because the destinations aren't necessarily related.
- [standard] For enter and exit within screen bounds: Android components expand and collapse along the x or y axis, avoiding scale and z-axis motion (which imply elevation change); iOS uniformly scales in and fades out; the direction is informed by location, expanding away from the device edge (a top menu expands downward, a bottom snackbar upward).
- [standard] Beyond screen bounds, Android components expand/collapse along x or y while sliding on/off, iOS slides without changing shape; coplanar sheets (same elevation as main content) shrink the content area; components can enter/exit based on a scroll gesture to free screen space.
- [recommendation] Use entry/exit locations to establish a coherent spatial model: a notification enters from the top (hinting the drawer pulls down from there), a navigation drawer from the left, and a bottom sheet and keyboard from the bottom (a sensible default because the bottom is easiest to reach).
- [recommendation] Use skeleton loaders to hint where content will appear, reduce perceived latency and stabilize layout; they pulse subtly from top-left to bottom-right, and loaded content quickly fades in on top.
- [standard] Well-designed transitions follow accessibility settings: if reduced animation is on, use subtle fades instead of intense sliding or scaling, and disable decorative effects like parallax or shape morphing.
- [recommendation] Be consistent with transition types, keep layouts stable (avoid content shifting or instantly popping in), and avoid jarring jump cuts by default (a jump cut may be preferred when pure efficiency is the priority, like opening a menu in a productivity app).
- [recommendation] Give a transition a unified direction: group elements and move them along a primary axis, keeping only important elements like hero images persistent.
- [standard] Use clean fades: fully fade out content before fading new content in; if a crossfade is needed keep it quick and hide it during the fastest part of the transition; don't slowly fade components on top of other content; a dialog entering mid-screen should use a short fade.
- [recommendation] Keep transitions simple in style; they are frequent, occupy large screen portions and are primarily meant to help accomplish a task, so they don't suit highly stylized motion.
- [recommendation] Reserve container transforms for the right context (hero moments, shallow hierarchies, seamless connections) and use them for hero moments rather than a forward/backward transition.
- [recommendation] Use platform defaults for forward and backward navigation on Android and iOS.
- [recommendation] Don't use a lateral transition for hierarchical screens: a full-width slide is excessive for a high-frequency transition and implies an equal peer relationship.
- [recommendation] Don't use a lateral transition for top-level navigation; it implies swiping between destinations, conflicting with carousels or swipeable list items.
- [recommendation] Don't use enter/exit transitions for navigating hierarchical screens; a full-height slide is excessive and creates an unclear relationship between screens.

## States
https://m3.material.io/foundations/interaction/states/overview
- [standard] States have two visual indicators to ensure accessibility; states can be combined (such as selection and hover), and there are six: enabled, disabled, hover, focused, pressed and dragged.
- [standard] Apply states consistently across components.
- [standard] A state layer is a semi-transparent covering that indicates state, using a fixed opacity per state and the same color as the content; it can cover the whole element or a circular shape, and only one state layer can be applied at a time.
- [standard] Moving from an enabled style to a stateful style requires adding a state layer.
- [standard] The state layer is 40dp while the interactive target size is 48dp.
- [standard] A component's state layer color is derived from its content color (icon or label text), normally the "on" color paired with the container color.
- [standard] Activated states differ from hover, focus, pressed and dragged: instead of a state layer, the container and content change color directly (secondary container with on secondary container content).
- [standard] Disabled states use color changes and reduced elevation, don't need to meet contrast requirements, and are inherited by action, selection and input components (buttons, cards, checkboxes, chips, list items, radio buttons, switches, text fields) but not by communication, containment, navigation or some action components (app bars, badges, dialogs, FABs, menus, navigation bar/drawer/rail, sheets, tabs, tooltips).
- [standard] Disabled components can't be focused, dragged or pressed and don't change state on tap or hover; a layout can have any number of disabled states.
- [standard] Hover states use a lower-emphasis overlay, are inherited by action, selection and input components (buttons, cards, checkbox, chips, date/time pickers, list items, slider, switch, text fields) but not by communication, containment or navigation components; they can combine with focus/activated/selected/pressed, and only one hover state exists per layout.
- [standard] Focused states use a higher-emphasis overlay, apply to all interactive components, and are inherited by action, selection and input components but not most communication, containment or navigation components; a ring-like keyboard focus indicator shows when an element is tabbed to, focus can combine with hover/activated/selected, and only one focus state exists per layout.
- [standard] Activated states indicate which item from a set is currently being viewed, use higher emphasis (overlay, color change or other treatment), and differ from selected states in that they communicate a highlighted destination; they're inherited only by navigation bar/drawer/rail and tabs, can combine with hover and focus, and only one exists per set of options.
- [standard] Pressed states communicate a user-initiated tap or click (cursor, keyboard, voice), apply to all interactive components, are high-emphasis with a ripple overlay, and can inherit elevation; they're inherited by action, selection and some containment components but not communication or navigation components, can combine with other states, and only one exists per layout.
- [standard] Dragged states occur when pressing and moving an element, should be low emphasis to avoid distracting from the task (lower-emphasis overlay), and can inherit elevation for list items, chips or cards; only one dragged state exists per layout.

## Glossary (Material A-Z)
https://m3.material.io/foundations/glossary
(The glossary is a definitions reference; these entries state specifications rather than rules.)
- [standard] Contrast is the difference between colors and, for accessibility, refers strictly to the difference in tone: a difference of 40 in tone guarantees a WCAG contrast ratio ≥ 3.0, and a difference of 50 guarantees ≥ 4.5.
- [standard] A tonal palette comprises a 13-tone range that maps tones to specific roles and automatically provides contrast and visual differentiation within a color group.
- [standard] A scheme is a mapping of color roles to specific tones from a tonal palette; a theme is a set of multiple styles and attributes in combination (a light scheme is not the same as a light theme).
- [standard] Design token context is the set of conditions in which tokens point to non-default values (dark theme, dense layout); token types are reference (all available tokenized values), system (choices/roles that make the system) and component (design attributes of elements in a component).
