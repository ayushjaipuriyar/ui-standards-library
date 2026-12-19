---
title: "Apple Human Interface Guidelines — raw extraction"
description: "Source: developer.apple.com only."
---

:::caution[Unedited extraction]
This page was written by research agents directly from the source documentation. It is **unedited**: expect uneven depth, duplicated rules and extraction artefacts. The reviewed summaries live in **Organisations**.
:::

Source: developer.apple.com only. Captured breadth-first: Foundations, then Patterns.

## Accessibility
https://developer.apple.com/design/human-interface-guidelines/accessibility
- [standard] An accessible interface is intuitive (familiar, consistent interactions), perceivable (doesn't rely on any single method to convey information), and adaptable (supports system accessibility features or personalization).
- [standard] Audit the interface for accessibility with Accessibility Inspector; you can declare accessibility feature support on the App Store via Accessibility Nutrition Labels.
- [recommendation] Support larger text sizes: ideally let people enlarge text by at least 200% (140% in watchOS apps), via custom UI or Dynamic Type.
- [standard] Custom type sizes should follow platform defaults/minimums: iOS/iPadOS 17 pt default, 11 pt min; macOS 13/10; tvOS 29/23; visionOS 17/12; watchOS 16/12.
- [recommendation] Thin font weights are harder to read; if using a thin custom font, aim larger than the recommended sizes.
- [standard] Strive to meet WCAG Level AA contrast: text up to 17 pts 4.5:1; 18 pts 3:1; bold 3:1.
- [recommendation] If minimum contrast isn't provided by default, at least offer a higher-contrast scheme when Increase Contrast is on; check contrast in both light and dark appearances.
- [recommendation] Prefer system-defined colors: they have accessible variants that adapt to color preferences (Increase Contrast, light/dark).
- [standard] Convey information with more than color alone (distinct shapes/icons); consider letting people customize color schemes (charts, game characters).
- [standard] Describe the app's interface and content for VoiceOver.
- [standard] Support text-based ways to enjoy audio/video: captions (synchronized audible info), subtitles (live dialogue in preferred language), audio descriptions (narration between pauses), transcripts (complete text of audible and visual info).
- [recommendation] Use haptics in addition to audio cues (success chimes, error sounds, game feedback).
- [recommendation] Augment audio cues with visual cues, especially in games and spatial apps where content may be off screen.
- [standard] Offer sufficiently sized controls. Default/minimum: iOS, iPadOS 44x44 pt / 28x28; macOS 28x28 / 20x20; tvOS 66x66 / 56x56; visionOS 60x60 / 28x28; watchOS 44x44 / 28x28.
- [recommendation] Treat spacing between controls as important as size: about 12 pt padding around elements with a bezel, about 24 pt around the visible edges of bezel-less elements.
- [recommendation] Support simple gestures for common interactions; avoid custom multifinger/multihand gestures.
- [standard] Offer alternatives to gestures so core functionality is reachable through more than one physical interaction (e.g., a button alongside a swipe-to-dismiss).
- [standard] Let people use Voice Control: label interface elements appropriately.
- [recommendation] Integrate with Siri and Shortcuts so people can do tasks by voice.
- [standard] Support mobility assistive technologies (VoiceOver, AssistiveTouch, Full Keyboard Access, Pointer Control, Switch Control) and label elements appropriately.
- [standard] Let people use the keyboard alone: don't override system-defined keyboard shortcuts; verify the app works with Full Keyboard Access.
- [standard] Support Switch Control navigation.
- [recommendation] Keep actions simple and intuitive; prefer system gestures/behaviors over custom ones people must learn.
- [recommendation] Minimize time-boxed interface elements; prefer dismissing views with an explicit action.
- [recommendation] Consider difficulty accommodations in games (reduced success criteria, adjusted reaction time, control assistance).
- [standard] Don't autoplay audio/video without start/stop controls; make controls discoverable; consider a global opt-out of all autoplay.
- [standard] Respond to the Dim Flashing Lights setting when playing video.
- [recommendation] Be cautious with fast-moving and blinking animations; when Reduce Motion is on, reduce automatic/repetitive animations including zooming, scaling and peripheral motion. Also: tighten animation springs, track animations with gestures, avoid animating depth in z-axis, replace x/y/z transitions with fades, avoid animating into/out of blurs.
- [standard] Optimize for Assistive Access (iOS/iPadOS): identify core functionality and remove noncritical workflows/UI; break multistep workflows into one interaction per screen; always ask for confirmation twice before hard-to-recover actions like deleting a file.
- [standard] visionOS: prioritize comfort — keep elements in the field of view; prefer horizontal layouts to vertical ones that may cause neck strain; avoid demanding attention in different locations in quick succession.
- [recommendation] visionOS: reduce speed/intensity of animated objects, especially in peripheral vision; be gentle with camera/video motion; avoid anchoring content to the wearer's head; minimize large, repetitive gestures.

## App icons
https://developer.apple.com/design/human-interface-guidelines/app-icons
- [standard] The app icon appears on the Home Screen and throughout the system (search, notifications, settings, share sheets); it should convey identity clearly and consistently across all Apple platforms.
- [recommendation] Prefer clearly defined edges in foreground layers: avoid soft and feathered edges so system highlights and shadows look best.
- [recommendation] Vary opacity in foreground layers to increase depth and liveliness (import fully opaque layers and adjust transparency in Icon Composer).
- [recommendation] Design a background that stands out and emphasizes foreground content; if using a gradient, make sure it responds well to system lighting; imported backgrounds must be full-bleed and opaque.
- [recommendation] Prefer vector graphics (SVG/PDF) for layers; for mesh gradients and raster artwork prefer PNG (lossless).
- [recommendation] Provide the icon in Icon Composer format for more flexibility and control (bitmap icons get auto-segmented into two layers; Liquid Glass applies mainly to large, simple shapes, not text/thin lines).
- [standard] Produce appropriately shaped, unmasked layers: square for iOS/iPadOS/macOS (rounded corners applied), square for visionOS/watchOS (circular mask), rectangular for tvOS. Pre-defined masking harms specular highlights and makes edges jagged.
- [standard] Keep primary content centered to avoid truncation when the system adjusts corners or masks; use the production-template grids.
- [recommendation] Embrace simplicity: a minimal number of shapes, one core concept, a simple background (solid color or gradient) rather than filling the canvas.
- [recommendation] Provide a visually consistent icon design across all supported platforms so people don't mistake it for multiple apps.
- [recommendation] Consider filled, overlapping shapes for depth (especially with transparency and blurring).
- [recommendation] Include text only when essential to the experience or brand — text doesn't support accessibility or localization, is often too small, and can look cluttered. Avoid nonessential words ("Watch", "Play") or context-specific terms ("New", "For visionOS"). On tvOS, put text above other layers so parallax doesn't crop it.
- [recommendation] Prefer illustrations to photos; avoid replicating UI components or using app screenshots; avoid extremely thin line weights and sharp corners.
- [standard] Don't use replicas of Apple hardware products (they're copyrighted and can't be reproduced in app icons).
- [recommendation] Let the system handle blurring and other visual effects; if adding custom effects, use them intentionally and test in Icon Composer or on a device.
- [recommendation] Create layer groupings to apply effects to multiple layers at once where it makes sense.
- [recommendation] Keep the icon's features consistent across default, dark, clear and tinted appearances; don't swap elements per variant.
- [recommendation] Design dark and tinted icons that feel at home beside system icons and widgets; dark icons are more subdued, clear/tinted even more so.
- [recommendation] Use the light icon as the basis for the dark icon; choose complementary colors; avoid excessively bright images; color backgrounds generally give greatest contrast.
- [recommendation] Consider alternate app icons (iOS, iPadOS, tvOS, compatible visionOS) that stay closely related to the content; avoid one that could be mistaken for another app. Alternate icons in iOS/iPadOS need their own dark/clear/tinted variants and are subject to app review.
- [standard] tvOS: include a safe zone so the system doesn't crop content when focused (safe zone varies with image size, layer depth and motion; foreground layers crop more than background).
- [standard] visionOS: avoid adding a shape intended to look like a hole or concave area to the background layer (system shadow/highlights make it stand out).
- [standard] watchOS: avoid black for the icon background (lighten it so the icon doesn't blend into the display).
- [standard] Specifications: iOS/iPadOS/macOS square layout 1024x1024 px, rounded-rect after masking, layered, six appearances; tvOS 800x480 px rectangular; visionOS 1024x1024 circular; watchOS 1088x1088 circular. Supported color spaces: sRGB, Gray Gamma 2.2, Display P3.

## Branding
https://developer.apple.com/design/human-interface-guidelines/branding
- [recommendation] Use the brand's unique voice and tone in all written communication.
- [recommendation] Apply the accent color judiciously: overusing brand color overwhelms the interface and dilutes impact. Minimize it on controls; use it intentionally for primary actions or status indicators (unread badges, selected tab). Consider moving brand color into the content layer where it scrolls beneath Liquid Glass controls.
- [recommendation] Consider a custom font if strongly associated with the brand, but ensure it's legible at all sizes and supports bold text and Dynamic Type; a good split is custom fonts for headlines/subheadings and system fonts for body and captions.
- [recommendation] Express brand with familiar components; if customizing appearance, preserve familiar sizing, placement and behavior.
- [standard] Ensure branding always defers to content; incorporate it in refined, unobtrusive ways.
- [recommendation] Help people feel comfortable by using standard patterns consistently: expected locations, standard symbols, established navigation/modality conventions.
- [recommendation] Resist displaying the logo throughout the app unless essential for context.
- [recommendation] Avoid using a launch screen as a branding opportunity; consider a welcome/onboarding screen instead.
- [standard] Follow Apple's trademark guidelines: Apple trademarks must not appear in your app name or images.

## Color
https://developer.apple.com/design/human-interface-guidelines/color
- [recommendation] Avoid using the same color to mean different things; use color consistently, especially for status or interactivity.
- [standard] Make sure all colors work in light, dark and increased-contrast contexts. System colors already define variants; custom colors need light and dark variants plus an increased-contrast option with significantly higher differentiation. Even single-appearance apps should provide both light and dark colors for Liquid Glass adaptivity.
- [recommendation] Test the color scheme under a variety of lighting conditions (sunlight vs dim light change perceived color; in visionOS, wall/object colors affect it).
- [recommendation] Test on different devices (True Tone, different TV brands/display settings, P3 vs sRGB profiles).
- [recommendation] Consider how artwork and translucency affect nearby colors and adjust to maintain continuity and balance.
- [recommendation] If the app lets people choose colors, prefer system-provided color controls (consistent, and people can save colors across apps).
- [standard] Avoid relying solely on color to differentiate objects, indicate interactivity or communicate essential information; provide alternatives (text labels, glyph shapes).
- [standard] Avoid colors that make content hard to perceive (insufficient contrast, problematic color-blind combinations).
- [recommendation] Consider cultural perception of colors (red = danger in some cultures, positive in others).
- [standard] Avoid hard-coding system color values; use APIs (documented values are references only and may change between releases).
- [standard] Avoid redefining the semantic meanings of dynamic system colors (e.g., don't use the separator color as text color or secondary label as a background).
- [recommendation] Apply color sparingly to Liquid Glass and to symbols/text on it; reserve it for elements that truly benefit from emphasis (status indicators, primary actions). To emphasize a primary action, apply color to the background rather than the symbol/text; refrain from coloring the background of multiple controls.
- [recommendation] Avoid similar colors in control labels when the background is colorful: prefer a monochromatic appearance for toolbars/tab bars or an accent color with sufficient differentiation; with monochrome content, brand color as accent can work well.
- [recommendation] Be aware of color placement in the content layer; keep sufficient contrast between content and controls, including at rest.
- [standard] Apply color profiles to images so colors appear as intended across displays; sRGB is accurate on most displays.
- [recommendation] Use wide color (Display P3, 16 bits per channel, PNG export) to enhance the experience on compatible displays; a wide color display is needed to design it.
- [recommendation] Provide color-space-specific variations if needed (P3 gradients can clip on sRGB displays).
- [standard] iOS/iPadOS: use grouped background colors for grouped table views, otherwise the system set; primary for the overall view, secondary for grouping within it, tertiary for grouping within secondary elements.
- [recommendation] macOS: specify an accent color to customize buttons, selection highlighting and sidebar icons; the system applies it when the accent setting is multicolor, otherwise the person's chosen accent replaces it (except fixed-color sidebar icons).
- [recommendation] tvOS: consider a limited palette that coordinates with your logo; avoid using only color to indicate focus (subtle scaling and responsive animation are primary).
- [recommendation] visionOS: use color sparingly, especially on glass, since surrounding colors are visible through it and affect legibility; prefer color in bold text and large areas.
- [standard] visionOS immersive: keep brightness levels balanced for visual comfort; avoid a bright object on a very dark or black background, especially if it flashes or moves.
- [recommendation] watchOS: use background color to support existing content or add information, not as a visual flourish; avoid full-screen background color in long-on-screen views (workout, audio). Recognize that people may prefer tinted complications.
- [standard] visionOS uses the default dark color values for system colors.

## Dark Mode
https://developer.apple.com/design/human-interface-guidelines/dark-mode
- [recommendation] Avoid offering an app-specific appearance setting: it creates extra work and can make people think the app is broken when it ignores the systemwide choice.
- [standard] Ensure the app looks good in both appearance modes, including the Auto setting that can switch while the app is running.
- [recommendation] Test content for comfortable legibility in both modes, including with Increase Contrast and Reduce Transparency (separately and together) turned on.
- [recommendation] In rare cases, consider a dark-only interface (e.g., immersive media viewing where UI should recede).
- [standard] Embrace colors that adapt to the current appearance (semantic system colors; Color Set assets with bright and dim variants); avoid hard-coded values or non-adapting colors.
- [standard] Aim for sufficient contrast in all appearances: at minimum 4.5:1; strive for 7:1 for custom foreground/background colors, especially small text.
- [recommendation] Soften the color of white backgrounds in content images so they don't glow in a dark context.
- [recommendation] Use SF Symbols wherever possible; they adapt to Dark Mode and work with dynamic tint colors and vibrancy.
- [recommendation] Design separate interface icons for light and dark appearances if necessary (e.g., a moon needing an outline only on light, an oil drop needing a border on dark).
- [recommendation] Make sure full-color images and icons look good in both appearances; modify or create separate assets otherwise, and use asset catalogs.
- [standard] Use system-provided label colors for labels; primary–quaternary adapt automatically.
- [recommendation] Use system views to draw text fields and text views so text looks good on all backgrounds and with or without vibrancy.
- [standard] iOS/iPadOS: prefer system background colors. Dark Mode is dynamic: base (dimmer) for receding backgrounds and elevated (brighter) for foreground interfaces like popovers, modals, multitasking and multi-window separation; custom colors make these distinctions harder to perceive.
- [recommendation] macOS: include some transparency in custom component backgrounds when appropriate so they pick up desktop tinting; only for components with a visible background/bezel in a neutral (colorless) state, not in colored states where color would fluctuate.

## Icons
https://developer.apple.com/design/human-interface-guidelines/icons
- [standard] Interface icons (glyphs) use streamlined shapes and touches of color for a single concept, unlike richly detailed app icons; both icons and symbols use black and clear to define shape, and the system can recolor the black areas.
- [recommendation] Create a recognizable, highly simplified design with familiar visual metaphors related to the action or content.
- [standard] Maintain visual consistency across all interface icons: consistent size, level of detail, stroke thickness/weight and perspective; adjust dimensions so icons look visually consistent.
- [recommendation] In general, match the weights of interface icons and adjacent text unless emphasizing one.
- [recommendation] Add padding to a custom icon to achieve optical alignment (asymmetric icons can look unbalanced when geometrically centered).
- [recommendation] Provide a selected-state version only if necessary; the system updates selection in standard components (toolbars, tab bars, buttons) automatically.
- [standard] Use inclusive images: prefer gender-neutral figures and avoid images hard to recognize across cultures or languages.
- [recommendation] Include text in an icon only when essential for meaning; localize individual characters; for a passage of text use an abstract representation and provide a flipped version for right-to-left contexts.
- [recommendation] Use a vector format (PDF/SVG) for custom interface icons so the system scales them; PNG doesn't scale, requiring multiple versions. Alternatively create a custom SF Symbol with a scale that matches adjacent text.
- [standard] Provide alternative text labels (accessibility descriptions) for custom interface icons.
- [recommendation] Avoid replicas of Apple hardware: hardware designs change and date the UI; if you must show Apple hardware, use only Apple Design Resources images or SF Symbols.
- [standard] Use the listed SF Symbols for standard actions: e.g. Cut `scissors`, Copy `document.on.document`, Paste `document.on.clipboard`, Done/Save `checkmark`, Cancel/Close `xmark`, Delete `trash`, Undo `arrow.uturn.backward`, Redo `arrow.uturn.forward`, Compose `square.and.pencil`, Duplicate `plus.square.on.square`, Rename `pencil`, Move to/Folder `folder`, Attach `paperclip`, Add `plus`, More `ellipsis`; Select `checkmark.circle`; Search `magnifyingglass`, Filter `line.3.horizontal.decrease`; Share/Export `square.and.arrow.up`, Print `printer`; Account/User/Profile `person.crop.circle`; Like/Dislike `hand.thumbsup`/`hand.thumbsdown`; layer ordering `square.3.layers.3d.top.filled` etc.; Alarm `alarm`, Archive `archivebox`, Calendar `calendar`.
- [standard] macOS document icons: design simple images that clearly communicate the type (may display as small as 16x16 px); a single expressive background image can suffice; reduce complexity in small versions; avoid important content in the top-right corner (masked by the folded corner).
- [standard] Document icon background image sizes: 512, 256, 128, 32, 16 px @1x (with @2x counterparts); center image is half the canvas and uses the listed sizes (256, 128, 32, 16 px @1x); keep a ~10% margin and let the image occupy ~80% of the canvas.
- [recommendation] Specify a succinct term if it helps (the system shows the extension by default); keep it short enough to be legible at small sizes (system capitalizes every letter).

## Images
https://developer.apple.com/design/human-interface-guidelines/images
- [standard] Provide high-resolution assets for every bitmap image, on every supported device; identify scale factors with @1x/@2x/@3x filenames in the asset catalog. Scale factors: iPadOS, watchOS @2x; iOS @2x and @3x; macOS, tvOS @1x and @2x; visionOS @2x or higher.
- [recommendation] In general, design images at the lowest resolution and scale up; for resizable vector shapes, position control points at whole values so they align cleanly at 1x.
- [standard] Formats: bitmap/raster as de-interlaced PNG; PNG without full 24-bit color as 8-bit palette; photos as optimized JPEG or HEIC; stereo/spatial photos as stereo HEIC; flat icons and flat artwork needing high-resolution scaling as PDF or SVG.
- [standard] Include a color profile with each image.
- [recommendation] Always test images on a range of actual devices: an image that looks great at design time may appear pixelated, stretched, or compressed.
- [standard] tvOS: the app icon must be a layered image; layered images are strongly encouraged (optional) for other focusable images such as Top Shelf.
- [standard] tvOS: use standard interface elements (views and focus APIs like FocusState) so layered images get parallax automatically.
- [recommendation] tvOS: identify logical foreground (prominent elements, generally text), middle (secondary content, shadows), and background (opaque backdrops that don't upstage) layers.
- [recommendation] tvOS: generally keep text in the foreground layer for clarity.
- [standard] tvOS: keep the background layer opaque (you get an error otherwise); varying opacity in higher layers is fine. An opaque background ensures the artwork looks good with parallax, drop shadows and system backgrounds.
- [recommendation] tvOS: keep layering simple and subtle; excessive 3D effects look unrealistic and jarring.
- [standard] tvOS: leave a safe zone around the foreground layers because focused content may be cropped as the image scales and moves.
- [recommendation] tvOS: always preview layered images with Xcode, Parallax Previewer, or Parallax Exporter during design, and finally on an actual TV.
- [standard] visionOS: create a layered app icon (two to three layers that move at subtly different rates for depth).
- [recommendation] visionOS: prefer vector-based art for 2D images; avoid bitmap content, which may not look good when scaled up.
- [recommendation] visionOS: if rasterized images are necessary, balance quality against performance when choosing resolution (higher resolution = larger file size and may impact runtime performance, especially above @6x); apply high-quality image filtering above @2x.
- [standard] visionOS spatial photos: use stereo HEIC with spatial metadata so visionOS recognizes the photo as spatial and applies treatments that minimize stereo-viewing discomfort.
- [recommendation] visionOS: prefer the feathered glass background effect to display text over spatial photos (adds contrast and blurs detail to reduce discomfort).
- [recommendation] visionOS: take visual comfort into account when making spatial photos from 2D content; metadata like disparity adjustment can cause discomfort from certain viewing positions.
- [standard] visionOS: display spatial photos and spatial scenes in standalone views (sheet or window), not inline with other content; if inline display is unavoidable, provide generous spacing so eyes can adjust to depth changes.
- [recommendation] visionOS: use spatial scenes for specific moments; each can take seconds to generate, avoid showing too many at once, use scroll views, pagination or explicit actions to navigate.
- [recommendation] visionOS: when displaying immersively, prefer minimal UI (single content with small caption and a single Back button, swipe for navigation).
- [recommendation] visionOS: prefer larger spatial scenes centered in the field of view; smaller ones show less parallax.
- [recommendation] watchOS: in general avoid transparency to keep image files small (composite on the same solid background); transparency is necessary for complication images, menu icons and template interface icons so the system knows where to apply color.
- [standard] watchOS: use autoscaling PDFs for a single asset across screen sizes; design for 40mm/42mm at 2x. WatchKit scales: 38mm 90%, 40mm 100%, 41mm 106%, 42mm 100%, 44mm 110%, 45mm 119%, 49mm 119%.

## Immersive experiences
https://developer.apple.com/design/human-interface-guidelines/immersive-experiences
- [standard] visionOS apps launch in the Shared Space (runs alongside other experiences) or a Full Space (runs alone, hiding other experiences); they can transition fluidly between them. In a Full Space you can also show 3D content not bound to a window.
- [standard] Passthrough shows the real world via external cameras. People can press and hold the Digital Crown to recenter content or double-click it to show passthrough.
- [standard] In mixed immersion the system dims nearby content when someone gets too close to a physical object; in progressive/full the system defines a boundary ~1.5 m from the head's initial position, fading the experience and increasing passthrough near it, and replacing immersive visuals with the app icon beyond it (restored on return or recenter).
- [standard] Immersion styles: use dimmed passthrough (black by default, custom tint possible) to focus attention without hiding other apps; `mixed` blends content with passthrough without a boundary; `progressive` partially replaces passthrough and lets people adjust 120-360 degrees (or a custom range) with the Digital Crown; `full` replaces passthrough with a 360-degree environment.
- [recommendation] Offer multiple ways to use the app or game, including support for accessibility features people use to personalize interaction.
- [recommendation] Prefer launching in the Shared Space or using `mixed` immersion; if offering fully immersive or progressive experiences, launch in `mixed` or window-based so people choose when to increase immersion.
- [recommendation] Reserve immersion for meaningful moments and content; not every task benefits from immersion, and not every immersive task needs full immersion. Provide ways to immerse in specific tasks/content (e.g., browse albums in a window, then examine one photo in a Full Space).
- [recommendation] Help people engage with key moments regardless of immersion level using cues like dimming, tinting, motion, scale and Spatial Audio; start subtle and strengthen only when justified.
- [recommendation] Prefer subtle tint colors for passthrough; avoid bright or dramatic tints that distract and diminish immersion.
- [recommendation] Be mindful of visual comfort: place 3D content within the field of view, and display motion in comfortable ways.
- [standard] Choose an immersion style that supports the movements people might make: excessive movement can cause interruptions, so avoid `progressive`/`full` if people may need to move beyond the 1.5 m boundary.
- [recommendation] Avoid encouraging people to move in progressive or fully immersive experiences; for example, let people bring a virtual object closer rather than moving toward it (movement may be unwanted, impossible due to disability, or constrained by surroundings).
- [recommendation] With `mixed`, avoid obscuring passthrough too much; if virtual objects would substantially obscure it, use `full` or `progressive` instead.
- [recommendation] Adopt ARKit to blend custom content with the surroundings; request permission for sensitive data like scene reconstruction.
- [recommendation] Design smooth, predictable transitions when changing immersion; avoid sudden, jarring changes that can be disorienting.
- [recommendation] Let people choose when to enter or exit a more immersive experience; provide a clear action instead of requiring system controls, and avoid sudden unexpected immersion.
- [standard] Indicate the purpose of an exit control: whether it returns to a previous, less immersive context or quits. If exiting quits the app, provide controls to pause or return and save progress first.
- [recommendation] Prefer virtual hands that match familiar characteristics (positions and gestures) so interaction feels natural.
- [recommendation] Use caution when virtual hands are larger than the viewer's: oversized hands can block content, make interaction clumsy and look out of proportion.
- [standard] If hand-tracking data is interrupted, fade out virtual hands and reveal the viewer's own hands rather than leaving frozen hands; fade virtual hands back in when data returns.
- [recommendation] Environment: minimize distracting content (avoid lots of movement or high-contrast detail where focus should be primary; use high quality where important, lower quality and dimming elsewhere).
- [recommendation] Help people distinguish interactive objects: proximity influences whether people try to interact; place interactive objects close.
- [recommendation] Keep animation subtle (drifting clouds, gentle transformations) and never show too much movement near the edges of the field of view.
- [standard] Create an expansive environment regardless of the place depicted; small, restrictive environments can feel claustrophobic.
- [recommendation] Use Spatial Audio for atmosphere, avoid repetition/looping, and lower or stop the soundscape if people play other audio.
- [recommendation] In general avoid a flat 360-degree image to create an environment (it gives little sense of scale); prefer object meshes with lighting and shaders for subtle animation.
- [standard] Help people feel grounded: always provide a ground plane mesh; if a flat 360-degree image is used, add one to feel realistic.
- [recommendation] Minimize asset redundancy; reusing the same assets/models makes an environment feel less realistic.

## Inclusion
https://developer.apple.com/design/human-interface-guidelines/inclusion
- [standard] Design is iterative: examine assumptions about how others think and feel and be open to evolving understanding.
- [recommendation] Use empathy to investigate people's goals and perspectives so content resonates; a perspective is an intersection of shared human characteristics (age, gender identity, race, ethnicity, sexuality, physical/cognitive attributes, disabilities, language and culture, religion, education, opinions, social/economic context).
- [recommendation] Don't frame inclusion as merely avoiding offense: an inoffensive app isn't necessarily an inclusive one.
- [recommendation] Consider the tone of copy from different perspectives; be clear, direct and respectful (an academic tone can seem to welcome only highly educated people).
- [recommendation] Address people directly with *you*/*your*; avoid referring to *the user* or *the player*, which feels distant. Reserve *we*/*our* for the software or company.
- [recommendation] Avoid specialized or technical terms without defining them, and keep definitions easy to find; plain language is easier to read and translate.
- [recommendation] Replace colloquial expressions with plain language: they are often culture-specific, hard to translate, and some have exclusionary origins (e.g., *peanut gallery*, *grandfathered in*).
- [recommendation] Consider carefully before including humor: it is highly subjective, hard to translate, and can confuse, irritate or insult.
- [recommendation] Be approachable: present a clear, straightforward interface and build in ways to learn the app (e.g., an onboarding flow that lets newcomers go step by step while others skip ahead).
- [recommendation] Avoid unnecessary references to specific genders; use gender-neutral nouns and avoid singular pronouns like "his" and "her" so text stays inclusive when localized.
- [recommendation] Avoid referencing gender in avatars, emoji, glyphs or game characters; prefer giving people tools to customize them.
- [recommendation] When depicting a generic person, use a nongendered human image (SF Symbols has many, e.g. `person.crop.circle`, `person.3.fill`, `figure.wave`).
- [recommendation] If gender information is genuinely required (health, legal), offer inclusive options (*nonbinary*, *self-identify*, *decline to state*) and let people specify pronouns.
- [recommendation] Portray a range of human characteristics and activities in copy and images; avoid stereotypical representations (e.g., only male doctors, female nurses) and review depicted settings/objects for affluence or unfamiliarity.
- [recommendation] Avoid basing design on stereotypes or assumptions (e.g., a narrow definition of *family*; security questions tied to college or a first car), which exclude people; prefer universal human experiences.
- [standard] An inclusive app is accessible: support VoiceOver, Display Accommodations, closed captioning, Switch Control, Speak Screen and other accessibility features.
- [standard] Don't assume a disability prevents someone from wanting to enjoy your app; every disability is a spectrum, and everyone can experience permanent, temporary or situational disabilities.
- [recommendation] Avoid images and language that exclude people with disabilities; include people with disabilities when representing people, and avoid language that uses disability to express a negative quality.
- [recommendation] Use people-first language when writing about people with disabilities (describe accomplishments and goals before a disability; find out how someone self-identifies).
- [standard] Prioritize simplicity and perceivability: familiar, consistent interactions and content everyone can perceive by sight, hearing or touch.
- [standard] Internationalize first, then localize; use plain language, avoid unnecessary gender references, represent diverse people, and use SF Symbols (many language-specific glyphs, and glyphs for both LTR and RTL).
- [standard] Be aware of color meaning across cultures (e.g., white meaning death/grief in some places, purity/peace in others) and ensure color communicates the same thing in every localized version.

## Layout
https://developer.apple.com/design/human-interface-guidelines/layout
- [recommendation] Order content by relative importance: people read top to bottom, leading to trailing, so put important items near the top and leading side. Prefer standard system components that adapt to right-to-left languages.
- [recommendation] Align elements to make them easier to scan and use indentation to convey hierarchy: aligned items are perceived as related, indented items as subordinate.
- [recommendation] Group related items using negative space, container shapes or separator lines to show what's related.
- [recommendation] Use progressive disclosure (disclosure triangles, menus, nested views, scrollable sections) so layouts are cleaner and easier to interact with.
- [recommendation] Differentiate controls from content using Liquid Glass rather than a solid/semi-opaque background beneath controls; use a scroll edge effect to elevate controls. Extend full-screen background content underneath sidebars, toolbars and tab bars. Use a background extension effect (flipped, blurred image) when components cover important parts of a background image.
- [standard] Adapt to device/system characteristics: size classes, screen sizes, orientations and aspect ratios, Dynamic Island, external displays/Display Zoom/resizable windows, text-size changes, and locale features (LTR/RTL, formatting, font variation, text length).
- [recommendation] Design a layout that adapts gracefully and consistently: respect system-defined safe areas, margins and guides, and use layout modifiers to fine-tune placement. Even orientation-locked apps should resize well.
- [standard] Be prepared for text-size changes: support Dynamic Type by adjusting the layout (stack horizontally adjacent views vertically, let rows grow so text isn't cropped or overlapping).
- [recommendation] Preview on multiple devices with different size classes, localizations and text sizes; test the largest and smallest layouts first, using a simulated device in Device Hub to check clipping.
- [recommendation] When display context changes, scale background artwork to fill the screen rather than changing its aspect ratio (it may need to extend beyond typical visible bounds).
- [standard] Size classes: horizontal = compact (narrow) or regular (wide); vertical = compact (short) or regular (tall). The system sets them from device type, window configuration and multitasking state.
- [standard] Determine layout from size classes, not device type or orientation, because only size classes describe available space; they also let layouts adapt to resizable windows (iPad multitasking, iPhone Mirroring, macOS).
- [recommendation] Consider all combinations of size classes: a layout designed only for landscape iPhone or only compact portrait may waste or lack space elsewhere.
- [recommendation] Keep functionality the same as size classes change while keeping layout changes recognizable and familiar to the platform; you may reveal more functionality in larger spaces (e.g., switch from tab bar to sidebar) but don't change what the app does. The idiom remains the same while resizing.
- [standard] A layout guide defines a rectangular region for positioning, aligning and spacing content; safe areas define the region not covered by hardware features or system UI (toolbar, tab bar, status bar) and must be respected so content isn't obstructed.
- [standard] macOS: avoid placing controls or critical information at the bottom of a window, since people often move windows so the bottom edge is below the screen.
- [standard] macOS: avoid displaying content behind the camera housing at the top edge of the window.
- [standard] tvOS: adhere to the safe area: inset primary content 60 pt from top and bottom, 80 pt from the sides, so content stays visible despite TV compatibility settings or overscan cropping.
- [recommendation] tvOS: include appropriate padding between focusable elements; elements get bigger when focused, so make sure they don't overlap important information.
- [standard] tvOS grids: use the specified unfocused content widths with 40 pt horizontal spacing and 100 pt minimum vertical spacing (2-col 860 pt, 3-col 560, 4-col 410, 5-col 320, 6-col 260, 7-col 217, 8-col 184, 9-col 160).
- [recommendation] tvOS: include additional vertical spacing for titled rows; use consistent spacing; make partially hidden content symmetrical on each side.
- [recommendation] visionOS: in general support resizing windows and volumes; make the layout adapt, keep content horizontally centered at large sizes, and use min/max sizes to avoid overlap or unwieldiness, not to prevent resizing.
- [recommendation] visionOS: use 3D content sparingly in windows, inset so it doesn't collide with content/controls or appear outside the window edge; use a volume or immersive space for larger 3D models.
- [recommendation] visionOS: display supplemental content in an adjacent window, not in an ornament (ornaments are best for app-specific controls like toolbars and playback controls).
- [recommendation] visionOS: leave enough space around controls to be clearly identifiable and to keep the hover effect from obscuring content; for example, place button centers at least 60 points apart.
- [recommendation] watchOS: avoid more than two or three controls side by side (generally no more than three glyph buttons or two text buttons in a row); let text buttons span the full width when possible.
- [recommendation] watchOS: support autorotation in views people might want to show others (e.g., an image or QR code), instead of letting the display sleep.

## Materials
https://developer.apple.com/design/human-interface-guidelines/materials
- [standard] Apple platforms have two material types: Liquid Glass (dynamic, unifies the design language, presents controls and navigation without obscuring content) and standard materials (visual differentiation within the content layer).
- [standard] Don't use Liquid Glass in the content layer; it works best as a distinct functional layer for controls and navigation. Use standard materials for content-layer elements like app backgrounds. Exception: content-layer controls with a transient interactive element (sliders, toggles) can take a Liquid Glass appearance when activated.
- [recommendation] Use Liquid Glass effects sparingly: standard components already adopt it; overusing it in custom controls distracts from content. Limit it to the most important functional elements.
- [standard] Only use clear Liquid Glass for components over visually rich backgrounds.
- [standard] Use the regular Liquid Glass variant when background content might create legibility issues or when components have significant text (alerts, sidebars, popovers); regular blurs and adjusts luminosity of the background. Most system components use it.
- [recommendation] Use the clear variant over media backgrounds (photos, videos) to prioritize visibility of rich content.
- [recommendation] With clear Liquid Glass: if the underlying content is bright, consider a dark dimming layer at 35% opacity; if it's sufficiently dark (or you use AVKit playback controls that dim themselves), no dimming layer is needed.
- [recommendation] Choose standard materials and effects by semantic meaning and recommended usage, not the apparent color they impart, because system settings can change their appearance.
- [standard] Ensure legibility by using vibrant colors on top of materials; system-defined vibrant colors stay appropriate across contexts.
- [recommendation] Consider contrast and separation when choosing a material: thicker (more opaque) materials improve contrast for fine text; thinner (more translucent) materials help people retain context of the background.
- [standard] iOS/iPadOS: four standard materials (ultra-thin, thin, regular, thick) for the content layer; vibrant label/fill/separator colors are designed per material. Default vibrancy has highest contrast, quaternary lowest; in general avoid quaternary on thin and ultra-thin materials because contrast is too low.
- [recommendation] macOS: choose when to allow vibrancy in custom views and controls, testing in varied contexts; choose a blending mode (behind window or within window) that complements the design.
- [standard] tvOS: standard material thickness recommends: ultraThin for full-screen views needing a light scheme; thin for overlays that partially obscure content needing a light scheme; regular for overlays that partially obscure content; thick for overlays needing a dark scheme.
- [recommendation] visionOS: prefer translucency to opaque colors in windows; opacity blocks the view and makes people feel constricted. The glass material is unmodifiable and adapts automatically (no distinct Dark Mode setting).
- [recommendation] visionOS: if a custom component needs a system material: thin for interactive elements (buttons, selected items); regular to separate sections (sidebar, grouped table); thick for a dark element that stays distinct on a regular background.
- [standard] visionOS vibrancy: label for standard text, secondaryLabel for descriptive text (footnotes, subtitles), tertiaryLabel for inactive elements that don't need high legibility.
- [recommendation] watchOS: use materials to provide context in full-screen modal views; don't remove or replace default modal sheet material backgrounds.

## Motion
https://developer.apple.com/design/human-interface-guidelines/motion
- [recommendation] Add motion purposefully, supporting the experience without overshadowing it; gratuitous or excessive animation distracts and can feel physically uncomfortable.
- [standard] Make motion optional: never use it as the only way to communicate important information; supplement visual feedback with haptics and audio.
- [recommendation] Strive for realistic feedback motion that follows people's gestures and expectations (a view revealed by sliding down shouldn't dismiss by sliding sideways).
- [recommendation] Aim for brevity and precision in feedback animations; short, precise animation feels lightweight and conveys information effectively.
- [recommendation] In apps, generally avoid adding motion to frequently repeated UI interactions; the system already animates standard elements.
- [standard] Let people cancel motion; don't make people wait for an animation to finish before acting, especially one they'll experience repeatedly.
- [recommendation] Consider animated SF Symbols (SF Symbols 5 or later) where it makes sense.
- [recommendation] Games: aim for a consistent 30-60 fps for a smooth experience, and enable good default settings per platform so people can enjoy the game without changing settings first.
- [recommendation] Games: let people customize the visual experience to optimize performance or battery life (e.g., power modes when external power is connected).
- [recommendation] visionOS: as much as possible, avoid motion at the edges of the field of view; peripheral motion is distracting and can cause discomfort. If necessary, keep the moving object's brightness similar to the rest of the visible content.
- [recommendation] visionOS: when showing movement of large virtual objects, increase translucency or lower contrast so people don't perceive themselves or their surroundings as moving; consider keeping windows small since moving large objects can still cause discomfort.
- [recommendation] visionOS: use fades when relocating an object if the movement communicates nothing useful (fade out, move, fade in).
- [recommendation] visionOS: in general avoid letting people rotate a virtual world; it upsets stability. Use instantaneous directional changes during a quick fade-out instead.
- [recommendation] visionOS: consider giving people a stationary frame of reference; visual movement contained in a static area is easier to handle than the whole area appearing to move.
- [recommendation] visionOS: avoid sustained oscillation, especially around 0.2 Hz (people are very sensitive to it); if needed, keep amplitude low and consider translucency.
- [standard] watchOS: all layout- and appearance-based animations include built-in easing at start and end that can't be turned off or customized; use SwiftUI (or WatchKit for interface image sequences).

## Privacy
https://developer.apple.com/design/human-interface-guidelines/privacy
- [standard] When submitting an app you must provide details about privacy practices and privacy-relevant data collected so the App Store can show them on the product page; people use these details to decide before downloading.
- [recommendation] Request access only to data you actually need; asking for more than a feature needs, or before someone shows interest in it, makes it hard to trust the app. Make permission requests as specific as possible so people have precise control.
- [recommendation] Be transparent about how the app collects and uses data; respect choices like Hide My Email and Mail Privacy Protection, and understand your app-tracking obligations.
- [recommendation] Process data on the device where possible (e.g., Apple Neural Engine, custom CreateML models) to avoid round trips to a remote server.
- [recommendation] Adopt system-defined privacy protections and follow security best practices (e.g., CloudKit encryption and key management).
- [standard] You must request permission to access: personal data (location, health, financial, contact, other identifying info); user-generated content (emails, messages, calendar, contacts, gameplay, Apple Music activity, HomeKit data, audio/video/photo); protected resources (Bluetooth, home automation, Wi-Fi, local networks); device capabilities (camera, microphone); ARKit data in a visionOS Full Space (hand tracking, plane estimation, image anchoring, world tracking); the advertising identifier for tracking.
- [standard] Request permission only when the app clearly needs it; ideally when people actually use the feature that requires it (e.g., a location button rather than an up-front alert).
- [standard] Avoid requesting permission at launch unless the data is required for the app to function (e.g., a navigation app needing location).
- [standard] Write a purpose string that briefly, completely and specifically describes how the app uses the data: sentence case, active voice, no passive voice, easy to understand, period at the end. Active ("The app records during the night to detect snoring sounds.") is right; vague passive ("Microphone access is needed for a better experience.") or bare imperative ("Turn on microphone access.") is wrong.
- [standard] Pre-alert custom screens/windows: include only one button and make clear it opens the system alert; title it something like "Continue" or "Next", not "Allow" (which manipulates people toward allowing).
- [standard] Don't include additional actions (cancel, close) in the custom screen unless needed for legal consent.
- [standard] For tracking: display the system-provided alert before collecting any tracking data; never precede it with a custom screen that could confuse or mislead. Prohibited designs cause App Store rejection: incentives, screens that imitate a request, images of the alert, annotating the screen behind the alert. A consent screen to comply with local privacy laws before/after the AppTrackingTransparency alert is allowed.
- [recommendation] Consider the location button (iOS, iPadOS, watchOS) to give people a lightweight way to share location for specific features, especially if people often grant Allow Once. You can customize its title, filled/outlined glyph, colors and corner radius; other attributes can't be changed and the system warns about contrast/translucency problems. If the system finds consistent problems with a customized button, the app won't get location when tapped.
- [standard] You are responsible for text fitting in the location button without truncation at all accessibility text sizes and when translated.
- [recommendation] Avoid relying solely on passwords for authentication: prefer passkeys; if passwords remain, require two-factor authentication and use biometrics (Face ID, Optic ID, Touch ID) for logged-in apps.
- [standard] Store sensitive information in a keychain.
- [standard] Never store passwords or other secure content in plain-text files, even with restricted file permissions.
- [standard] Avoid inventing custom authentication schemes; prefer passkeys, Sign in with Apple or password autofill.
- [standard] macOS: sign your app with a valid Developer ID if distributing outside the store.
- [standard] macOS: protect people's data with app sandboxing; all Mac App Store apps require sandboxing.
- [recommendation] macOS: avoid assumptions about who is signed in; fast user switching means multiple people may be active.
- [standard] visionOS: ARKit doesn't send data to apps in the Shared Space; a Full Space is required. Plane Estimation, Scene Reconstruction, Image Anchoring and Hand Tracking require permission.
- [standard] visionOS: user input is private by design: hover effects give feedback without exposing where someone looks. The back camera provides blank input (compatibility only); the front camera feeds spatial Personas only with permission. If bringing an iOS/iPadOS app with camera features to visionOS, remove them or offer content import instead.

## Right to left
https://developer.apple.com/design/human-interface-guidelines/right-to-left
- [standard] System-provided frameworks support RTL by default and flip standard components automatically; using system elements and standard layouts may require no change.
- [standard] Adjust text alignment to match interface direction if the system doesn't do it automatically (mirror the alignment).
- [standard] Align a paragraph (three or more lines) based on its language, not the current context; keep one- and two-line blocks aligned to the reading direction of the context.
- [standard] Use a consistent alignment for all text items in a list, reversing all items even those in a different script.
- [standard] Don't reverse the order of numerals within a specific number (e.g., "541", phone numbers, card numbers) regardless of language.
- [standard] Reverse the order of numerals that show progress or counting direction to match a flipped control; never flip the numerals themselves. Also reverse sequences used to communicate order.
- [standard] Flip controls that show progress from one value to another (sliders, progress indicators), and reverse the positions of glyphs depicting the start/end values.
- [standard] Flip controls that help people navigate or access items in fixed order (back button points right in RTL; next/previous flip).
- [standard] Preserve the direction of a control that refers to an actual direction or points to an onscreen area ("to the right" always points right).
- [recommendation] Visually balance adjacent Latin and RTL scripts: when all-caps Latin sits next to Arabic/Hebrew, increase the RTL font size by about 2 points.
- [standard] Avoid flipping photographs, illustrations and general artwork: it often changes meaning and may violate copyright; create a new version if reading direction is intrinsic.
- [standard] Reverse the positions of images when their order is meaningful (chronological, alphabetical, favorites) to preserve the meaning.
- [standard] When using SF Symbols you get RTL variants and Arabic/Hebrew localized symbols; custom symbols can specify directionality.
- [standard] Flip interface icons that represent text or reading direction; consider a localized version of an icon that displays actual text (SF Symbols offers Latin/Hebrew/Arabic versions of signature, rich text, I-beam, etc.). If an icon uses letters for a concept unrelated to reading/writing, consider an alternative without text.
- [standard] Flip an interface icon that shows forward or backward motion, because people interpret motion in their reading direction as forward.
- [standard] Don't flip logos or universal signs and marks (e.g., checkmark): it confuses people and can have legal repercussions.
- [standard] In general, avoid flipping icons depicting real-world objects (e.g., a clock, a right-handed tool) unless the object indicates directionality.
- [standard] Before flipping a complex custom icon, consider its components and overall balance: some components (badges, slashes, magnifying glasses) follow the visual language regardless of localization; flip a badge that represents actual UI or if it modifies meaning while preserving balance; if a component implies handedness (a tool), preserve the tool's orientation while flipping the base if needed.

## SF Symbols
https://developer.apple.com/design/human-interface-guidelines/sf-symbols
- [standard] Symbols can convey an object or concept wherever interface icons can appear (toolbars, tab bars, context menus, text). Availability varies by OS version; symbols introduced in a given year aren't available in earlier systems.
- [standard] Understand the terms: symbols (or confusingly similar images) are prohibited in app icons, logos, or any other trademarked use.
- [standard] Rendering modes: monochrome (one color for all layers), hierarchical (one color with per-layer opacity for depth), palette (two or more colors, one per layer; with only two colors the secondary and tertiary share one), multicolor (intrinsic colors that enhance meaning, e.g., green leaf, red trash.slash).
- [recommendation] Using system-provided colors ensures symbols adapt to accessibility accommodations and appearance modes like vibrancy and Dark Mode.
- [recommendation] Confirm that a symbol's rendering mode works well in every context (size, background contrast); the automatic setting gives the preferred mode but check legibility.
- [standard] Gradients (SF Symbols 7+): gradient rendering generates a smooth linear gradient from a single source color; works across rendering modes, system/custom colors and custom symbols, at any size, best at larger sizes.
- [standard] Variable color represents a characteristic that changes over time (capacity, strength) by applying color to different layers at thresholds between 0 and 100%, regardless of rendering mode.
- [standard] Use variable color to communicate change, not depth; use hierarchical rendering for depth and visual hierarchy.
- [standard] Weights: nine symbol weights (ultralight to black) match San Francisco weights for precise matching with adjacent text. Scales: small, medium (default), large, defined relative to the SF font cap height; a scale adjusts emphasis without disrupting weight matching.
- [standard] Design variants: outline (most common, resembles text), fill (solid areas, more emphasis, good for iOS tab bars, swipe actions and accent-colored selection), slash, and enclosing shapes (circle, square, rectangle) which can combine with outline/fill; enclosing shapes can improve legibility at small sizes. Many views choose the variant automatically (tab bar prefers fill, toolbar prefers outline).
- [standard] Language/script variants (Latin, Arabic, Hebrew, Hindi, Thai, Chinese, Japanese, Korean, Cyrillic, Devanagari, several Indic numeral systems) adapt automatically when the device language changes.
- [standard] Animations (appear, disappear, bounce, scale, pulse, variable color, replace, Magic Replace, wiggle, breathe, rotate, draw on/off) work on all symbols in all rendering modes, weights and scales, and on custom symbols. Playback can run once or repeat until a condition is met, and behaviors like speed and autoreverse can be customized.
- [recommendation] Apply symbol animations judiciously: too many animations overwhelm the interface and distract people.
- [recommendation] Make sure animations serve a clear purpose in communicating the symbol's intent; consider how people might interpret an animation or combination and whether it might confuse.
- [recommendation] Use symbol animations to communicate information more efficiently, providing visual feedback without taking much visual space.
- [recommendation] Consider the app's tone when adding animations, aligning with brand identity and overall style.
- [standard] Custom symbols: start from a similar symbol's template and modify it in a vector editor. Respect the copyrighted symbol restriction: Apple product/feature symbols can be displayed but not customized (Info-icon badge in the app; the inspector describes usage restrictions).
- [standard] Annotate layers to assign colors or hierarchy levels (primary, secondary, tertiary); you can use a different rendering mode in each instance.
- [standard] Use the template as a guide for detail, optical weight, alignment, position and perspective; strive for symbols that are simple, recognizable, inclusive, and directly related to the action or content.
- [standard] Assign negative side margins if necessary to aid optical horizontal alignment when a symbol contains a badge or other width-increasing elements, following the configuration naming pattern (e.g., "left-margin-Regular-M").
- [standard] Optimize layers for animations: annotate layers in the SF Symbols app; Z-order determines the color order of variable color; choose front-to-back or back-to-front; animate layer groups so related layers move together.
- [standard] Test custom symbols with all animation presets; consider drawing with whole shapes (e.g., draw the full left person and an offset path annotated as an erase layer instead of a cutout) to preserve layer information.
- [standard] Avoid custom symbols that include common variants like enclosures or badges; use the component library to create them while staying consistent with SF Symbols.
- [standard] Provide alternative text labels (accessibility descriptions) for custom symbols so VoiceOver can describe them.
- [standard] Don't design replicas of Apple products: they are copyrighted; also you can't customize a symbol identified as representing an Apple feature or product.

## Spatial layout
https://developer.apple.com/design/human-interface-guidelines/spatial-layout
- [standard] Field of view is the space visible without moving the head; it varies per person (Light Seal configuration, peripheral acuity), and the system doesn't provide information about a person's field of view.
- [recommendation] Center important content within the field of view; keep it centered and avoid distracting motion or bright, high-contrast objects in the periphery.
- [standard] Avoid anchoring content to the wearer's head: it can feel stuck, confined and uncomfortable, especially if it obscures passthrough and reduces the stability of surroundings. Anchor content in space so people can look around naturally.
- [recommendation] Provide visual cues that accurately communicate depth; missing or conflicting cues can cause visual discomfort.
- [recommendation] Use depth to communicate hierarchy: objects appear to stand out from surrounding content; people also notice changes in depth (a sheet coming forward as a window recedes).
- [recommendation] In general, avoid adding depth to text: hovering text is hard to read, slows people down and can cause vision discomfort.
- [recommendation] Make sure depth adds value: use it to clarify and delight where it matters, not everywhere. It suits large, important elements (tab bar, toolbar) but may not work on small objects (a button's symbol can become less legible). Review how often you use different depths: people must refocus their eyes for each depth change, which can be tiring.
- [standard] Dynamic scale: visionOS automatically increases a window's scale as it moves away and decreases it as it moves closer, so it appears the same size at all distances. Fixed scale: an object keeps its scale regardless of distance and appears smaller farther away.
- [recommendation] Consider fixed scale when you want a virtual object to look exactly like a physical object (e.g., life-size product); prefer applying it sparingly, for noninteractive objects, because interactive content needs to scale to remain usable.
- [recommendation] Avoid displaying too many windows: they can obscure surroundings, feel overwhelming or constricting, and make relocating an app cumbersome.
- [recommendation] Prioritize standard, indirect gestures (no need to move the hand into view) over direct gestures (touching the object, tiring especially at or above eye level); reserve direct gestures for nearby objects inviting close inspection for short periods.
- [standard] Rely on the Digital Crown to help people recenter windows in their field of view; the app doesn't need to support this.
- [standard] Include enough space around interactive components so looking at them is easy and comfortable: for example, place regular-size buttons at least 60 points apart, leaving 16 points or more between them; don't let controls overlap other interactive elements or views.
- [recommendation] Let people use the app with minimal or no physical movement unless movement is essential.
- [recommendation] Use the floor to place a large immersive experience: align content that extends up from the floor to a flat horizontal plane so it blends with the surroundings.

## Typography
https://developer.apple.com/design/human-interface-guidelines/typography
- [standard] Use font sizes most people can read easily; follow recommended default/minimum text sizes for both custom and system fonts: iOS/iPadOS 17 pt default, 11 pt min; macOS 13/10; tvOS 29/23; visionOS 17/12; watchOS 16/12.
- [recommendation] Thin font weights reduce legibility; if using a thin custom font, aim larger than recommended sizes.
- [standard] Test legibility in different contexts (e.g., game text on each platform); if hard to read, use a larger size, increase contrast, or choose a typeface designed for legibility like the system fonts.
- [recommendation] In general, avoid light font weights (Ultralight, Thin, Light), especially for small text; prefer Regular, Medium, Semibold or Bold.
- [recommendation] Adjust weight, size and color to emphasize information and convey hierarchy, and keep the relative hierarchy intact when people change text size.
- [recommendation] Minimize the number of typefaces used, even in heavily customized interfaces; mixing too many obscures hierarchy and hurts readability.
- [recommendation] Prioritize important content when responding to text-size changes: people enlarging text care about the content, not every word (e.g., tab titles or transient damage values need not grow).
- [standard] Apple provides San Francisco (SF Pro, SF Compact, SF Arabic, SF Armenian, SF Georgian, SF Hebrew, SF Mono, plus rounded variants) and New York (serif); both are variable fonts with dynamic optical sizing, weights from Ultralight to Black, and SF widths like Condensed and Expanded. SF Symbols use equivalent weights for weight matching with text.
- [recommendation] Consider using the built-in text styles: they convey hierarchy via size and weight and ensure Dynamic Type and larger accessibility sizes are supported.
- [recommendation] Modify built-in text styles with symbolic traits (e.g., bold) if necessary; adjust leading for readability or space: loose leading for wide columns/long passages, tight leading when height is constrained (e.g., list rows), but avoid tight leading for three or more lines.
- [standard] Use the system font APIs (e.g., SwiftUI Font.Design); don't embed system fonts in the app.
- [recommendation] If needed, adjust tracking in interface mockups: the running system font adjusts tracking dynamically at every size, so mockups may need manual tracking (see tracking values).
- [standard] Make sure custom fonts are legible at various distances and conditions, guided by the minimum sizes for styles and weights.
- [standard] Implement accessibility features for custom fonts: system fonts automatically support Dynamic Type and respond to Bold Text; custom fonts must do the same (or provide another way for players to adjust text size).
- [standard] Make sure the layout adapts to all font sizes: verify text and glyphs are legible at all sizes, testing with Larger Accessibility Text Sizes enabled.
- [standard] Increase the size of meaningful interface icons as font size increases; SF Symbols scale automatically with Dynamic Type.
- [standard] Keep text truncation to a minimum as font size increases: aim to show as much useful text at the largest accessibility size as at the largest standard size; avoid truncating text in scrollable regions unless people can open a separate view; configure labels to use as many lines as needed.
- [recommendation] Consider adjusting the layout at large font sizes: use a stacked layout, reduce columns, to avoid crowding, truncation and overlap.
- [standard] Maintain a consistent information hierarchy regardless of font size (keep primary elements toward the top even at very large sizes).
- [standard] Platform fonts: SF Pro is the system font on iOS, iPadOS, macOS (NY available for Mac Catalyst), tvOS, visionOS and watchOS; watchOS system font is SF Compact (SF Compact Rounded in complications). macOS doesn't support Dynamic Type.
- [recommendation] macOS: when necessary, use dynamic system font variants (control content, label, menu, menu bar, message, palette, title, tool tips, document text, monospaced document text, bold system, system) to match standard controls.
- [recommendation] visionOS: in general prefer 2D text: more visual depth makes text harder to read; a little 3D can be fun but readable content should have little or no depth.
- [standard] visionOS: make sure text looks good and stays legible when scaled; maximize contrast between text and its container's background (system default is white for strong contrast with the default material); if text isn't on a background, consider making it bold rather than adding a shadow (there may be no surface to cast it on and you can't predict the right shadow in the current Environment).
- [standard] visionOS: keep text facing people as much as possible: use billboarding for text associated with a point in space (e.g., a label over a 3D object) so the baseline stays perpendicular to the line of sight; otherwise it can become unreadable from oblique angles.
- [standard] Specifications: Dynamic Type size tables for iOS/iPadOS (xSmall through xxxLarge plus AX1-AX5), macOS, tvOS, watchOS (plus AX sizes), with per-style weight, size, leading and emphasized weight; SF Pro/SF Pro Rounded tracking values by point size; system text styles are formable with symbolic traits (e.g., bold).

## Writing
https://developer.apple.com/design/human-interface-guidelines/writing
- [recommendation] Determine the app's voice: who you're talking to and what vocabulary is familiar; decide how people should feel (trust and stability for banking, excitement for a game). Keep a list of common terms to make language consistent.
- [recommendation] Match tone to context: vary it by what people are doing (e.g., a fall-detection message is direct; an activity milestone is light and congratulatory).
- [standard] Be clear: choose words that are easily understood, check that every word needs to be there, use fewer words when possible, and read it aloud when in doubt.
- [standard] Write for everyone: use simple, plain language, write with accessibility and localization in mind, and avoid jargon and gendered terminology.
- [recommendation] Consider each screen's purpose: put the most important information first, format text to be easy to read, split multiple ideas across screens, and think about information flow.
- [standard] Be action oriented: use active voice and clear labels; for buttons and links, use a verb (e.g., "Send" over "Let's do it!"); avoid "Click here" in favor of descriptive link text, especially for screen-reader users.
- [recommendation] Build language patterns: consistency builds familiarity and makes writing easier.
- [standard] Adopt capitalization rules that fit the app's style and apply them consistently (title case is more formal, sentence case more casual); choose a style per UI element type.
- [standard] Give clear guidance and use consistent language in multistep processes: decide on labels for actions moving between steps ("Get Started", "Continue", "Next"), and mark completion with "Done".
- [recommendation] Use possessive pronouns (my, your) sparingly: they're often unnecessary ("Favorites" vs "Your Favorites"); if used, use them consistently and don't switch perspectives. Avoid "we" altogether: it may be unclear who "we" is, especially in errors ("We're having trouble loading this content" vs "Unable to load content").
- [standard] Write for how people use each device: describe gestures correctly per device (don't say "click" on a touch device where you mean "tap"); small screens (iPhone, Apple Watch) require brevity; TV screens are often shared and viewed from a distance, requiring brief, large text.
- [recommendation] Provide clear next steps on blank screens: guide actions and offer a button or link; empty states are usually temporary so don't show crucial information that could disappear.
- [standard] Write clear error messages: help people avoid errors first; when necessary, show the message as close to the problem as possible, avoid blame, and explain how to fix it ("Choose a password with at least 8 characters" beats "That password is too short"). Avoid interjections like "oops!" which can sound insincere. If language can't fix a widespread error, rethink the interaction.
- [recommendation] Choose the right delivery method for a message based on urgency, importance, the context in which it will be seen, whether it needs immediate action and how much supporting info is needed; use a tone appropriate to the situation.
- [standard] Keep settings labels clear and simple: label them practically and add an explanation if needed, describing what happens when turned on (people can infer the opposite). Provide a direct link or button to a setting rather than describing its location.
- [standard] Show hints in text fields: label all fields clearly and use hint or placeholder text (e.g., "name@example.com" or "Your name") to show format; show errors next to the field and instruct how to enter information correctly ("Use only letters for your name" rather than "Don't use numbers or symbols"); avoid robotic, unhelpful errors like "Invalid name".

---

# Patterns

## Charting data
https://developer.apple.com/design/human-interface-guidelines/charting-data
- [recommendation] Use a chart when you want to highlight important information about a dataset; charts are visually prominent, so clearly communicate what people can learn from the data they care about.
- [standard] Keep a chart simple and let people choose when to see additional details; too much data is visually overwhelming and obscures the relationships. Offer gradual revelation (different levels of detail or subsets), possibly several versions of the chart each with more functionality.
- [standard] Make every chart accessible: provide both accessibility labels that describe values and components, and accessibility elements that help people interact with the chart.
- [recommendation] In general, prefer common chart types (bar, line) that people already know how to read.
- [recommendation] If a chart presents data in a novel way, help people learn how to interpret it (e.g., the Activity rings animate individually to show how each maps to move, exercise, stand).
- [recommendation] Examine the data from multiple levels or perspectives (macro for totals/averages, mid-level for subsets, individual points for specific values) and display what enhances the chart.
- [recommendation] Aid comprehension with descriptive text: titles, subtitles and annotations emphasize the most important information and can highlight takeaways; a headline summary helps at a glance, but doesn't replace accessibility labels.
- [recommendation] Match the chart's size to its functionality, topic and level of detail: large enough for details and labels, expansive enough for the interactivity you support; a small chart can offer glanceable info or a preview of a larger view.
- [recommendation] Prefer consistency across multiple charts that serve a similar purpose, deviating only to highlight meaningful differences; consistency lets learning transfer between charts.
- [standard] Maintain continuity among multiple charts using the same data: use one chart type and consistent colors, annotations, layouts and text so people know the dataset is the same (e.g., a small trend chart and its expanded version share style, colors, marks and annotations).

## Collaboration and sharing
https://developer.apple.com/design/human-interface-guidelines/collaboration-and-sharing
- [recommendation] Place the Share button in a convenient location like a toolbar so sharing or collaboration is easy to start; system share sheets handle file-sharing method and permissions (or use ShareLink in SwiftUI).
- [recommendation] If necessary, customize the share sheet/popover to offer the file-sharing types the app supports (e.g., "send copy" support with CloudKit, iCloud Drive or custom collaboration objects).
- [standard] Write succinct phrases that summarize supported sharing permissions (e.g., "Only invited people can edit", "Everyone can make changes"); the system uses the summary in a button that reveals the sharing options.
- [recommendation] Provide a simple set of sharing options that streamline collaboration setup (who can access, edit vs. read, whether collaborators can invite), keeping custom choices to a minimum and grouped for at-a-glance understanding.
- [standard] Prominently display the Collaboration button as soon as collaboration starts; the system button reminds people the content is shared and who's sharing it, so it works well next to the Share button.
- [recommendation] Provide custom actions in the collaboration popover only if needed: offer only the most essential items alongside collaborators/communication buttons and the shared-file management button.
- [recommendation] If it makes sense, customize the title of the modal view's collaboration-management button ("Manage Shared File" by default).
- [recommendation] Consider posting collaboration event notifications in Messages, choosing the event type (content or membership change, mention) and including a universal link to the relevant view.
- [standard] To offer Messages integration and system sharing with a custom collaboration infrastructure, the app must also support universal links.
- [recommendation] visionOS: screen sharing streams the current window to collaborators by default in the Shared Space; if someone transitions to a Full Space during sharing, the stream for others pauses until the app returns.

## Drag and drop
https://developer.apple.com/design/human-interface-guidelines/drag-and-drop
- [standard] Drag and drop moves or copies content from a source to a destination. As a general rule, dropping within the same container moves, dropping in a different container copies, and dragging between apps always copies.
- [recommendation] Support drag and drop throughout the app as much as possible: people are familiar with it and try it everywhere. System components like text fields and text views support it built in.
- [standard] Offer alternative ways to accomplish drag-and-drop actions (e.g., menu commands to copy and move an item); in iOS/iPadOS use accessibility APIs to identify sources and destinations for assistive technologies.
- [standard] Decide deliberately when dragging within the app moves vs. copies: a move makes sense for the same container, a copy for different containers. Prefer the behavior most people expect and least likely to cause frustration or data loss.
- [recommendation] Support multi-item drag and drop when it makes sense (selecting multiple items and dragging as a group; iPadOS lets people add items mid-drag).
- [recommendation] Prefer letting people undo a drag-and-drop operation; alternatively ask for confirmation before an irreversible drop (e.g., Finder confirms dragging into a write-only folder), or offer a way to reverse the result (e.g., cancel photo sharing).
- [recommendation] Consider offering multiple versions of dragged content ordered from highest to lowest fidelity (e.g., PDF vector, lossless PNG, lossy JPEG; native chart object then an image of it) so the destination can pick the best it accepts.
- [recommendation] Consider supporting spring loading, where dragging content over controls like buttons or segmented controls activates them.
- [standard] Display a drag image as soon as people drag a selection about three points, ideally a translucent representation so it's distinguishable from the original and destinations remain visible; keep it until the drop.
- [recommendation] If it adds clarity, modify the drag image to predict the result (e.g., expand to the default insertion size) and use drag flocking to group multiple items; avoid a constantly and radically changing drag image.
- [standard] Show whether a destination can accept dragged content (e.g., an insertion point or highlight only when accepted, a `circle.slash` "not allowed" image when not), only while the content is above the destination, and help identify one destination at a time when there are several.
- [standard] When dropping on an invalid destination or when the drop fails, give visual feedback (item returns to the source if visible, or scales up and fades out).
- [recommendation] Scroll a destination's contents when necessary: a scrolling container can auto-scroll as the item moves over it, and should stop when the drag leaves the container.
- [standard] When there's a choice, accept the richest version of dropped content the app can handle.
- [standard] Extract only the relevant portion of dropped content if necessary (e.g., Mail takes only name and address from a contact).
- [standard] With a physical keyboard, check the Option key at drop time: holding Option forces a within-container drag to copy, and releasing it before the drop makes it a move.
- [standard] Provide feedback when dropped content needs time to transfer (progress indicator, placeholder at the drop location) or initiates a task (show it began and keep people informed of progress).
- [standard] Apply appropriate styling to dropped text: preserve original attributes if source and destination support the same styles, otherwise apply the destination's style.
- [standard] After a drop, keep the content selected in the destination and update the source: same-container move removes the original; same-container copy removes selection from the original; dragging to a different container deselects in the source.
- [standard] iOS/iPadOS: let people perform multiple simultaneous drag activities (adding items to an in-progress drag with flocking feedback and accepting multiple simultaneous drops).
- [recommendation] macOS: consider letting people drag content into the Finder, presenting it in a format the app can open later (e.g., `.ics`) or as a clipping (a temporary container for dragged content, unrelated to the Clipboard).
- [standard] macOS: let people drag selected content from an inactive window (background selection) without first activating it, and when possible let them drag individual items without affecting an existing background selection.
- [recommendation] macOS: consider a badge (small filled oval with a count) during multi-item drags, updating it if a destination accepts only a subset.
- [recommendation] macOS: consider changing the pointer to indicate the result (copy, drag link, disappearing item, operation not allowed).
- [recommendation] macOS: as much as possible, let people select and drag content in a single motion.
- [recommendation] visionOS: when possible, launch the app to handle content people drop into empty space (e.g., a dropped URL opens Safari; Quick Look content opens Quick Look).

## Entering data
https://developer.apple.com/design/human-interface-guidelines/entering-data
- [recommendation] Pre-gather as much information as possible to minimize the data people must supply, and support all available input methods so people choose what works for them.
- [standard] Get information from the system whenever possible (settings, or with permission: location, calendar) instead of asking.
- [standard] Be clear about the data you need: use a prompt in a text field (e.g., "username@company.com"), an introductory label (e.g., "Email"), or reasonable prefilled defaults to speed entry.
- [standard] Use a secure text-entry field for sensitive data (obscure input, typically a filled circle per character); in tvOS a digit entry view can obscure numerals. In visionOS, system text fields show entered data to the wearer but not to others (secure fields blur during AirPlay).
- [standard] Never prepopulate a password field; ask people to enter it or use biometric/keychain authentication.
- [recommendation] When possible, offer choices instead of text entry: picking from lists is usually easier and more efficient, so consider a picker, menu or other selection component.
- [recommendation] As much as possible, let people drag and drop or paste data, which eases entry and feels integrated with the system.
- [standard] Dynamically validate field values: verify as soon as people enter them and give feedback immediately so errors can be corrected right away; for numeric data consider a number formatter that restricts input to numbers and can display decimals, percentages or currency.
- [standard] When data is required, make sure people understand they must provide it before proceeding (e.g., enable a Next/Continue button only after required fields are filled).
- [recommendation] macOS: consider an expansion tooltip to show the full version of clipped or truncated text in a field.

## Feedback
https://developer.apple.com/design/human-interface-guidelines/feedback
- [standard] All feedback must be accessible: use multiple ways to provide it (color, text, sound, haptics) so people receive it whether they silence the device, look away, or use VoiceOver.
- [recommendation] Consider integrating status feedback into the interface near the items it describes, so people get it without taking action or leaving their context (e.g., Mail's update description and unread count in the toolbar).
- [standard] Use alerts to deliver critical, ideally actionable, information: alerts disrupt the current context, so match their use to the importance of the information; overuse erodes their impact.
- [standard] Warn people when they initiate a task that can cause unexpected and irreversible data loss; conversely, don't warn when data loss is the expected result (e.g., Finder doesn't warn on every file deletion).
- [recommendation] When it makes sense, confirm that a significant action or task completed (e.g., Apple Pay). Reserve confirmations for sufficiently important activities: people generally expect success, so they mainly need to know when something fails.
- [standard] Show people when a command can't be carried out and help them understand why (e.g., Maps explains it can't give directions to and from the same location).
- [recommendation] watchOS: avoid displaying an indeterminate progress indicator (like a loading spinner), which can make people think they must keep watching; reassure them they'll get a notification when the process completes.

## File management
https://developer.apple.com/design/human-interface-guidelines/file-management
- [recommendation] Use app menus and keyboard shortcuts to give convenient ways to create and open documents (New/Open in the shortcuts interface on iPadOS, the File menu on macOS); regardless of shortcuts, include an Add (+) button. In a macOS app, put the add action in the File menu.
- [recommendation] If a custom file browser is required, support people's understanding of the platform's file system: open to the most relevant location (Documents, iCloud, most recent) but let people browse the rest.
- [standard] Help people be confident their work is preserved unless they cancel or delete it: avoid explicit saves, automatically performing periodic saves while editing and on closing or switching apps.
- [standard] Hide file extensions by default but let people view them; reflect the choice in all save/open interfaces.
- [recommendation] Use a Quick Look viewer to let people preview a file even when the app can't open it.
- [recommendation] Consider implementing a Quick Look generator for custom file types so Finder, Files and Spotlight can display previews.
- [recommendation] iOS/iPadOS document launcher (iOS/iPadOS 18+): assign the title card's primary button to the app's most important function (typically create a new document) and the secondary button to additional options (e.g., "Choose a Template").
- [standard] Provide a document-launcher background clearly distinct from the accessories and title card (solid color, gradient or pattern); avoid complex images or patterns that distract from foreground elements.
- [standard] Be mindful of accessory placement: you can put accessories in front of and behind the title card for depth, but keep the app name and both buttons clearly visible; avoid clutter and test across screen sizes and orientations.
- [recommendation] Use animation sparingly in the document launcher; gentle repeating animations are fine, too much motion can confuse or disorient.
- [standard] File provider extension: display only documents appropriate in the current context (e.g., only PDFs when a PDF editor loads the extension), and consider showing modification dates, sizes and whether documents are local or remote.
- [standard] Let people select a destination when exporting and moving documents unless the app stores them in a single directory; consider adding new subdirectories.
- [standard] Avoid a custom top toolbar in the file provider extension: it loads in a modal view that already has one, and a second toolbar is confusing and wastes space.
- [recommendation] macOS: use the default file browser unless there's an important reason for a custom one.
- [recommendation] macOS: make a custom file-opening interface convenient (an "open recent" action, filter criteria, multi-select open, custom Open button title reflecting the task like Insert).
- [standard] macOS: provide a save interface to change a file's name, format or location; default new documents to "Untitled" until renamed; let people choose the file format if you support different ones.
- [recommendation] macOS: consider extending the Save dialog with a custom accessory view containing useful settings or options.
- [recommendation] macOS: if the app syncs local and remote files, a Finder Sync extension can show sync status badges, custom contextual menu items, and global toolbar buttons in the Finder.
- [standard] macOS: help people avoid losing work if they turn off autosaving (the "Ask to keep changes when closing documents" toggle): show unsaved changes and present a save dialog on close, quit, logout or restart.
- [standard] macOS: when autosaving is off, display a dot on the window's close button and next to the document name in the Window menu to indicate unsaved changes; don't show the dot when autosaving is on, as it implies action is needed. You may append "Edited" to the title but must remove it as soon as autosave occurs or work is explicitly saved.

## Going full screen
https://developer.apple.com/design/human-interface-guidelines/going-full-screen
- [recommendation] Support full-screen mode when it makes sense, especially for concentration or immersion: games, media viewing (video, slideshows), or in-depth tasks that benefit from a distraction-free environment.
- [recommendation] If necessary, adjust the layout in full-screen mode, but don't programmatically resize the window; keep essential content prominent, use the extra space, and make adjustments subtle to avoid jarring transitions.
- [standard] Continue to provide access to essential features and controls so people can complete their task without exiting full screen (e.g., persistent or easily revealed playback controls).
- [standard] Except in games, let people reveal the Dock while the iPadOS or macOS app is full screen; a full-screen game can defer the initial swipe or hide the Dock entirely.
- [recommendation] Help people resume where they left off when they return (e.g., pause a game or slideshow automatically when they leave).
- [standard] Let people choose when to exit full-screen mode; don't end it automatically when they switch away or finish an activity.
- [recommendation] Prioritize content by temporarily hiding toolbars and navigation controls when content is the focus, but provide a familiar way to restore them (tap, swipe down, move the cursor to the top) and keep controls visible when essential.
- [standard] iOS/iPadOS: consider deferring system gestures to prevent accidental exits: by default the Home indicator hides shortly after the app switches in and reappears when people interact with the bottom of the screen. Retain that behavior when possible; if needed, enable two swipes instead of one.
- [standard] macOS: use the system-provided full-screen experience, which works in all contexts (e.g., accommodates a camera housing).
- [standard] macOS: in a game, don't change the display mode when players go full screen; people expect to control their display mode, and changing it doesn't improve performance.
- [standard] macOS: always let people choose when to enter full-screen mode (the window's Enter Full Screen button, the View menu item, or Control-Command-F); avoid a custom menu of window modes. A game may also offer a toggle.

## Launching
https://developer.apple.com/design/human-interface-guidelines/launching
- [standard] Launch instantly: people want to interact right away and sometimes won't wait more than a couple of seconds.
- [standard] If the platform requires it, provide a launch screen (iOS, iPadOS, tvOS display it the moment the app starts and quickly replace it with the first screen). macOS, visionOS and watchOS don't require one.
- [recommendation] If you need a splash screen, display it at the beginning of the onboarding flow (or as soon as launching completes if you have no onboarding).
- [standard] Restore the previous state when the app restarts so people can continue where they left off, down to granular details like scroll position and window state and location.
- [standard] Launch screen: downplay it. It isn't onboarding, a splash screen or artistic expression; its sole function is to make the app feel quick to launch and ready to use.
- [standard] Launch screen: design it nearly identical to the first screen (same orientation, appearance mode), to avoid an unpleasant flash between launch and first screen; if the app shows a solid color before the first screen, show only that color.
- [standard] Launch screen: avoid text, even if the first screen has text, because launch-screen content doesn't change and won't be localized.
- [standard] Launch screen: don't advertise. No splash-screen look, About window, logos or branding unless they're a fixed part of the first screen.
- [standard] iOS/iPadOS: launch in the appropriate orientation: the device's current one if supporting both, otherwise the interface's only orientation (and let people rotate); a landscape-only interface must respond correctly whether entered by rotating left or right.
- [recommendation] tvOS live-viewing apps: consider automatically starting playback shortly after launch, e.g., playing new or recently viewed live content after a few seconds of inactivity.
- [recommendation] visionOS: consider launching in the Shared Space even if fully immersive: a window can give context while the app loads and provide a control to open the immersive experience, and people appreciate choosing when to transition to a Full Space.

## Live-viewing apps
https://developer.apple.com/design/human-interface-guidelines/live-viewing-apps
- [standard] Elevate and prioritize live content on every screen, and make it distinguishable at a glance from video-on-demand (VOD).
- [recommendation] Feature live content prominently and make it easy to access: keep live content in the first tab so it takes no more than one tap to start.
- [recommendation] Let people tap once, or not at all, to start playback (e.g., a Watch Now button over featured or recently viewed content that disappears and starts playback).
- [standard] Make live content look live: besides simply playing it, mark it (a collection row titled "Live", a badge, symbol or sash on each item).
- [recommendation] Consider indicating the progress of currently playing live content so people know where they'll land when joining in-progress streams.
- [recommendation] Give additional actions and viewing alternatives beyond playback as the primary action: record, restart, download, favorite. Display them in the same order throughout the app, and show alternative airing times so people can plan viewing.
- [recommendation] Consider a content footer for browsing channels during playback: give it a subtle treatment like darkening to keep text legible and distinct from the video; make it easy to identify the currently playing thumbnail (badge or tinted progress bar); match its categories to the EPG; design a simple, predictable way to invoke and dismiss it (if swiping up invokes, swiping down dismisses).
- [standard] Provide instant visual feedback when people change channels: it confirms they reached the desired channel and covers the time the stream takes to load.
- [standard] Match audio to the current context: audio continues while browsing during playback, but must stop when people navigate away from the live tab.
- [recommendation] EPG: prominently display current information (current program, channel, time) and make it easy to return to playback.
- [recommendation] EPG: make browsing effortless: support paging, scrolling and jumping; consider My Channels or Favorites groups.
- [recommendation] EPG: group content into familiar categories (Movies, TV Shows, Kids, Sports, Popular) and use the same categories in the content footer.
- [recommendation] EPG: let people browse without leaving current content (e.g., keep playing in PiP or background).
- [recommendation] Cloud DVR: let people start/stop recording from the info panel while live-streaming.
- [recommendation] Cloud DVR: let people record a future program from a details view, choosing only that program or all future episodes.
- [recommendation] Cloud DVR: help people adapt recording to their needs (only current episode, only new episodes, only games with specific teams).
- [recommendation] Cloud DVR: allow playback and other content-specific actions (delete, adjust settings) within the DVR area.
- [recommendation] Cloud DVR: consider a control to manage settings, e.g., deleting watched or old recordings; ideally automatic storage management overwriting the oldest or viewed content so people don't run out of space.

## Loading
https://developer.apple.com/design/human-interface-guidelines/loading
- [standard] Show something as soon as possible: making people wait before anything appears can read as a problem. Show placeholder text, graphics or animations, replacing them as content becomes available.
- [recommendation] Let people do other things while content loads; background loading gives access to other actions (e.g., load a game level while players read about it or use a menu).
- [recommendation] If loading takes an unavoidably long time, give people something interesting to view: gameplay hints, tips, introductions to features. Estimate remaining time accurately so the placeholder content isn't too short or so long it repeats.
- [recommendation] Improve installation and launch time by downloading large assets in the background (e.g., the Background Assets framework, scheduling downloads right after installation, during updates or at other nondisruptive times).
- [standard] Clearly communicate that content is loading and how long it might take: use determinate progress indicators when duration is known and indeterminate ones when it isn't.
- [recommendation] Games: consider a custom loading view with animations and elements matching the game's style, since standard progress indicators can feel out of place.
- [recommendation] watchOS: as much as possible, avoid showing a loading indicator; aim to display content immediately. If content needs a second or two, a loading indicator is better than a blank screen.

## Managing accounts
https://developer.apple.com/design/human-interface-guidelines/managing-accounts
- [standard] Ask people to create an account only if core functionality requires it; otherwise let them use the app or game without one. If an account is required, consider Sign in with Apple for a consistent, trusted experience without multiple accounts and auth methods.
- [recommendation] Explain the benefits of creating an account and how to sign up: a brief, friendly description of why it's required and what people gain, displayed in the sign-in view.
- [recommendation] Delay sign-in for as long as possible: people often abandon apps forced to sign in before doing anything useful. Let people sense what the app does first (e.g., shop apps let people browse and require sign-in only at purchase).
- [recommendation] If not using Sign in with Apple on iOS, iPadOS, macOS or visionOS, prefer a passkey (simplifies creation and authentication, no passwords). If passwords are needed, require two-factor authentication.
- [standard] Always identify the authentication method you offer: title a Face ID button "Sign In with Face ID", not a generic "Sign In".
- [standard] Refer only to authentication methods available in the current context (e.g., don't mention Face ID on a device that lacks it); check capabilities and use the right terminology.
- [recommendation] In general, avoid an app-specific setting for opting into biometric authentication; people enable it at the system level, so an in-app setting is redundant and confusing.
- [standard] Avoid using the term *passcode* for account authentication: people create a passcode to unlock their device or authenticate for Apple services, so it may seem like you're asking them to reuse it.
- [standard] If you help people create an account in the app, you must also help them delete it, not just deactivate it (and comply with regional legal requirements on account deletion and the right to be forgotten).
- [standard] If legal requirements compel maintaining accounts or information (e.g., digital health records) or a specific deletion process, clearly describe the situation so people understand what must be kept and the process.
- [standard] Provide a clear way to initiate account deletion in the app; if it can't be done in the app, provide a direct, easily discoverable link to the webpage (don't bury it in Privacy Policy or Terms). If Sign in with Apple was used, revoke the associated tokens on deletion.
- [standard] Provide a consistent deletion experience between in-app and website.
- [recommendation] Consider letting people schedule account deletion for the future (while offering immediate deletion too), e.g., to use remaining services or wait until a subscription renews.
- [standard] Tell people when deletion will complete and notify them when it's finished.
- [standard] If you support in-app purchases, help people understand billing and cancellation on deletion: auto-renewable subscriptions keep billing through Apple until canceled regardless of account deletion, and after deletion people must cancel or request a refund. Also provide info on canceling subscriptions and managing purchases.
- [standard] Even if people didn't purchase the subscription through your app, you still must support account deletion.
- [standard] TV provider: use TV Provider Authentication for the most efficient onboarding.
- [standard] TV provider: avoid a sign-out option when people are signed in at the system level; if you must include one, it needs to prompt people to go to Settings > TV Provider.
- [standard] TV provider: never instruct people to sign out by adjusting privacy controls; those settings manage which apps can access the account, not sign-out.
- [standard] tvOS: because most people use a remote, ask for the minimum information necessary.
- [recommendation] tvOS: prefer letting people sign up or authenticate on another device (associated domains let Apple TV suggest credentials safely, including Sign in with Apple).
- [recommendation] tvOS: with a shared account, don't ask people to choose their profile every time they become the current user (tvOS 16+ can share credentials while storing profiles and data separately).
- [recommendation] tvOS: minimize data entry; for more than a small amount of info ask people to visit a website on another device; for an email address, show the email keyboard screen with recent addresses.
- [recommendation] watchOS: use iCloud synchronization for Keychain access so people can autofill user names and passwords and preserve settings.

## Managing notifications
https://developer.apple.com/design/human-interface-guidelines/managing-notifications
- [standard] You need permission before sending any notification; people can change the decision in settings, including silencing all notifications (except government alerts in some locales).
- [standard] Support Focus and delivery scheduling by identifying notification types: communication notifications (phone calls, messages, via SiriKit intents) and noncommunication notifications (everything else). The system uses the interruption level to decide when to deliver noncommunication alerts; for communication notifications, it uses the sender.
- [standard] Specify a system-defined interruption level for each noncommunication notification: Passive (view at leisure, e.g., a restaurant recommendation), Active (default; might appreciate knowing now, e.g., a sports score), Time Sensitive (directly impacts the person and needs immediate attention, e.g., account security or package delivery), Critical (urgent health/safety that demands immediate attention; extremely rare, typically governmental/public agencies or health/home management apps).
- [standard] Interruption-level behavior: Passive and Active don't override scheduled delivery, break Focus, or override Ring/Silent; Time Sensitive overrides scheduled delivery and Focus but not Ring/Silent; Critical overrides all three and requires an entitlement.
- [standard] Build trust by accurately representing the urgency of each notification: be realistic when assigning interruption levels, and don't use a high urgency level for low-priority information.
- [standard] Use the Time Sensitive level only for notifications relevant in the moment: an event happening now or within an hour. The system explains this level the first time one arrives and periodically lets people re-evaluate.
- [standard] Don't use notifications for marketing or promotional content unless people explicitly agree; when they grant permission, use an alert, modal view or other interface describing the types of information and giving a clear opt-in/opt-out.
- [standard] Never use the Time Sensitive interruption level for marketing notifications, even with permission: it must never break through a Focus or scheduled delivery setting.
- [standard] Make sure people can manage notification settings within the app: provide an in-app settings screen to change their choice.
- [standard] watchOS: by default, the iPhone app's notification settings apply to the Watch app; people can manage them in the Apple Watch app on iPhone or per-notification by swiping left on a notification.

## Modality
https://developer.apple.com/design/human-interface-guidelines/modality
- [standard] Present content modally only when there's a clear benefit: it takes people out of context and requires an action to dismiss, so use it when it helps people focus or make choices affecting their content or device.
- [recommendation] Keep modal tasks simple, short and streamlined; complicated modal tasks make people lose track of the task they suspended, especially if the modal obscures the previous context.
- [standard] Avoid a modal experience that feels like an app within your app: a hierarchy of views can make people forget how to retrace their steps. If subviews are necessary, provide a single path through and avoid buttons that could be mistaken for the dismiss button.
- [recommendation] Consider a full-screen modal style for in-depth content or complex tasks (video, photos, camera, markup, photo editing): it minimizes distractions.
- [standard] Always give an obvious way to dismiss a modal view, following platform conventions (iOS/iPadOS/watchOS: a top toolbar button or swipe down; macOS/tvOS: a button in the main content view).
- [standard] When necessary, get confirmation before closing a modal view if closing could lose user-generated content; explain and offer ways to resolve it (e.g., an action sheet with a save option).
- [recommendation] Make it easy to identify a modal view's task with a title that names it, or additional text describing the task or giving guidance.
- [standard] Let people dismiss a modal view before presenting another: multiple simultaneous modal views create clutter and cognitive load. An alert can appear over everything, but never show more than one alert at once.

## Multitasking
https://developer.apple.com/design/human-interface-guidelines/multitasking
- [standard] With rare exceptions (some games, visionOS apps in a Full Space), every app must work well with multitasking; people expect it and may think something is wrong if it isn't allowed.
- [standard] Because you don't know when people will multitask, the app or game must always be ready to save and restore their context.
- [standard] Pause activities that require attention or active participation when people switch away; when they return, let them continue as if they never left.
- [standard] Respond smoothly to audio interruptions: pause audio indefinitely for primary interruptions (music, podcasts, audiobooks); temporarily lower the volume or pause for shorter ones (e.g., GPS directions) and resume the original volume or playback afterwards.
- [standard] Finish user-initiated tasks in the background (downloads, video processing) before suspending.
- [standard] Use notifications sparingly: consider notifying when an important or time-sensitive background task completes, but not for routine or secondary tasks, which people can check when they return.
- [standard] iPadOS: apps don't control multitasking configurations and get no indication of the ones people choose, so adapt gracefully to different screen sizes.
- [standard] visionOS: avoid interfering with system-provided multitasking behavior: don't change a window's edge appearance, since the system applies a feathered mask to the window people look away from.
- [standard] visionOS: don't pause a window's video playback when people look away; people expect playback started in one window to continue while they work in another.
- [standard] visionOS: be prepared for audio to duck when people look away from your app, unless it is the Now Playing app.

## Offering help
https://developer.apple.com/design/human-interface-guidelines/offering-help
- [recommendation] Let the app's tasks inform the help people need: an inline view that succinctly describes a simple one- or two-step task, or a tutorial for complex multistep tasks. Relate help to the precise action people are doing and make it easy to dismiss or avoid.
- [standard] Use relevant and consistent language and images in help content: match the current context (don't show a game controller to someone using a Siri Remote) and the platform's terminology (don't say click on iPhone or tap a menu on Mac).
- [standard] Make sure all help content is inclusive.
- [recommendation] Avoid bloating help with explanations of how standard components or patterns work; describe the specific action a standard element performs in your app. If you introduce a unique control or nonstandard input (e.g., a remote rotated 90 degrees), orient people quickly, preferring animation or graphics over a lengthy description.
- [recommendation] Tips: use the most appropriate type for the UI: a popover tip to preserve content flow, an inline tip to keep surrounding information visible; an annotation-style inline tip when pointing to a specific element, a hint-style tip when not tied to specific UI.
- [recommendation] Tips: use them for simple features that can be described easily and completed in a few steps; if a feature takes more than three actions, it's probably too complex for a tip.
- [recommendation] Tips: keep them short, actionable and engaging: direct, action-oriented language about what the feature does and how to use it, one or two sentences, no promotional content or content from a different feature or user flow.
- [standard] Tips: define eligibility rules so tips reach the intended audience (parameter- or event-based), don't show a tip to someone who has already used the feature, and set a reasonable display frequency (e.g., once every 24 hours).
- [recommendation] Tips: if an image or symbol is associated with the feature, include it and prefer the filled variant; if the tip points directly at an image in the UI, don't repeat the same image in the tip.
- [recommendation] Tips: use buttons to direct people to information or options (e.g., to settings they can adjust, or to a setup flow for more information).
- [standard] Tooltips (macOS, visionOS): describe only the control people indicate interest in, not nearby controls or larger tasks.
- [standard] Tooltips: explain the action or task the control initiates; beginning with a verb often works well ("Restore default settings").
- [recommendation] Tooltips: in general, avoid repeating the control's name.
- [standard] Tooltips: be brief, limiting content to a maximum of about 60-75 characters (localization changes length); use a sentence fragment and omit articles if needed. If you need a lot of text, consider simplifying the interface.
- [standard] Tooltips: use sentence case; omit ending punctuation for complete sentences unless consistent with the app's style.
- [recommendation] Tooltips: consider context-sensitive tooltips with different text for different control states.

## Onboarding
https://developer.apple.com/design/human-interface-guidelines/onboarding
- [standard] Ideally people understand the app simply by experiencing it, but if onboarding is necessary, design a flow that's fast, fun and optional. Onboarding happens after launching completes, not as part of the launch experience.
- [recommendation] Teach through interactivity: people understand and retain more when they can perform the task as they learn, so provide a safe interactive experience to test an action, discover a feature, or try a game mechanic.
- [recommendation] Consider a collection of context-specific tips instead of a single onboarding flow: tips integrated into the experience teach about the current task while people make progress, and let people focus on one action before new information; place instructions near the area they refer to.
- [recommendation] If a prerequisite onboarding flow is needed, make it brief and enjoyable and don't require memorizing a lot; too much teaching overwhelms and is not remembered.
- [recommendation] If a separate tutorial makes sense, consider making it optional: if people skip it at launch, don't show it again on later launches, but keep it easy to find later (help, account, or settings area).
- [standard] Keep onboarding content focused on the experience you provide; people are there to learn your app, not the system or device.
- [recommendation] Briefly display a splash screen if necessary: a beautiful graphic that communicates succinctly, shown just long enough to absorb at a glance without delaying the experience.
- [standard] Don't let large downloads hinder onboarding: include enough media and content in the package so people can start interacting immediately after first launch.
- [recommendation] Avoid displaying licensing details in onboarding; let the App Store display agreements and disclaimers. If you must include them, integrate them in a balanced way that doesn't disrupt the experience.
- [recommendation] Postpone nonessential setup or customization; provide reasonable defaults so most people can start immediately.
- [recommendation] If the app needs private data or resources to function, consider integrating the permission request into onboarding where you can explain why and the benefits; otherwise request it when people first access the function.
- [recommendation] Let people experience the app before prompting for ratings or purchases; engaged people respond more positively.

## Playing audio
https://developer.apple.com/design/human-interface-guidelines/playing-audio
- [standard] Silent mode: when a device is silent, only audio people explicitly initiate plays (media playback, alarms, audio/video messaging); nonessential sounds (keyboard clicks, effects, game soundtracks) are silenced.
- [standard] Volume: people expect volume settings to affect all sound in the system regardless of how they adjust it (the iPhone ringer volume is adjustable separately).
- [standard] Headphones: people expect sound to reroute automatically when connecting headphones without interruption, and playback to pause immediately when disconnecting them.
- [standard] Adjust relative, independent volume levels when necessary for a good mix, but never adjust the overall system volume, which always governs final output.
- [recommendation] Permit rerouting of audio output when possible (e.g., to a stereo, car radio or Apple TV) unless there's a compelling reason not to.
- [standard] Use the system-provided volume view to let people adjust audio (includes a volume slider and an output-routing control; appearance can be customized).
- [standard] Choose an audio category that fits how the app uses sound, so it can mix, play in the background or respond to the silence switch as expected. Don't make people stop music from another app if not needed. Categories: Solo ambient (nonessential, silences others; responds to silence switch, doesn't mix, no background), Ambient (nonessential, doesn't silence others; responds to silence switch, mixes, no background), Playback (essential, may mix; ignores silence switch, can play in background), Record (records; ignores silence switch, doesn't mix, can record in background), Play and record (records and plays; ignores silence switch, may mix, can record and play in background).
- [standard] Respond to audio controls only when it makes sense: if the app is actively playing audio, in a clear audio-related context, or connected to a Bluetooth/AirPlay device, it's fine; otherwise, avoid halting audio from another app when a control is activated.
- [standard] Avoid repurposing audio controls: people expect consistent behavior in all apps; if you don't support certain controls, don't respond to them.
- [recommendation] Consider custom player controls only if you need commands the system doesn't support (e.g., custom skip increments or related content like a sports score).
- [standard] Let other apps know when your temporary audio finishes: flag the audio session so other apps know when to resume.
- [standard] Determine how to respond to audio-session interruptions: e.g., avoid interrupting audio for an incoming call unless accepted, and be careful not to unmute a microphone without people's knowledge (privacy).
- [standard] When an interruption ends, decide whether to resume automatically based on whether it was resumable (an incoming call) or nonresumable (a new playlist) and on your app type: a media app should check the type before resuming; a game can resume automatically because it plays audio without explicit user choice.
- [standard] iOS/iPadOS: use the system sound services for short sounds and vibrations.
- [standard] tvOS: the system plays audio only when people initiate it through app interactions or device calibration; e.g., tvOS doesn't play sounds for alerts or notifications.
- [recommendation] visionOS: prefer playing sound; people generally keep sounds audible while wearing the device, and an app that doesn't play sound (especially in an immersive moment) can feel lifeless or broken, so look for meaningful sounds that aid navigation and spatial understanding.
- [standard] visionOS: design custom sounds for custom UI elements: system elements play sounds to help people locate them and get feedback, so custom elements need their own sounds for feedback and spatial experience.
- [recommendation] visionOS: use Spatial Audio for an intuitive, engaging experience: ambient audio anchors people in a virtual world; an audio source sounds like it comes from a specific object; consider both.
- [recommendation] visionOS: consider defining a range of places from which app sounds can originate; Spatial Audio helps people locate the sound source, stationary or moving (sound keeps coming from a moved window).
- [recommendation] visionOS: vary sounds that could be perceived as repetitive over time (e.g., randomized pitch and volume instead of different files).
- [standard] visionOS: decide whether sound should be fixed to the wearer or tracked by the wearer: fixed sounds appear pointed at the person regardless of where they look or move objects; tracked sounds come from a particular object and change as it moves. In general use tracked sound for realism, but fixed can be a good choice (e.g., Mindfulness).
- [standard] watchOS: the system manages playback; an app can play short clips in the foreground or longer audio that continues after people lower their wrist or switch apps.
- [standard] watchOS: use the recommended encoding for media: 64 kbps HE-AAC for good-quality audio with lower data requirements.
- [recommendation] watchOS: consider a system-provided Now Playing view so people can control current or recent audio without leaving the app; it shows the current source and selects the current or most recently used one automatically.

## Playing haptics
https://developer.apple.com/design/human-interface-guidelines/playing-haptics
- [standard] Use system-provided haptic patterns according to their documented meanings: people recognize standard haptics from consistent system playback on standard controls. If the documented use case doesn't fit, don't repurpose the pattern; use a generic one or create your own where supported.
- [standard] Use haptics consistently throughout the app or game so a clear causal relationship builds between each haptic and the action that causes it. Don't use the same pattern for both negative and positive outcomes (e.g., mission failure and level completion), which confuses people.
- [recommendation] Prefer haptics that complement other feedback: when visual, auditory and tactile feedback harmonize, the experience feels more coherent and natural. Match the haptic's intensity and sharpness to the animation it accompanies, and synchronize sound with haptics.
- [recommendation] Avoid overusing haptics: what feels right occasionally becomes tiresome when frequent. Often the best haptic experience is one people may not be conscious of but miss when it's off.
- [recommendation] In most apps, prefer short haptics that complement discrete events; long-running haptics can dilute meaning and distract (though they can enhance a gameplay flow). On Apple Pencil Pro, continuous haptics don't clarify writing or drawing and can make holding the pencil less pleasant.
- [standard] Make haptics optional: let people turn them off or mute, and ensure the app is still enjoyable without them.
- [standard] Be aware that haptics can impact other user experiences: ensure vibrations don't disrupt device features like the camera, gyroscope or microphone.
- [standard] Custom haptics: transient events are brief taps/impulses; continuous events are sustained vibrations; control sharpness (the character of the sensation: soft/organic vs. crisp/mechanical) and intensity (strength). Combining these with optional audio yields a wide range of experiences.
- [standard] iOS: standard components (toggles, sliders, pickers) play Apple-designed haptics by default; you can use feedback generators with predefined patterns in three categories: Notification (Success: task completed; Warning: task produced a warning; Error: an error occurred), Impact (Light: collision between small/light objects; Medium: medium; Heavy: large/heavy; Rigid: hard/inflexible; Soft: soft/flexible), and Selection (values of an element are changing).
- [standard] macOS: with a Magic Trackpad, provide one of three patterns for drag or force click: Alignment (a dragged item aligns, e.g., with another shape or a scrubber's start/end), Level change (movement between discrete pressure levels), Generic (general feedback when others don't apply).
- [standard] watchOS: Apple Watch Series 4 and later gives Digital Crown haptic detents by default; some controls like table views add detents as new items scroll in.
- [standard] watchOS haptics each convey a specific meaning: Notification (something significant needs attention); Up/Down (important value crossed a threshold); Success/Failure; Retry (failed but can retry); Start/Stop (activity started/stopped); Click (dial clicking for progress at predefined increments; overusing it diminishes utility and can confuse when clicks overlap).

## Playing video
https://developer.apple.com/design/human-interface-guidelines/playing-video
- [standard] System video players support different aspect-ratio playback modes and, on most platforms, Picture in Picture. By default the system picks a mode based on aspect ratio: full-screen/aspect-fill (with possible edge cropping) for wide video (2:1 through 2.40:1); fit-to-screen/aspect (letterboxing or pillarboxing as needed) for standard (4:3, 16:9, up to 2:1) and ultrawide (above 2.40:1) video.
- [recommendation] Use the system video player for a familiar, convenient experience; if a custom player is truly required, reference the system player's behavior and interface so people can understand it immediately.
- [standard] Always display video content at its original aspect ratio: embedded letterbox/pillarbox padding can make the system scale incorrectly, making videos appear smaller in both modes and preventing correct display in edge-to-edge non-full-screen contexts like PiP.
- [recommendation] Provide additional information when it adds value (image, title, description), but restrict it so it doesn't obscure media playback.
- [standard] Support the interactions people expect regardless of input device: e.g., Space on a connected keyboard to play/pause on visionOS, Mac, iPhone, iPad and Apple TV; familiar Siri Remote gestures on Apple TV.
- [recommendation] In a tvOS app, add a transport control or custom content tab if people need playback options or content-specific info: include only the most useful actions and information, keep returning to viewing within a step or two, and keep content succinct (transport control for playback actions like favoriting; content tabs for supplementary info or recommendations).
- [standard] Avoid audio from different sources mixing when viewers switch modes (e.g., game music mixing with unmuted PiP video); mixed audio is unpleasant and usually comes from a source failing to handle secondary audio.
- [standard] Integrating with the TV app: maintain visual continuity by immediately presenting a black screen (the TV app fades to black and doesn't show your launch screen).
- [standard] Show the expected content immediately: jump from the black screen into content; avoid splash screens, detail screens, intro animations or other barriers. If an interstitial is unavoidable, let people Select through it or Play to skip it.
- [recommendation] Don't ask people whether they want to resume playback; resume automatically if possible.
- [standard] Play or pause when people press Space on a connected Bluetooth keyboard.
- [standard] Make sure content plays for the correct viewer: if multiple profiles exist, automatically switch to the profile the TV app specifies, or ask the viewer to choose before playback if none is specified.
- [recommendation] Use the previous end time when resuming a long video.
- [recommendation] Avoid loading screens when possible; if loading takes more than two seconds, show a black loading screen with a centered activity spinner and no surrounding content.
- [standard] Start playback immediately: if a loading screen is necessary, display it only until enough content loads to begin, continuing to load the rest in the background.
- [recommendation] Minimize loading screen content: keep branding/images minimal on the black background for a seamless transition.
- [recommendation] After exiting playback, show a contextually relevant screen (the detail view of what was watched, with an option to resume; otherwise a content menu or main menu) so people don't become disoriented.
- [standard] Be prepared for an immediate exit: prepare the exit view as soon as possible after a playback notification.
- [recommendation] tvOS: defer to content when displaying logos or noninteractive overlays above video: keep overlays small, unobtrusive and short, and prefer translucent SDR graphics over bright opaque content because some devices are prone to image retention.
- [standard] tvOS: show interactive overlays gracefully: pause media with a minimum delay of 0.5 seconds, display the overlay, and give a clear way to dismiss it and resume.
- [recommendation] visionOS: help people stay comfortable when watching video: let them choose when to start, use a small window they can resize, and make sure they can see their surroundings during playback.
- [standard] visionOS: in a fully immersive experience, avoid letting virtual content obscure playback or transport controls; the system places the player at a predictable optimal location, so don't occlude the default controls in the ornament near the bottom.
- [standard] visionOS: avoid automatically starting a fully immersive playback experience; people need control and are unlikely to appreciate being launched into full immersion without warning.
- [recommendation] visionOS: create a thumbnail track for scrubbing, with thumbnails each 160 px wide for performance.
- [recommendation] visionOS: avoid expanding an inline video player to fill a window: inline video needs to stay 2D and window content should remain visible around the player so people don't expect a more immersive experience.
- [recommendation] visionOS: use a RealityKit video player for video in views like a splash or transitional screen, where people don't need playback controls or system integration (dimming, view anchoring); it uses the correct aspect ratio for 2D and 3D video and supports closed captions.
- [standard] watchOS: the system manages video playback; apps can play short clips while in the foreground, inline with a movie element or in a separate interface.
- [recommendation] watchOS: keep clips short, preferably no longer than 30 seconds: longer ones consume disk space and require holding the wrist up, causing fatigue.
- [standard] watchOS: use the recommended sizes and encoding values: H.264 High Profile, 160 kbps up to 30 fps, 208x260 px portrait full screen or 320x180 px landscape 16:9, 64 kbps HE-AAC audio; avoid scaling video clips.
- [standard] watchOS: avoid a poster image that looks like a system control; people must understand they can tap a movie element for playback.
- [recommendation] watchOS: consider a poster image that represents the clip's contents, since tapping it replaces the image with the video and starts inline playback; avoid an irrelevant poster or one that looks like a control.

## Printing
https://developer.apple.com/design/human-interface-guidelines/printing
- [standard] Make printing discoverable in standard system locations: a Print item in the macOS File menu; a toolbar button opening an action sheet in iOS/iPadOS; optionally a Print toolbar button in a macOS toolbar that people can add when customizing.
- [standard] Present a printing option only when possible: dim the Print item in the macOS File menu and remove the action from the iOS/iPadOS action sheet when there's nothing to print or no printer is available; dim or hide custom print buttons in the same situations.
- [standard] Present relevant printing options (page range, multiple copies, double-sided) using the system-provided view when it makes sense and the printer supports them.
- [recommendation] macOS: if the app offers app-specific print options the system doesn't, consider a custom category in the print panel with a unique name (e.g., your app name) containing options that improve the experience (e.g., Keynote's presenter notes, slide backgrounds, skipped slides).
- [recommendation] macOS: if the app supports document-specific page settings, consider a page setup dialog (page size, orientation, scaling) that avoids reimplementing what the system already provides (e.g., orientation, reverse order).
- [standard] macOS: make interdependencies between options clear (e.g., if double-sided printing is available, an option to print on transparencies becomes unavailable).
- [recommendation] macOS: separate advanced features from frequently used ones, e.g., a disclosure control hiding advanced options labeled *Advanced Options*.
- [recommendation] macOS: consider letting people preview the effect of a setting, e.g., updating a thumbnail as a tone control changes.
- [recommendation] macOS: consider storing modified settings with the document, at minimum until it's closed in case people want to print again.

## Ratings and reviews
https://developer.apple.com/design/human-interface-guidelines/ratings-and-reviews
- [standard] Ask for a rating only after people have demonstrated engagement (e.g., completed a game level or significant task); avoid asking on first launch or during onboarding, before people have had time to understand the app's value or form an opinion, since they may be more likely to leave negative feedback.
- [standard] Avoid interrupting people while they perform a task or play a game; look for natural breaks or stopping points.
- [standard] Avoid pestering people: repeated requests are irritating and can negatively influence opinion. Allow at least a week or two between requests, and prompt again after additional engagement.
- [recommendation] Prefer the system-provided prompt: in iOS, iPadOS and macOS it's consistent and nonintrusive, checks for previous feedback, allows dismissal with one tap, lets people opt out for all apps, and the system limits it to three occurrences per app within 365 days.
- [standard] Weigh resetting the summary rating against showing fewer ratings: a new version can reset the summary, but fewer overall ratings can discourage downloads.

## Searching
https://developer.apple.com/design/human-interface-guidelines/searching
- [recommendation] If search is important, give it a primary position in the app or view: e.g., a search field in the bottom toolbar alongside important actions (Notes), or a dedicated tab in tab-bar apps (Photos, Apple TV).
- [recommendation] Aim to make content searchable through a single location, a clearly identified place for finding anything in the app; for clearly distinct sections, a local search can still be useful (e.g., search acts as a filter on the current view in the Music app).
- [standard] Clearly display the current scope of a search with descriptive placeholder text, a scope bar or a title that reinforces what is being searched (e.g., Mail always references the mailbox being searched).
- [recommendation] Provide suggestions to make searching easier: show recent searches before typing, or predictive suggestions while typing, so people search faster and type less.
- [standard] Take privacy into consideration before displaying search history; if you show it, provide a way to clear it.
- [standard] Make your app's content searchable in Spotlight by making it indexable and specifying descriptive metadata.
- [standard] Define metadata for custom file types you handle by supplying a Spotlight File Importer plug-in that describes the metadata your format contains.
- [recommendation] Use Spotlight to offer advanced file-search capabilities within the app (e.g., a button that initiates a Spotlight search from the current selection and a custom view for results or a filtered subset).
- [recommendation] Prefer the system-provided open and save views, which generally include a built-in search field for searching and filtering the entire system.
- [recommendation] Implement a Quick Look generator if the app produces custom file types, so Spotlight and other apps can show previews of documents.

## Settings
https://developer.apple.com/design/human-interface-guidelines/settings
- [recommendation] Aim to provide defaults that give the best experience to the largest number of people (e.g., automatically maximize performance for the device instead of asking players to choose), so people may not need to adjust anything.
- [recommendation] Minimize the number of settings you offer: too many can make the experience feel less approachable and make a particular setting hard to find.
- [standard] Make settings available in ways people expect: e.g., Command-Comma (,) with a physical keyboard on most platforms; the Esc key in games.
- [standard] Avoid using settings to ask for setup information you can get in other ways: detect a connected controller, or whether Dark Mode is on, instead of asking.
- [standard] Respect people's systemwide settings and avoid duplicating them in your custom settings area: people expect global options (accessibility accommodations, scrolling behavior, authentication) to be managed in the system Settings app and to apply everywhere; a custom version confuses people.
- [standard] Put general, infrequently changed settings in your custom settings area (window configuration, game-saving behavior, key mappings, account options), since people must suspend what they're doing to open it.
- [recommendation] When possible, let people modify task-specific options in the screens they affect (showing/hiding parts of a view, reordering, filtering) rather than in a separate settings area, which disconnects them from context and hides the results; in games, players adjust to a task as part of gameplay, not as a setting.
- [standard] Add only the most rarely changed options to the system-provided Settings app; if you do, consider a button that opens it directly from your interface.
- [standard] macOS: include a settings item in the App menu; avoid settings buttons in a window's toolbar since they take space from essential frequent commands. Provide document-level options in the File menu.
- [standard] macOS: dim a settings window's minimize and maximize buttons: the window opens quickly via Command-, and accommodates the current pane, so it needn't stay in the Dock or be expanded.
- [standard] macOS: use a noncustomizable toolbar that stays visible and always indicates the active pane, so the settings interface remains stable and navigable.
- [standard] macOS: update the window title to reflect the visible pane ("App Name Settings" if there's only one).
- [recommendation] macOS: restore the most recently viewed pane, since people often adjust related settings more than once.
- [standard] watchOS: apps and games don't add custom settings to the system Settings app; instead consider a small number of essential options at the bottom of the main view or a More menu.

## Undo and redo
https://developer.apple.com/design/human-interface-guidelines/undo-and-redo
- [standard] Help people predict the outcome of undo and redo as much as possible, since people may undo repeatedly without remembering which action is targeted, leading to unintended changes and frustration.
- [standard] Show the results of an undo or redo, especially when the affected content or area is no longer visible (e.g., scroll to the restored paragraph), so people don't think nothing happened and repeat it.
- [standard] Let people undo multiple times; avoid unnecessary limits. People generally expect to undo every action since a logical step like opening a document or saving.
- [recommendation] Consider giving people the option to revert multiple changes at once, e.g., a batch of related actions on one property, or everything since opening or saving.
- [recommendation] Provide undo and redo buttons only when necessary; people expect system-supported ways (Edit menu, keyboard shortcuts, shake on iPhone). If dedicated buttons are important, use the standard system symbols in a toolbar.
- [standard] iOS/iPadOS: avoid redefining standard gestures for undo and redo (three-finger swipe, shake), which risks confusing people and making the experience unpredictable.
- [standard] iOS/iPadOS: briefly and precisely describe the operation to undo or redo. The alert title automatically includes "Undo " or "Redo " plus a trailing space, so supply a word or two that describes what's being undone (e.g., "Undo Name", "Redo Address Change").
- [standard] macOS: place undo and redo at the top of the Edit menu and support Command-Z and Shift-Command-Z.

## Workouts
https://developer.apple.com/design/human-interface-guidelines/workouts
- [standard] In a watchOS fitness app, use workout sessions to provide useful data and relevant controls: watchOS keeps displaying the app between wrist raises during active sessions, so show the data people most likely care about (elapsed or remaining time, calories, distance) and relevant controls (lap or interval markers).
- [standard] Avoid distracting people during a workout with irrelevant information: don't show lists of offered workouts or other parts of the app while they're working out.
- [recommendation] Use a distinct visual appearance to indicate an active workout: a metrics page with values updating in real time is a good signal, and a unique layout further distinguishes it.
- [standard] Provide workout controls that are easy to find and tap: make pausing, resuming and stopping easy, and give clear feedback when a session starts or stops.
- [standard] If sensor data is unavailable during a workout, help people understand the health information the app records, using language similar to the system Workout app (e.g., water may prevent a heart-rate measurement but calories, laps and distance are still tracked by the accelerometer).
- [recommendation] Provide a summary at the end of a session: it confirms the workout finished and displays recorded information; consider including Activity rings so people can check progress.
- [standard] Discard extremely brief workout sessions, either automatically or by asking whether to record the data.
- [standard] Make sure text is legible while people are in motion: large font sizes, high-contrast colors, and the most important information arranged to be easy to read.
- [standard] Use Activity rings correctly: they are an Apple-designed element whose colors and meanings match those in the Activity app, and should be used only for their documented purpose.
