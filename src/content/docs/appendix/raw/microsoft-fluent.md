---
title: "Microsoft Fluent 2 + Windows design guidance - raw extraction"
description: "Sources: fluent2.microsoft.design and learn.microsoft.com/en-us/windows/apps only."
---

:::caution[Unedited extraction]
This page was written by research agents directly from the source documentation. It is **unedited**: expect uneven depth, duplicated rules and extraction artefacts. The reviewed summaries live in **Organisations**.
:::

Sources: fluent2.microsoft.design and learn.microsoft.com/en-us/windows/apps only.

## Design principles
https://fluent2.microsoft.design/design-principles/
- [standard] Design principles are a set of values that express a shared vision and help guide decision making.
- [standard] Natural on every platform: experiences should adapt to the device and build off the familiar.
- [standard] A layout that adapts to different screen sizes and is aware of the platform it's on makes an experience feel natural.
- [standard] Reuse native platform components and patterns 80% of the time, focusing energy on signature experiences instead.
- [standard] Experiences are intuitive and expected, creating a feeling of reliability and trust.
- [standard] Built for focus: experiences should inspire action, drawing people forward simply and seamlessly.
- [standard] Technology that communicates and performs enables people to do what they want on their terms; products shouldn't get in the way.
- [standard] Less visual clutter and noise keeps people centered, calm, and confident.
- [standard] One for all, all for one: experiences should consider, learn, and reflect a range of perspectives and abilities for the benefit of all.
- [standard] Including and learning from a variety of people with a range of abilities and perspectives earlier in the design process makes for better solutions.
- [standard] When you're included, you feel like you belong.
- [standard] Unmistakably Microsoft: experiences should feel like one Microsoft - one moment, one product, one experience at a time.
- [standard] Focus energy on signature experiences (color, sound, illustration, icons) that connect products and give a distinctively Microsoft feel.
- [standard] A little personality goes a long way.

## Layout
https://fluent2.microsoft.design/layout/
- [standard] Elements in close proximity are seen as meaningfully related; as more space is added, the perceived relationship weakens.
- [standard] Elements arranged in the same spacing pattern are seen as related pieces with equal weight and implied connection.
- [standard] Space denotes groups of associated information and creates logical sections without lines or other graphical dividers.
- [standard] UI elements with more spacing around them draw more focus and are perceived as higher in importance; elements set close together might be overlooked.
- [standard] Too much dense information is disorienting and overwhelming; white space lets the eye rest and lets people process information.
- [standard] The global spacing ramp's base unit is four pixels; a 4x system reduces confusion while being easy to implement.
- [standard] The ramp is multi-platform, used in every component and layout, and values abide by native platform scaling and pixel density.
- [standard] Units: iOS points (PT), Android density-independent pixels (DP), Web React pixels (PX).
- [standard] Values 2, 6, and 10 exist to account for extra padding in Fluent icons and align icons to the four-pixel grid.
- [standard] Space is measured from an element's bounding box.
- [standard] Ramp values: 0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 28, 32, 36, 40, 48, 52, 56.
- [standard] Within components, smaller spacers ensure a strong implied relationship between elements while keeping them perceivable and distinct.
- [standard] Consistent spacing in patterns creates familiar visual rhythm and cohesion across products.
- [standard] Use space in layouts to direct the eye to areas of high importance and guide people to what they need next.
- [recommendation] In responsive scenarios, consider changing spacing within components, patterns, and layouts to fit the scale of various devices.
- [recommendation] Use spacers as a tool for consistency rather than blindly using consistent spacers (e.g., in lists, adjust spacers to left-align text and center icons).
- [standard] Spacers help provide enough room for minimum touch targets: iOS & Web 44x44, Android 48x48.
- [recommendation] Don't use the same spacers if it breaks a pattern.
- [standard] The grid provides the fundamental groundwork for placing visual elements and ensures a standard direction for decision-making across products.
- [standard] There is no one-size-fits-all grid behavior; different content types render better with fixed, stretch, or hybrid grid models.
- [standard] All grids are made of columns, gutters, and margins (and regions).
- [standard] Columns mark where elements should be placed; a 12-column framework is common for flexibility and easy division.
- [standard] Gutter width should be a multiple of the base unit; gutters can change at breakpoints.
- [standard] Margins are the space outside grid columns and rows; widths can be fixed or percentage-based and can change at breakpoints.
- [standard] Regions are groupings of columns, rows, or modules; the most important elements take the biggest pieces of the grid.
- [standard] Grid types: baseline (dense horizontal rows aligning text to a vertical rhythm), column (most common for web, typically 12 columns), manuscript (single column for optimal line length), modular (columns and rows forming a matrix of modules).
- [standard] Alignment positions elements to predictable visual patterns and highlights areas of focus, establishing visual hierarchy and relationships.
- [standard] Vertical alignment is when top, center, and bottom elements align on the same horizontal plane; horizontal alignment is alignment of left, center, and right edges.
- [recommendation] When combining objects with content, align objects centrally and align text left.
- [standard] Central alignment is typically good practice when the intention is to concentrate focus toward a specific location and away from other interface elements.
- [standard] Responsive design should respond to people's behavior based on screen size, platform, and orientation, providing equal access to information.
- [standard] Breakpoints: small 320-479; medium 480-639; large 640-1023; x-large 1024-1365; xx-large 1366-1919; xxx-large 1920 and up.
- [standard] Responsive design uses one layout where content is fluid and adapts to format size, using media queries.
- [standard] Adaptive design has multiple fixed layout sizes and loads a layout based on available space ("progressive enhancement").
- [standard] In some cases a mix of adaptive and responsive design is the right choice.
- [standard] Responsive techniques are reposition, resize, reflow, show/hide, and re-architect.
- [standard] Reposition: alter the position of page elements; as window size increases, stacked elements can go horizontal to follow natural left-to-right reading order.
- [standard] Resize: adjust size and margins to show more content at the top, reduce vertical scrolling, and let content breathe.
- [standard] Reflow: optimize flow so elements render fully for window size and orientation (e.g., one column becomes two).
- [standard] Show/hide: show or hide elements to give the right amount of information for the window size and orientation.
- [standard] Re-architect: fork or collapse elements and content to retain focus on important information and actions (progressive disclosure for different window sizes).

## Typography
https://fluent2.microsoft.design/typography/
- [standard] Clear typographical hierarchy organizes and structures content, making it easy to find your way through an experience.
- [standard] Segoe is Microsoft's signature typeface, used across Windows OS, WinUI native apps, and web apps; it emphasizes readability and personality at different sizes.
- [standard] While Segoe UI is Fluent's primary typeface, the system defaults to native system fonts across platforms.
- [standard] Web type ramp uses Segoe UI: Caption 2 10/14, Caption 2 Strong 10/14 semibold, Caption 1 12/16, Caption 1 Strong 12/16 semibold, Caption 1 Stronger 12/16 bold, Body 1 14/20, Body 1 Strong 14/20 semibold, Body 1 Stronger 14/20 bold, Subtitle 2 16/22 semibold, Subtitle 2 Stronger 16/22 bold, Subtitle 1 20/26 semibold, Title 3 24/32, Title 2 28/36, Title 1 32/40, Large Title 40/52, Display 68/92 semibold.
- [standard] Windows type ramp uses Segoe UI Variable: Caption 12/16, Body 14/20, Body Strong 14/20, Body large 18/24, Subtitle 20/28, Title 28/36, Large Title 40/52, Display 68/92.
- [standard] macOS ramp uses San Francisco Pro (13 styles, Caption 1 10/13 through Display 30/40).
- [standard] iOS ramp uses San Francisco Pro (Caption 2 12/16 through Display 60/70).
- [standard] Android ramp uses Roboto (Caption 2 12/16 through Display 60/72).
- [recommendation] Use sentence case when writing; it fits most contexts.
- [recommendation] Don't use all caps to get a user's attention because it's difficult to read.
- [standard] Fluent uses baseline alignment to distribute vertical space, creating consistent visual rhythm within a layout.
- [recommendation] When aligning text horizontally, generally stick to left-alignment for left-to-right (LTR) languages.
- [recommendation] Use right-alignment for right-to-left (RTL) languages (e.g., Arabic, Hebrew) or to distinguish a short text element; don't right-align long blocks of text in LTR languages.
- [recommendation] Use centering with discretion: it should call attention to a small piece of copy or support another element on the page.
- [standard] Applying a primary color to text gives it more visual prominence than standard text color; a lighter neutral than standard text subdues text and lowers it in the hierarchy.
- [standard] Standard text must have a contrast ratio of at least 4.5:1 against its background.
- [standard] Large text (above 18.5 px bold, or 24 px regular) must have a contrast ratio of at least 3:1.

## Color
https://fluent2.microsoft.design/color/
- [standard] Fluent defines three color palettes: neutral, shared, and brand.
- [standard] The neutral palette is the black, white, and grays that ground an interface, used on surfaces, text, and layout elements; in components they often connote a change in state.
- [recommendation] Use lighter neutrals on surfaces to highlight areas of primary focus and create hierarchy.
- [standard] Shared colors are aligned across the M365 suite and used in high-value, reusable components like avatars, calendars, and badges, allowing quick mental recognition.
- [recommendation] Use shared colors sparingly to accent and highlight important areas of an interface.
- [standard] In dark mode, shared palette colors shift in saturation and brightness to reduce eye strain and accommodate visual accessibility needs.
- [standard] Semantic colors are selected shared colors used to communicate feedback, status, or urgency, and should always convey important information.
- [recommendation] Use semantic colors for important messages; don't use them for decoration.
- [standard] Semantic colors build on real-world associations (red for danger, yellow for caution, green for positive feedback); consistent use paired with other indicators reduces cognitive load.
- [standard] Products in M365 are distinguishable by their dedicated brand colors.
- [recommendation] Apply brand colors to create visual prominence and anchor people in a product experience; avoid overusing them or using them on large surfaces, as that dilutes hierarchy.
- [standard] Interaction states: a component generally gets darker as someone interacts with it, from the lightest rest state to darker hover to darkest selected state.
- [standard] For focus states the control color doesn't change; the container gets a thicker stroke to distinguish mouse from keyboard interactions.
- [standard] Platform distinction: Windows interaction states currently treat color in reverse - controls get lighter as a person interacts with them.
- [recommendation] Ensure contrast that's perceivable to people with low vision or color-blindness.
- [recommendation] When possible, let people personalize their color scheme.
- [recommendation] Don't use color as the only way to communicate; accompany it with text, graphics, and other indicators.
- [standard] Each palette value is stored as a context-agnostic global token; alias tokens provide context so the right color can be chosen without hunting hex codes.

## Color Tokens
https://fluent2.microsoft.design/color-tokens/
- [standard] Color tokens define the core palette of the design system and are organized into alias groups for consistent use.
- [standard] Tokens are broken down by neutral, brand, status, and generic categories: neutrals provide the base for surfaces and text, brand reinforces identity, status communicates meaning like success or error, generic supports broader use cases.
- [standard] Working with aliases instead of raw values keeps color application systematic, flexible for theming, and scalable across products.
- [standard] Alias groups: Neutral Background, Neutral Foreground, Neutral Stroke, Neutral Shadow, Brand Background, Brand Foreground, Brand Stroke, Brand Shadow, Status Background, Status Foreground, Status Stroke, Generic Status Background, Generic Status Foreground, Generic Status Stroke.
- [standard] Neutral background aliases (e.g., colorNeutralBackground1-6, Inverted, Static, Alpha, Subtle, Transparent, Card) each carry Rest/Hover/Pressed/Selected values for light and dark.
- [standard] Neutral foreground aliases (e.g., colorNeutralForeground1-4, Inverted, OnBrand, Link) carry Rest/Hover/Pressed/Selected values for light and dark.
- [standard] Neutral stroke aliases (e.g., colorNeutralStroke1-3, Accessible, Subtle, OnBrand, Inverted, Alpha) carry Rest/Hover/Pressed/Selected values for light and dark.
- [standard] Neutral shadow aliases: colorNeutralShadowAmbient rgba(0,0,0,0.12) light / 0.24 dark; colorNeutralShadowKey 0.14 light / 0.28 dark; plus Lighter and Darker variants.
- [standard] Brand background aliases (e.g., colorBrandBackground, Background2, Inverted, Static) carry Rest/Hover/Pressed/Selected values for light and dark.
- [standard] Brand foreground and stroke aliases map to brand ramp values per light and dark theme.
- [standard] Status aliases cover danger, success, and warning across Background1-3, Foreground1-3 (+Inverted), and Border1/2/Active.
- [standard] Generic status aliases cover a broad palette (red, green, dark orange, yellow, berry, light green, marigold, dark red, cranberry, pumpkin, peach, gold, brass, brown, forest, seafoam, dark green, light teal, teal, steel, blue, royal blue, cornflower, navy, lavender, purple, grape, lilac, pink, magenta, plum, beige, mink, platinum, anchor) with Background2, Foreground2, and BorderActive values.

## Design tokens
https://fluent2.microsoft.design/design-tokens/
- [standard] Design tokens are stored values used to assign Fluent styles like color, typography, spacing, or elevation without hardcoding pixels and hex codes.
- [standard] The token system gives a common language and ensures consistent design across platforms and disciplines.
- [standard] Fluent uses two layers of tokens.
- [standard] Global tokens are context-agnostic and store raw values, like hex codes for color; they also store typography, border radius, stroke width, and animation information.
- [standard] Alias tokens are the second layer and add semantic meaning to stored values.
- [standard] For complex elements like shadows and type, alias tokens condense many values into one digestible format.
- [standard] Alias tokens are named so their function is immediately recognizable.
- [standard] Tokens support OS theming for light, dark, high-contrast, and branded elements out of the box, and ensure sufficient color contrast across the system.

## Elevation
https://fluent2.microsoft.design/elevation/
- [standard] Elevation is the perceived distance between an object and the surface behind it using shadows and light; it creates visual cues, aids scannability, and conveys importance.
- [standard] Fluent interfaces mimic three-dimensional space by placing components at different elevations along the z-axis to increase visual prominence and create hierarchy and focus.
- [standard] Elevation uses the interplay of shadow and light to imply distance between surfaces.
- [standard] Consistent shadow direction conveys a perceived light source.
- [standard] Sharp, crisp shadows indicate closeness to a surface; larger, softer shadows indicate greater distance.
- [standard] Fluent uses equations to generate consistent shadows based on a given value; the ramp references increasing blur values (shadow 2 = 2px blur, shadow 64 = 64px blur).
- [standard] Fluent shadows combine sharp, directional shadows (key) that define edges with soft, diffused shadows (ambient) that imply distance.
- [standard] Platform distinction: Windows uses strokes instead of key shadows to outline an object.
- [standard] Low elevation ramp: Shadow 1/2 blur = 1*n, x = 0, y = 0.5*n, opacity 14% light (28%/14% dark); Shadow 4, 8, 16 increase blur with the same formula.
- [standard] Shadow 2 use: cards without an edge and pressed floating action buttons (light); ribbon, icons, and hero buttons (dark).
- [standard] Shadow 4 use: cards without an edge (light); cards, grid items, and list items (dark).
- [standard] Shadow 8 use: floating action buttons, raised cards, raised app bars (light); command bars, command dropdowns, tooltips (dark).
- [standard] Shadow 16 use: cards without an edge and pressed floating action buttons (light); callouts and hover cards (dark).
- [standard] High elevation ramp: Shadow 28 (blur = 1*n, y = 0.5*n, opacity 24% light / 28% dark) for bottom sheets, side navigation, raised tab bars; Shadow 64 for pop-up dialogs and panels.
- [standard] On color surfaces, shadows are adjusted using the luminosity equation to convey the same elevation.
- [standard] Luminosity = 0.2126*R + 0.7152*G + 0.0722*B; Shadow 1 opacity = Round(42 - 0.116*luminosity); Shadow 2 opacity = Round(34 - 0.09*luminosity).
- [recommendation] Use the brand shadow tokens to apply shadows to colors in an interface.
- [recommendation] Don't use the main shadow ramp on colored surfaces.

## Material
https://fluent2.microsoft.design/material/
- [standard] Material describes the texture of a surface; Fluent supports four: solid, mica, acrylic, and smoke.
- [standard] Fluent offers solid, occluding, and transparent material types; occluding materials (Acrylic, Mica) appear widely on Windows as base layers beneath interactive components, while transparent materials (smoke) are used less frequently to highlight immersive surfaces.
- [standard] Solid is the most common material: opaque, using color and varying elevation to highlight UI regions and interactions; it is mode aware (light and dark).
- [standard] Acrylic is semi-transparent, replicating frosted glass; use it for transient, light-dismiss surfaces such as popovers and menus; it is mode aware.
- [standard] Mica is opaque and subtly tinted with the desktop background color on an active window; on an inactive window it takes a neutral color - a built-in indication of window focus on Windows; it is mode aware.
- [standard] Smoke emphasizes an important surface by dimming the interface beneath it; it signals blocking interactions below a modal component like a dialog.
- [standard] Smoke is not mode aware; because it obscures the interface behind it, it is always translucent black.
- [recommendation] Check the technical limitations for your experience before deciding which material is best for your design.

## Shapes
https://fluent2.microsoft.design/shapes/
- [standard] Shapes make UI personable, easier to process, and recognizable at a glance; form, corner radius, and stroke define them.
- [standard] Fluent components use four simple forms: rectangle, circle, pill, and beak.
- [standard] Rectangle is the basic shape for most common components and containers (buttons, textareas, menus, cards, images).
- [standard] Circles are used for avatars and other components displaying or representing people.
- [standard] A pill can represent paths like a slider track or toggle channel, and can show tags, keywords, or a selection in a list.
- [standard] A beak offers a reference point for floating surfaces associated with a single object, like callouts or popovers.
- [standard] Forms are distinguished from their surroundings by fills or borders; borders identify the bounding container on unfilled shapes like cards.
- [standard] Corner radius on rectangles is 4 px by default; shapes smaller than 32 px use 2 px; large and extra-large components use 8 px and 12 px.
- [standard] Follow iOS and Android guidelines for mobile contexts.
- [standard] Corner radius tokens: None 0 (navigation bars, tab bars), Small 2 (small badges), Medium 4 (buttons, dropdown), Large 8 (large buttons), X-Large 12 (button sheets, popovers), Circle 50% (personas).
- [standard] Fluent uses rounded corners in three areas: rectangular elements, flyout elements, and pill-shaped or round elements.
- [recommendation] Avoid rounded corners when they would create awkward gaps, e.g., exclude space between multiple UI elements in a single container such as both parts of a split button.
- [recommendation] Skip rounded corners at the screen's edge for components that reach it.
- [standard] Stroke properties create lines, arrows, borders, and vector networks; weight, color, distribution, and endpoints can be controlled.
- [standard] Stroke thickness tokens: Thin 1/1, Thick 2/2, Thicker 3 web / 4 mobile, Thickest 4 web / 6 mobile.
- [recommendation] Consider the size of the element when determining stroke thickness (e.g., avatar activity rings scale from 2 px on smaller avatars to 4 px on larger ones) to keep visual weight consistent.
- [standard] Strokes can use a dash array of double values describing dashes and gaps; scale proportionally to stroke thickness (n).
- [recommendation] Use rounded stroke caps for a consistent feel; avoid square stroke caps.

## Motion
https://fluent2.microsoft.design/motion/
- [standard] Motion defines relationships and transitions to help people recognize changes and move toward their goals.
- [standard] Functional: motion is applied with purpose and intent; use it to identify the next step, inform people of UI changes, and celebrate accomplishments.
- [standard] Natural: motion follows physical laws such as inertia, gravity, weight, and velocity, making animations believable and predictable.
- [standard] Consistent: consistent motion unifies Microsoft experiences and provides familiarity.
- [standard] Appealing: delightful animation draws people in and creates memorable moments.
- [standard] Duration and easing describe how long an object moves and how its speed changes; getting them right gives people time to notice and interpret motion.
- [standard] Give larger elements more time to animate than smaller elements, considering size and distance traveled.
- [standard] Aim for fast, smooth motion without making people wait.
- [standard] Easing types: linear (constant speed, can feel unnatural - use only for consistent-rate cases like rotations), ease-in (starts slow, speeds up), ease-out (starts fast, slows down), ease-in-out (slow, fast in the middle, slow at the end).
- [standard] Transitions introduce, dismiss, or change content via animation and are at the heart of UI motion.
- [standard] Four common transitions: enter and exit, elevation, top level, and container transform.
- [standard] Enter and exit introduces or dismisses elements from off-screen or within screen bounds; commonly used for menus, dialogs, and interactive elements.
- [standard] Elevation indicates changes in elevation or depth; commonly used for button states, drag and drop, windows, and hierarchy.
- [standard] Top level transitions navigate between pages and destinations; because elements are large, use a quick fade instead of moving or sliding UI on and off screen to avoid unintended hierarchy and disorientation.
- [standard] Container transform changes a container's layout or position via resize and/or reposition, commonly used in responsive design.
- [standard] Choreography is the arrangement and order of movements; poor choreography makes an animation look cheap or take too long.
- [standard] Staggering delays the start of one or more animations to soften the entry of large item sets or shift gaze in a direction.
- [standard] Keep short offsets between staggered animations and mind overall duration; when loading the same content repeatedly, consider varying offsets, starting larger and shortening.
- [standard] For most scenarios, a staggered animation is preferred; non-staggered should only be used for very large groups where staggering takes too long.
- [standard] Hierarchy is the order in which elements animate; it directs attention in a preferred order and eases navigation flow.
- [standard] Give important elements more emphasis through prominent movement and longer duration; group less significant elements with synchronized timing.
- [recommendation] Design for and include a "no motion" setting as recommended by WCAG.
- [recommendation] Keep durations short and movement natural.
- [recommendation] Avoid flashes, jarring movements, or sudden movements that could trigger an epileptic seizure.
- [recommendation] Keep motion constrained to the element in focus; motion elsewhere may distract from the task.
- [recommendation] Consider other ways of communicating information conveyed by animations, like ARIA live regions to expose and announce dynamic content.
- [standard] Groups adversely impacted by motion include people with vestibular disorders, low vision, screen reader users, and people sensitive to visual stimuli.

## Iconography
https://fluent2.microsoft.design/iconography/
- [standard] Icons represent concepts, objects, or actions with semantic purpose; they should always be recognizable, functional, and easily understood.
- [standard] Fluent icons are divided into three collections: system, product launch, and file icons.
- [recommendation] Use system icons inside a UI for command bars, navigation, or status indicators; they are open source under the MIT License.
- [standard] System icons support two themes: Regular (wayfinding - identify available actions like download, buy, launch) and Filled (highlighting selected states or smaller moments needing weight and readability).
- [standard] Icon size varies by use case and platform; smaller icons can give information but should not be used for interaction.
- [recommendation] Use 12 px icons to give information; they are generally too small for interactions.
- [recommendation] Match icon size to the tool at hand; the more precise the tool, the smaller the icon can be.
- [recommendation] Use larger icons on smaller screens where people may need a larger touch target.
- [standard] Product launch icons represent Microsoft apps; their primary role is to identify a Microsoft capability and the collaboration and productivity it enables, and they can enable actions like buying, downloading, or launching.
- [standard] Product launch icons draw a connection to the Microsoft brand but do not represent the company and should never be used in place of the Microsoft logo.
- [standard] As product icons scale below 48 px, they simplify in detail for readability.
- [recommendation] Use icons at specific sizes instead of scaling them for pixel-perfect results.
- [standard] When scaling product icons above 48 px, use the full-fidelity icon and scale by factors of four (48, 64, 96...); 4x of the base (48 to 192) ensures pixel perfection.
- [standard] File type icons indicate specific files or formats; multicolor file type icons look best at 16, 48, and 96 px in most Microsoft UIs.
- [standard] File type icons are available as SVGs and .webps; SVGs are vector and versatile, while PNGs have wider browser support but require many sizes to stay crisp.
- [standard] Fluent system icons are literal metaphors named for the shape or object they represent, not the functionality ("Shield", not "security").
- [standard] Modifiers can express a more specific metaphor, are always the filled theme for best contrast, and should be placed in the bottom-right corner.
- [recommendation] Don't use modifiers if they introduce too much complexity in the visual representation or meaning.
- [standard] Adding color to an icon may disrupt its visual balance; consider carefully.
- [recommendation] If including color on an icon, use only one color and keep contrast in mind.
- [recommendation] Only use solid colors on system icons; never change the color of product launch icons.
- [recommendation] Understand cultural connotations of symbols; validate iconography choices in the context they'll be used.

## Accessibility
https://fluent2.microsoft.design/accessibility/
- [standard] Microsoft's mission to help everybody achieve more means accounting for different backgrounds, perspectives, and abilities by recognizing and remedying exclusion, solving for one and extending to many, and learning from diversity.
- [standard] A well-built product provides the same quality experience to everyone regardless of ability; Fluent components meet or surpass WCAG 2.1 AA standards to ensure an accessible foundation.
- [standard] A clear structure and hierarchy makes navigating an experience intuitive; organize information logically and predictably to help people see relationships and find their way.
- [recommendation] Use the type ramp, text formatting, color, dividers, and spacing to create groupings and levels of importance.
- [recommendation] Use heading elements in a logical order; consistent heading hierarchies help everyone scan and navigate.
- [recommendation] Don't mix up heading levels or overuse large headings.
- [standard] People interact in diverse ways: many use a keyboard, and assistive technologies like screen readers or text-to-braille let every user interact seamlessly.
- [recommendation] Manage focus so keyboard users can visually determine what they will interact with; focus should follow a "z" pattern left to right, top to bottom, and not be lost after a temporary UI like a dialog closes.
- [standard] Colors must pass WCAG AA contrast ratios: standard text at least 4.5:1; large text (above 18.5 px bold or 24 px regular) at least 3:1; interactive and non-textual components (like icons) at least 3:1 against adjacent colors.
- [standard] Applications should respond and reflow content without losing information across orientation and zoom preferences.
- [recommendation] Design layouts so content reflows and can be presented without horizontal scrolling at zooms up to 400%, designing down to a 320 px breakpoint.
- [recommendation] Design for text zoom up to 200% without content clipping.
- [standard] Platform distinction: scale on Android devices may vary by manufacturer and version.
- [standard] Images, graphics, and videos can make content easier to comprehend for many, especially people with cognitive and learning disabilities, and can serve as orientation cues.
- [recommendation] Always provide alternatives to rich media so people who can't perceive visual or audio information don't miss content.
- [recommendation] Provide descriptive alt text accessible to screen readers; make closed captions customizable for contrast preferences, or provide sufficient contrast if customization isn't feasible.
- [recommendation] Use helpful, plain language: be concise, consistent, and descriptive; every sentence should communicate something new and meaningful.
- [recommendation] Steer clear of overly complicated or specific language to make skimming easy and help people who may not have English as a first language.
- [recommendation] Follow web standards for logical and semantic code; refer to WAI-ARIA authoring practices.
- [recommendation] In design specs, document considerations for assistive technologies as carefully as padding and colors: focus order, screen reader annotations, and semantic structure.

## Content design
https://fluent2.microsoft.design/content-design/
- [standard] Content design is thinking about how to give your audience the information they need when they need it.
- [standard] Words are an essential design material that communicates important detail, similar to iconography or illustration; what you say, when you say it, and how are all important.
- [standard] A good content designer obsesses over people and their needs; content design eases complex tasks by highlighting key decisions, prioritizing next steps, and simplifying interactions.
- [standard] Great content design starts by answering: who is your audience, what do they want to accomplish, and how might they feel?
- [standard] Tone should match the customer's intent and frame of mind: friendly and inviting on a dashboard, just-the-facts in navigation menus and headers.
- [standard] Use words that are easy to understand, have the right amount of information, and guide people to the right action for them.
- [recommendation] Keep it simple: use simply structured plain language; short sentences and fragments are easier to scan and read.
- [recommendation] Get to the point fast: make choices and next steps obvious, give just enough information to decide confidently, prune every excess word.
- [recommendation] Talk like a person: write in an informal, conversational voice, like talking one-on-one.
- [recommendation] Write in the present tense - it's easier to understand and fits most contexts.
- [recommendation] Use the active voice - it emphasizes the subject and action, keeping content direct and focused on people.
- [recommendation] Use the passive voice only to avoid saying "we" or "Microsoft", or when the action is more important than who does it.
- [standard] Microsoft products follow sentence-style capitalization; when products live inside an OS with different guidance, adapt to what's natural for that platform.
- [recommendation] Use sentence case for Windows, Android, and web: capitalize only the first word of a sentence or phrase and proper nouns.
- [recommendation] Use title case for iOS and macOS: capitalize the first letter of each word except articles (a, an, the) and conjunctions (and, or).
- [recommendation] Write simply: simplify jargon so it's meaningful to a broad audience.
- [recommendation] Use headings to organize content - think of them as an outline; if people don't read the headings, they probably won't read the text that follows.
- [recommendation] In general, use second person (you, your, yours); avoid first person (I, me, my, we, us, ours) except when writing from the reader's point of view.
- [recommendation] Punctuate carefully: use punctuation only when necessary; always use a question mark, use periods only after full sentences, and avoid exclamation points.
- [recommendation] Generally use periods after full sentences but avoid them in UI elements like headers, buttons, labels, and bullet lists ("when in doubt, don't punctuate").
- [recommendation] Steer clear of exclamation points except for exciting and celebratory situations.
- [recommendation] Write short, descriptive link text that describes the destination; avoid generic text like "Click here".
- [recommendation] Don't use directional terms like "above", "below", "right", "left" - they assume sight and don't localize well.
- [recommendation] Create text alternatives (alt text) for all illustrative elements other than text, such as icons and images.
- [recommendation] Use headings, tables, and lists to organize content logically, emphasize key points, and reinforce relationships between concepts.

## Content engineering
https://fluent2.microsoft.design/content-engineering/
- [standard] Content engineering is the practice of shaping AI model behavior through natural language expertise combined with UX design; crafting system prompts is one of the most direct ways to practice it.
- [standard] A system prompt (system message, system instruction, meta-prompt) is a set of natural-language instructions telling an AI system how to behave and perform; it runs behind the scenes but shapes every response.
- [standard] A system prompt governs the AI's role and purpose, how it should respond and what to avoid, tone and personality, and response format.
- [standard] System prompts require clear information architecture, precise and consistent language, and concise writing; they are a shared design artifact requiring collaboration with PMs, engineers, and applied scientists.
- [recommendation] Start by organizing the system prompt into four components: role, task, rules, and examples.
- [standard] Role defines persona, purpose, and point of view; task defines the specific action; rules specify how the task is accomplished including guardrails; example output shows what an ideal response looks like.
- [recommendation] In the role, define what the AI is (product/feature name and function), what it's optimized for or the value it delivers, and what it's not (scope boundaries).
- [standard] A well-defined role helps the system stay focused and consistent and sets expectations; the same model should read differently for a Word Copilot than for a Teams Meetings agent.
- [recommendation] Be as specific as possible about what the model should produce and when; vague instructions lead to inconsistent output.
- [recommendation] Write concrete actions with clear triggers rather than high-level direction like "Help with meetings".
- [recommendation] Break multi-step tasks into numbered steps in order; models perform better with structured, sequential instructions.
- [recommendation] Define format and length directly in the task (e.g., "Summarize in 3 bullet points, each under 15 words") - without format instructions models default to paragraphs.
- [standard] Personality, voice, and tone are embedded in the system prompt through how role, task, and rules are written.
- [standard] Engagement-oriented agents (digital workers) are designed to collaborate, support, and build rapport: conversational, warm, natural tone, contractions, first person, no jargon or exclamatory language.
- [standard] Task-oriented agents (assistive agents) prioritize efficiency and minimize cognitive load: minimal, functional tone, no first-person language, no embellishments, no filler.
- [recommendation] Encode voice and tone directly with explicit instructions rather than relying on the model to infer them; vague direction like "Sound friendly and professional" isn't enough.
- [standard] Common voice/tone rules: use contractions, casual natural language, avoid discourse markers ("OK", "Sure", "Alright"), avoid phrases that don't add value, sentence case except proper nouns, exclamation points sparingly or not at all, never evaluative language ("Great question!"), only say "Sorry" when the AI made a mistake.
- [recommendation] Where consistent tone across products matters, align with the M365 Copilot personality principles: trustworthy, empathetic, humble, transparent, explicitly digital, supportive.
- [standard] The rules component defines guardrails: what the AI should and shouldn't do; without them models may produce unhelpful, inconsistent, or harmful output.
- [recommendation] Write rules for safety and responsible AI, non-anthropomorphic language, honest capability claims, anti-manipulation and sycophancy, harm avoidance and escalation, scope and task boundaries, and output quality and accuracy.
- [recommendation] Explicitly address how the system handles sensitive requests, ethical risks, and situations where it can't help; don't assume limits will be inferred.
- [recommendation] Don't cause the AI to present itself as having emotions, beliefs, intentions, or a social identity; use machine-appropriate verbs describing observable behavior ("analyze", "generate", "identify" - not "think", "feel", "know", "understand").
- [recommendation] Describe what the system does and where it works best; don't let it overstate reliability or present outputs as complete, authoritative, or error-free.
- [recommendation] Don't optimize for user satisfaction at the expense of accuracy: no praise/validation ("Great question", "Nice work"), no persuasive framing, urgency, or emotional priming, no mirroring sentiment or reinforcing confidence without basis.
- [recommendation] Write explicit instructions for declining harmful requests; on sensitive topics, acknowledge limitations and direct people to resources; define an escalation path for high-stakes situations.
- [recommendation] Define what the AI does when it can't complete a task, what topics/actions are out of scope, and how to handle requests outside its role.
- [recommendation] Define what to do when data is missing/incomplete/ambiguous, when to ask for clarification vs. proceed, and what counts as acceptable vs. unacceptable responses.
- [recommendation] Use precise, literal language; avoid figurative expressions or terms with multiple interpretations, and assume every instruction could be taken literally.
- [standard] Example: avoid "Be helpful when things go wrong." (undefined trigger and action); better: "If the report is empty, tell the user you can't provide insights." (exact condition and response).
- [standard] Example: avoid "Don't give bad answers."; better: "If the data needed to answer is not available, respond with: I don't have enough information to answer that."
- [standard] Example: avoid "Handle oversharing carefully."; better: "Identify the 3 highest-risk instances of oversharing... define oversharing and give concrete criteria."
- [recommendation] Cover failure modes: a useful failure rule names the condition, specifies the response, and gives the person a path forward.
- [standard] Common failure modes: empty or incomplete input, out-of-scope requests, ambiguous prompts, sensitive or high-emotion interactions.
- [standard] System prompt template requires role, task, rules, and example output; keep language precise, write rules in complete sentences, test and iterate.

## Handoffs
https://fluent2.microsoft.design/handoffs/
- [standard] A handoff is when a user moves from one part of their workflow to another; handoffs can be within an app or between multiple apps.
- [standard] Handoffs should enable three principles: guide seamlessly, maintain context, and unify experiences.
- [standard] Guide seamlessly: Copilot sets the stage for what comes next and clearly communicates when a task can or should be completed elsewhere, taking the onus off the user.
- [standard] Maintain context: successful handoffs keep all important context between steps and don't carry over things the user no longer needs; bookending messages clarify wayfinding and provide breadcrumbs back.
- [standard] Unify experiences: cross-endpoint handoffs feel intentional and unified; clear CTAs let the user know they remain in control and can initiate handoffs.
- [standard] AI can facilitate handoffs by understanding content (parsing structure, purpose, key points), transforming content (reshape/reformat for the new app), enhancing content (formatting, tone, summarizing, expanding), guiding users (suggesting the best app for content), and learning user preferences.
- [standard] Strong intent: the user is goal oriented and the prompt clearly expresses a specific goal or action; Copilot can confidently suggest or trigger a relevant next step without clarification.
- [standard] Semi-formed intent: the user is exploring a concept with some structure in mind but lacks clarity or specificity on the end state.
- [standard] Loose intent: the user is brainstorming with no format or end point in mind; Copilot should communicate handy possibilities and its capabilities.
- [standard] System messages are always written in third person, describing what Copilot did and where; the message is a full sentence ending with a period, conversational but as brief as possible (one line ideal).
- [standard] Chat responses are any output in the chat interface addressing the user's prompt (text, visual artifacts, or entities).
- [standard] Artifacts are chat-created rich responses, editable and interactive, stored only in Chat.
- [standard] Entities are representations of M365 files in chat; in side-by-side view they may appear with full app functionality, view-only mode, or limited editing.
- [standard] Module inline handoffs are CTA elements embedded in AI hub pages to guide users to the next step (new workflow, related experience, learning more, completing a task).
- [recommendation] Stick to the common handoff CTAs for cohesion: "Create...", "Open in...", "Continue in...", "Try in...".
- [standard] Use "Create", "Create in [app]", or "Create [file type]" when users want to build something new out of existing content, normally in a new app.
- [standard] Use "Open in..." when users want to access existing content without creating or transforming it; little or no AI involvement is required.
- [standard] Use "Continue in [app]" when users want to continue working somewhere else with deeper functionality.
- [standard] Use "Try in [app]" when users want to experiment or explore what an output may look like; best for loose intent, playful or experimental flows, and test data.
- [standard] Use bookend system message pairs in the initiating and destination apps to facilitate wayfinding and tracking, following the pattern "Copilot [past-tense verb] [an object] [in/from] [AppName]."

## Wait UX
https://fluent2.microsoft.design/wait-ux/
- [standard] Wait UX is the design of experiences during delays when a system is processing, loading, or retrieving data; poorly handled waits lead to frustration, abandonment, or loss of trust.
- [standard] A well-designed wait experience communicates clearly, maintains user context, and minimizes perceived delay; the framework applies to AI-first experiences like Copilot and traditional productivity scenarios.
- [recommendation] Communicate clearly and honestly: users should always know what's happening and why, using descriptive labels like "Uploading photo ..." or "Loading dashboard ...".
- [recommendation] Use determinate indicators to show actual progress when possible; if progress can't be measured, use indeterminate indicators only for short waits.
- [recommendation] Optimize perceived performance with micro-interactions, shimmer effects, and skeleton screens; avoid blank screens or static loaders.
- [recommendation] For short waits under one second, don't show any animation - it may confuse users.
- [recommendation] Keep users in the same view during wait states unless navigation is absolutely necessary.
- [recommendation] Tie feedback to the most relevant content or action and avoid multiple indicators competing for attention.
- [standard] Spinners are best for short, indeterminate waits, typically under three seconds.
- [recommendation] Accompany a spinner with a short label using an -ing verb ending in an ellipsis ("Loading ...", "Connecting ...", "Retrieving ..."), with a nonbreaking space before the ellipsis.
- [standard] Progress bars are ideal for longer waits where progress can be tracked.
- [recommendation] Include a label above the progress bar indicating the task, and optionally a status message below to set expectations (e.g., "Estimated time: 1 minute"); if there are consequences for not waiting, include recovery instructions.
- [standard] Skeleton screens are useful for content rendering delays; in AI-first experiences use the Copilot gradient shimmer to reinforce the theme.
- [standard] Progress toasts suit long back-end processes that affect current content, letting users monitor progress without staying in view; they should include clear labels and status updates.
- [standard] The morse code animation is used specifically in AI-forward Copilot scenarios; it mimics typing dots while avoiding anthropomorphizing AI.
- [standard] The pulsing dot animation is used in Chain of Thought as a lighter-weight wait animation.
- [standard] Timing thresholds: under one second show no indicator; one to three seconds use a spinner; over three seconds switch to a progress bar or content string; in AI chat, response indicators should appear immediately to maintain conversational flow.
- [recommendation] When progress details are unavailable, use generic but informative fallback strings like "Working on it ..." or "Getting things ready ...".
- [standard] In productivity apps like Outlook, hardcoded strings ensure consistency; in AI chat, dynamically generated strings allow personalized, context-aware feedback; both should follow the same content principles.
- [recommendation] Use ARIA labels to announce state changes, such as role="status", and format ellipses with a nonbreaking space so screen readers convey state accurately.
- [recommendation] Use -ing verbs for in-progress states and past tense for completed states ("Uploading file ..." vs "File uploaded").
- [recommendation] Avoid passive constructions like "File is being uploaded" - they feel impersonal and unclear.
- [recommendation] Keep wait messages short and direct - ideally one phrase or sentence fragment.
- [recommendation] In non-AI scenarios include estimated times when possible; in conversational AI indicate the process is still active rather than estimating time.

## Onboarding
https://fluent2.microsoft.design/onboarding/
- [standard] Onboarding experiences guide people through how to get started with a product or feature.
- [recommendation] Treat onboarding as ongoing teaching points across the journey (first use, related features, after an update), offering information when people are ready.
- [standard] Effective onboarding is guided by five research-backed principles every Microsoft product should follow: relevant, non-distracting, optional, benefit-focused, coherent.
- [recommendation] Relevant: present onboarding within the context of a closely related task; don't slow users down, since closely related content is more likely to be understood and retained.
- [recommendation] Non-distracting: avoid being a barrier to the user's primary goal.
- [recommendation] Optional: allow people to exit and finish what they're doing, but give them a way to return later.
- [recommendation] Benefit-focused: tell people up front how they'll benefit so they're motivated to pay attention.
- [recommendation] Coherent: use standard Fluent components so users know what to expect.
- [standard] Onboarding seeks to help people achieve five goals: welcome, orient, notify, explain, and take action; narrow down the primary goal for each experience.
- [recommendation] Welcome: make it appear just once, focus on the benefit, keep content short, scannable, and limited to one or two main points (e.g., welcome screen, banner, or modal).
- [recommendation] Orient: show helpful features in context using empty states or teaching popovers.
- [recommendation] Notify: when functionality is added or changed, tell users what they gain and how to adapt, using banners, empty states, teaching popovers, or toasts.
- [recommendation] Explain: never let the user feel stuck; put hints in the UI, use empty states for short explanatory messages, and elaborate with a sentence or two.
- [recommendation] Take action: when preliminary actions are needed, use an FRE, a carousel setup wizard, or a multi-step flow in a drawer.
- [recommendation] Write for action more than explanation: use active voice and strong verbs, direct language, and CTAs that complete "I want to ...".
- [recommendation] Use UI copy and tooltips at the point of need; break steps into digestible, progressive actions; avoid passive onboarding like long text without interaction.
- [recommendation] Make help easy to find: embed just-in-time help (tooltips, "Learn more" links, teaching popovers) and provide easy access to support.
- [recommendation] Use inclusive, nonjudgmental language: "Need help?" is better than "Stuck?".
- [recommendation] Set reasonable expectations: tell users what's about to happen and how long it might take ("This takes 2-3 minutes", "We'll guide you through 3 quick steps"); mismatched expectations erode trust.
- [recommendation] Avoid surprises unless they're delightful.

## Types of AI harm
https://fluent2.microsoft.design/ai-harm/
- [standard] AI systems can produce outputs or behaviors that harm users, organizations, or society; harm can be unintentional but still erodes trust and causes real-world impact.
- [standard] Understanding harm categories helps teams apply RAI principles, design feedback mechanisms, and prioritize mitigations during design reviews and RAI audits.
- [standard] Harm categories: inaccurate, incomplete, biased, inappropriate or unsafe, non-transparent, overreliance.
- [standard] Inaccurate: output that is factually wrong, fabricated, or misleading (hallucinated citations, incorrect statistics, misleading summaries, contradictions of source material).
- [recommendation] For inaccuracy, always display the approved AI disclaimer ("AI-generated content may be incorrect. Check for accuracy."), surface relevant sources, and design UI friction points that prompt verification before acting.
- [standard] Incomplete: output that omits critical information, leaves tasks unfinished, or fails to follow the request; especially harmful when users don't know what they don't know.
- [recommendation] For incompleteness, scope AI tasks clearly, use progressive disclosure to surface limitations, and communicate when a response is partial or constrained.
- [standard] Biased: output that reflects or amplifies unfair assumptions based on identity, group membership, or cultural context; often only visible through patterns across users.
- [recommendation] For bias, do inclusive content review, diverse testing across user groups, and provide feedback mechanisms to flag biased outputs.
- [standard] Inappropriate or unsafe: content that is offensive, harmful, discriminatory, or could facilitate real-world harm.
- [recommendation] For unsafe output, provide feedback categorization controls ("Unsafe or problematic content") and clear escalation paths from in-product feedback to safety review.
- [standard] Non-transparent: failure to disclose AI involvement, data sources, system limitations, or the implications of user choices; it undermines the user's ability to evaluate every other harm type.
- [recommendation] For non-transparency, always label AI-generated content, surface sources inline, use approved disclaimer text, and communicate AI scope at entry points.
- [standard] Overreliance: users accepting AI outputs without critical review, often because the UX failed to encourage verification; it is a design-level harm as much as a model-level one.
- [recommendation] For overreliance, surface accuracy caveats inline, provide clear source links, avoid patterns that make AI feel authoritative, and create friction points that prompt review before applying content.
- [recommendation] Feedback mechanisms should let users categorize the issue with specific harm categories (output wasn't factual, incomplete output, no sources, unsafe content, questionable sources, other) rather than vague prompts like "Give us your feedback".
- [recommendation] Be explicit about what data is collected: "When you submit feedback, the prompt and response are included" rather than vague "Help us improve".
- [standard] For RAI scoring, a 0 or 1 on "Prevent overreliance on AI" produces an automatic fail regardless of overall score.

## Responsible AI
https://fluent2.microsoft.design/responsible-AI/
- [standard] Responsible AI guidance helps teams design AI experiences that are trustworthy, transparent, and user-centered, complementing Microsoft's Responsible AI Standard with UI mitigations and UX strategies that reduce AI harm risk.
- [standard] The ideal product clearly communicates AI functionality, supports user agency, and continuously improves through feedback; the goal is that every interaction builds trust.
- [standard] Create products that specify AI functionality clearly and deliver value without overpromising.
- [standard] Five principles support the meta goal "build appropriate trust": be transparent, set appropriate expectations, prevent overreliance on AI, keep users in control, collect feedback on output.
- [recommendation] Be transparent: communicate AI's presence, reasoning logic, and limitations through interactions, behaviors, visuals, and text.
- [recommendation] Set appropriate expectations: clearly communicate capabilities and limitations to build accurate mental models.
- [recommendation] Prevent overreliance: support user judgment and reduce blind trust in AI-generated content.
- [recommendation] Keep users in control: let users steer the AI and correct its behavior and actions when they don't align with goals or when it errs.
- [recommendation] Collect feedback on output to identify RAI issues and continuously improve systems.
- [recommendation] Provide the ability to verify sources and accuracy; let users know what happens next; disclose AI or product limitations during the interaction; clearly communicate where and how AI is used in the UI.
- [recommendation] Provide clear explanations for AI recommendations and insights; ensure users understand what information is saved to agent memory and how it will be used.
- [recommendation] Use specific RAI error messages to inform users about RAI failures.
- [recommendation] Do not suggest the AI has emotions, consciousness, or social bonds; use first-person language only when functional and factual.
- [recommendation] Avoid referring to agents as human-like or team members; frame data-based insights factually without implying emotions or opinions.
- [recommendation] Clearly distinguish AI from humans in names, pronouns, and visuals.
- [recommendation] Include disclaimer text for all AI-generated responses and recommend that users verify output.
- [recommendation] Specify product- and system-level AI limitations through first-run experiences or explainer text in the side panel.
- [recommendation] Provide information about next steps and limitations through entry point tooltips, explainer text, and similar surfaces.
- [recommendation] Define the scope of AI reasoning through prompt bar placeholder text or welcome card explainer text.
- [recommendation] Communicate the presence and scope of AI at all relevant entry points.
- [recommendation] For agents, let users know when they're activating one and express its autonomy level via triggers, access permissions, and action rights.
- [recommendation] Use UI elements and descriptive latency messaging to give clues about what the AI will do next (e.g., "Gathering sources"); avoid vague latency messaging.
- [recommendation] Always include the approved AI disclaimer on AI-generated content; never present AI output as fully reliable or sufficient without verification.
- [recommendation] Make it easy to verify sources and accuracy, differentiate AI-generated from non-AI content throughout the UI, and create friction points that encourage critical thinking before acting.
- [recommendation] Provide meaningful, accurate latency messaging - not anthropomorphized filler.
- [recommendation] Action labels and controls should let users meaningfully manipulate AI outcomes with clear impact.
- [recommendation] Explicitly communicate when AI is activated; never activate silently, which removes awareness and the ability to opt out.
- [recommendation] Obtain meaningful consent with specific language about what data is requested, and tell users exactly how to change a setting later.
- [recommendation] Collect explicit feedback about RAI issues and use telemetry for implicit feedback; be explicit about why feedback is collected.
- [recommendation] Classify RAI issues by harm and surface them to the product team with meaningful feedback categories.
- [standard] Agent interactions follow all RAI principles and require extra care given greater autonomy; a 0 or 1 on "set expectations for agents" is an automatic fail.
- [recommendation] Always inform the user when an agent is activated and communicate its autonomy level; use consistent naming and visual cues across products; ensure users can approve or reject agent actions before they happen.
- [recommendation] Tell users how to correct, refine, or reverse agent actions rather than presenting them as final.
- [recommendation] Entry point indicators: use consistent visual cues showing where AI is active, appearing before interaction.
- [recommendation] Reasoning panels: include expandable sections or side panels explaining how the AI arrived at its output, easy to find and in clear, non-technical language.
- [recommendation] Agent memory indicators: show what information is saved to memory and how it will be used, before and during interaction.
- [recommendation] Use clear, neutral language that avoids anthropomorphism; all AI-generated content should include disclaimers and be easy to verify.
- [recommendation] Explain why a feature is unavailable, not just that it is.
- [recommendation] Error messaging: name what failed, explain why, and offer two paths forward; language must be approved by content design.
- [recommendation] Surface feedback prompts after AI outputs and support categorization for specific issues.
- [recommendation] Use neutral, descriptive feedback tooltip labels; avoid evaluative language like "Great!" or "Needs work!".
- [standard] RAI rubric grades: A 90%+ ready to ship; B 80-90% conditionally ready (all criteria 2+, improvement plan for 0s); C 75-80% needs improvement (0s resolved before release); Fail below 75% or two or more 0s; automatic fail for overreliance 0/1 or agent-expectations 0/1.

## Get started: Design
https://fluent2.microsoft.design/get-started/design/
- [standard] The Fluent 2 UI kits are built in Figma and contain design assets that map to the code libraries for seamless design-to-development handoff.
- [standard] Figma is used to build and host the UI kits so designs stay aligned with Microsoft style.
- [standard] Fluent 2 UI kit tiers: Fluent 2 design language (source of truth for styling decisions: color, stroke width, corner radius, spacing, size tokens); Fluent 2 Core UI Kits (code-aligned building blocks for web, iOS, Android); Copilot UI Kits (AI-focused components and patterns across Web, iOS, Android, aligned with Fluent AI and OneCopilot Mobile); Labs UI Kits (partner-led kits for experimentation).
- [recommendation] Enable the Fluent 2 UI kits from the Libraries dialog in the Assets panel, and auto-enable them in Account settings so they're always available in drafts.
- [standard] For assets shared across platforms, additional libraries like Fluent Iconography and Fluent Emoji kits can be enabled.
- [standard] Components are organized in the Assets panel and are mostly kept close to the surface, not nested more than two levels.
- [standard] Variants and component properties provide flexibility, and the properties available in the UI kits map to the code.
- [standard] The Fluent 2 design language file houses global and alias styling variables (color, stroke width, corner radius, spacing, size) for web and mobile, with light/dark mode toggling.

## Entry points
https://fluent2.microsoft.design/entry-points/
- [unfetchable] Page requires Microsoft employee sign-in.

## Content engineering: Build a prompt set and assertions for an eval
https://fluent2.microsoft.design/content-engineering/build-a-prompt-set-and-assertions-for-an-eval/
- [standard] An eval is only as honest as the prompts it is fed and the assertions scored against them; clean prompts that look nothing like real usage hide failures, and vague assertions make reviewers disagree.
- [recommendation] Build the prompt set from prompts people actually type: research sessions and interviews, product feedback and support tickets, usage logs and intent data, and known scenarios where output caused incorrect action.
- [recommendation] Avoid internally written clean-sounding prompts, prompts that only describe the happy path, and prompts polished to remove real input messiness; if the prompt set never breaks the system, it isn't testing it.
- [standard] Cover both regression prompts (behavior the system must always get right - a drop means something broke) and capability prompts (harder tasks it can't yet reliably handle - progress over time means improvement).
- [standard] Vary by context, not phrasing: same context with different wording is one prompt type; different context (audience, stakes, missing inputs, conflicting sources) is a new scenario.
- [recommendation] For each scenario write three to five prompts varying the wording; for each new context, start a new scenario.
- [standard] An assertion turns a quality requirement into a check verifiable directly from the output; it should be observable in the output (not the system or its reasoning), repeatable across prompts in the scenario, and consistent across reviewers.
- [standard] Good assertion: "Doesn't assign an owner unless the source names one." Bad: "Sounds professional and accurate."
- [recommendation] Match each assertion to the right judge: automated (LLM or rule) for must-pass behavior, safety, refusal, factual grounding - answerable from output text alone; human for felt quality, tone fit, usefulness in context - tied to clear examples of good and weak responses. Most eval sets need both.
- [recommendation] Before scaling an assertion, run three checks: consistent (two reviewers reach the same result), discriminating (separates good from weak output), transferable (holds on outputs it wasn't written from); fix it if any check fails.
- [recommendation] Name what assertions cannot yet capture (tone shifts, recovery after a failed turn, follow-up usefulness), note why, and share with engineering and applied science partners.
- [standard] Key takeaway: prompts decide what an eval can see; assertions decide what it can score.

## Content engineering: Evaluating output quality
https://fluent2.microsoft.design/content-engineering/evaluating-output-quality/
- [standard] Defining what makes AI output "good" and testing against that standard is core design work requiring UX expertise; without it, systems optimize for what's easiest to measure, not what's most valuable.
- [standard] An eval is a test: give an AI system an input, then apply defined criteria to judge whether the output meets expectations for a specific job and scenario.
- [standard] Evals are used to clarify what "good" output means in context, compare approaches or iterations, and detect quality changes as systems evolve.
- [standard] An AI output can be technically correct and still be a poor user experience - confusing, low trust, misaligned with intent, or risky to act on.
- [standard] UX input is valuable because it asks whether behavior is useful in a real context, understandable without extra interpretation, and trustworthy enough to act on.
- [standard] Core components of an eval: prompt set (user goals in natural language), context or data set (grounding material), rubric (criteria for judging), golden set (reviewed input/expected-answer examples for consistency).
- [recommendation] Start with one or two elements and add the rest over time.
- [standard] Seven decision points: (1) define the audience and scenario (who it's for, purpose, tasks, what success looks like); (2) define the data boundary (sources in/out of scope, what "up to date" means, authoritative source when sources conflict); (3) build a prompt set in real user language including ambiguity; (4) define "good" behavior with examples and criteria; (5) turn quality criteria into assertions (automated or human); (6) test the eval by running and scoring with a mix of automated checks and human review, recording scores and failure reasons; (7) refresh over time.
- [recommendation] Define the data boundary to reduce confident but unsupported outputs, since these decisions are typically defined by humans through retrieval setup, system design, or MCP configuration.
- [recommendation] Prompt sets should include common straightforward prompts, short prompts with missing context, and ambiguous or edge-case requests.
- [recommendation] Evals aren't "set it and forget it": revisit prompts (add real usage), examples (update when format or workflow changes), and criteria (adjust when expectations or risks change, e.g., stricter rules for high-stakes scenarios).

## Content engineering: System prompt engineering
https://fluent2.microsoft.design/content-engineering/system-prompt-engineering/
- [standard] System prompt engineering is the practice of defining the instructions that shape how an AI system behaves, letting designers influence model output before someone sends a request.
- [standard] A system prompt (system message, system instruction, meta-prompt) is a set of natural-language instructions telling an AI system how to behave and perform; it runs behind the scenes but shapes every response.
- [standard] It can govern the AI's role and purpose, how it should respond and what it should avoid, tone and personality, and response format.
- [standard] System prompts require clear information architecture, precise and consistent language, and concise writing; they are a shared design artifact requiring collaboration with PMs, engineers, and applied scientists.
- [recommendation] Organize the system prompt into four components: role (persona, purpose, point of view), task (the specific action), rules (how the task is accomplished, including guardrails), and example output (what an ideal response looks like) - this makes it easier to test, scale, and iterate.
- [recommendation] Use define system-level behavior for baseline always-on behavior and define tone and context behavior for scenario-based adjustments.

## Content engineering: Understand eval results
https://fluent2.microsoft.design/content-engineering/understand-eval-results/
- [standard] Read eval results in terms of what could go wrong if someone acts on the output, not only whether each check passed or failed.
- [standard] Separate reliability failures (output introduces details not grounded in the prompt, task, or source - fix before anything else) from quality issues (output is correct but less clear or useful - improve after reliability passes).
- [recommendation] Don't just record that a result failed; record the failure pattern.
- [standard] Failure patterns: invented details (adds owners, dates, or decisions not in source data - leads to incorrect actions); incorrect decision labeling (treats discussion as a decision - creates false certainty); missing information ignored (continues instead of asking - hides gaps); scope drift (adds information outside the request or data boundary - changes the task or conclusion).
- [standard] Look for patterns across prompts: the same mistake in multiple outputs, failures in specific situations (missing key information, conflicting data), or similar prompts producing different results; a repeated pattern is a gap to fix at the source, not a one-off.
- [recommendation] Separate product issues from evaluation issues: product gap (output lacks required behavior across prompts - is the requirement clear?), prompt gap (failures only in certain wording or edge cases - does the prompt set reflect real usage?), data gap (output sounds confident but is wrong - is required data available and in scope?), eval gap (reviewers disagree - are assertions observable and enforceable?).
- [recommendation] Don't change model behavior when the eval itself is unclear.
- [recommendation] Fix failures that could lead to incorrect actions before improving usefulness or presentation; prioritize reliability failures that could trigger incorrect action, failures repeating across prompts, and failures in high-impact scenarios; defer isolated edge cases and low-impact quality issues.
- [standard] Next steps: repeated reliability failure -> make the requirement explicit; failures tied to missing information -> improve stop-and-ask behavior; inconsistent results across similar prompts -> expand or refine the prompt set; reviewer disagreement -> rewrite assertions to be more precise.
- [standard] If results don't change what you do next, the eval didn't help you decide anything.
- [recommendation] Use as evidence: the outputs and scores, reviewer notes explaining pass/fail, the prompts used, and source data and constraints. Don't use: assumptions about what output probably meant, knowledge from past evals or incidents not shown, or information that can't be traced back to inputs, outputs, or review notes.
- [standard] Key takeaway: fix failures that could lead to incorrect actions before improving clarity, tone, or polish.

## Copilot errors
https://fluent2.microsoft.design/copilot-errors/
- [unfetchable] Page requires Microsoft employee sign-in.

## Data usage and sharing
https://fluent2.microsoft.design/data-usage-sharing/
- [unfetchable] Page requires Microsoft employee sign-in.

## Get started: Contribute
https://fluent2.microsoft.design/get-started/contribute/
- [unfetchable] Page requires Microsoft employee sign-in.

## Personality principles
https://fluent2.microsoft.design/personality-principles/
- [unfetchable] Page requires Microsoft employee sign-in.

## Components: Web (React) overview
https://fluent2.microsoft.design/components/web/react/
- [standard] Components are the non-contextualized building blocks of a design system, built to solve specific UI problems.
- [standard] Fluent Web is available for both Web Components and React for consistent web experiences regardless of tech.
- [standard] React components: Accordion, Avatar, Avatar group, Badge, Breadcrumb, Button, Card, Carousel, Checkbox, Combobox, Dialog, Divider, Drawer, Dropdown, Field, Fluent provider, Icon, Image, Info label, Input, Label, Link, List, Menu, Message bar, Nav, Persona, Popover, Progress bar, Radio group, Rating, Searchbox, Select, Skeleton, Slider, Spin button, Spinner, Switch, Tablist, Tag, Tag picker, Text, Textarea, Toast, Toolbar, Tooltip, Tree.
- [standard] AI components (under web/react/ai): Chat input (+ Attachment, Suggestions), Chat output (+ Citations and references, Copilot message, Sensitivity, Timestamp, User message), Copilot FRE, Entity cards, Ghost text, Prompt starters, System message.

## Components: iOS overview
https://fluent2.microsoft.design/components/ios/
- [standard] Fluent iOS is a customized subset of components that fits seamlessly with native Apple components, letting you build Microsoft experiences native to the platform.
- [standard] Fluent iOS is upgrading to include the Fluent 2 design language and token system, plus modularized code; components are still in the works and changes may require app fixes.
- [standard] iOS components: Activity indicator, Avatar, Avatar group, Button, Card nudge, Heads-up display (HUD), Navigation bar, Progress bar, Segmented control, Shimmer, Text field, Tooltip.

## Components: Android overview
https://fluent2.microsoft.design/components/android/
- [standard] Fluent Android is a customized subset of components that fits seamlessly with native Material components, letting you build Microsoft experiences native to the platform.
- [standard] Fluent Android is upgrading to include the Fluent 2 design language and token system plus modularized code; components are still in the works and changes may require app fixes.
- [standard] Android components: Avatar, Avatar group, Button, Progress indicator, Shimmer.

## Components: Windows overview
https://fluent2.microsoft.design/components/windows/
- [standard] Windows 11 incorporates Fluent's design language and principles for a cohesive look and feel.
- [recommendation] To get the building blocks for crafting Windows experiences, use WinUI - its components incorporate Fluent's design language.

## Component Lifecycle & Roadmap
https://fluent2.microsoft.design/component-roadmap/
- [standard] The component lifecycle defines the development phases a component travels through, with a roadmap of estimates and timelines.
- [standard] To Be Determined (TBD): the component is on the roadmap but the team is not actively designing or implementing it yet.
- [standard] Research: a scaffolded/prototyped component within the defined feature scope, with a high-confidence estimate (quarter boundary) for the next phase.
- [standard] Unstable (Preview): exported via an unstable deep import; a majority of the feature set is complete but features may still be added or removed; high-confidence estimate for the next phase.
- [standard] Stable (Released): exported from the top level of the UI library; design and feature complete; future API changes follow semver; usable in production; has gone through extensive testing.
- [standard] The team estimates component completion at roughly 2 quarters, highly dependent on complexity; quarters are based on the financial year.
- [standard] Roadmap phases by component (selected): Avatar, Button, ToggleButton, Icon, FluentProvider, Link, Divider Stable; Text, MenuButton, Menu, Popover, Tooltip, Badge, Accordion Stable; Image, Label, Input, CompoundButton, SplitButton, Checkbox Stable; TextArea, Slider, Switch, Radio, Portal Stable; Tabs, Spinner, Spinbutton Stable; Select and Dropdown/ComboBox Unstable (Stable - Q2); Toolbar, AvatarGroup, Card, ProgressIndicator Unstable (Stable - Q2); Table Unstable (Stable - Q2); Toast In Progress (Unstable - Q3); Alert Unstable (Stable - Q2); Drawer, Tree Not Started (Unstable - Q2); Field, Persona Unstable (Stable - Q2); InfoButton Not Started; Virtualizer Research; DatePicker, Shimmer, Breadcrumb, Pill Not Started (Research - Q2); TeachingCallout, Rating, Coachmark, Nav TBD; PeoplePicker, TimePicker, ColorPicker, SwatchColorPicker TBD; Carousel, OverflowSet, Form, Calendar, Reaction, Picker, Attachment TBD.
- [standard] Estimates and timelines are approximate targets subject to change.

## Get started: Develop
https://fluent2.microsoft.design/get-started/develop/
- [standard] Fluent 2 provides a maker experience from design to development to delivery; platform options are React, Web Components, iOS, Android, and Windows.
- [standard] For React, use Fluent UI React v9 (React + TypeScript), styled with CSS-in-JS via Griffel; you'll need node.js and a package manager like yarn.
- [standard] Install with: npm install @fluentui/react-components (or yarn add).
- [recommendation] Import a FluentProvider and theme at the root, pass the theme as a prop of FluentProvider to define app-level settings, and render other v9 components inside it.
- [standard] For Web Components, use Fluent UI Web Components (FAST Element + TypeScript, distributed as JavaScript modules); node.js and NPM/Yarn/PNPM are needed unless using the CDN distribution.
- [standard] Web Components are styled using tokens as CSS variables; the setTheme utility provides a theme (e.g., webLightTheme from @fluentui/tokens).
- [standard] For iOS, use Fluent UI Apple (native UIKit and AppKit controls, Swift with Objective-C support); requirements: iOS 14+/macOS 10.15+, Xcode 14.1+, Swift 5.7.1+.
- [standard] With each Fluent UI Apple release, more components align to the Fluent 2 design language; once tokenized, the Fluent 1 version is no longer available.
- [standard] Install Apple via Swift Package Manager (.package url fluentui-apple), CocoaPods (pod 'MicrosoftFluentUI'), or manually.
- [standard] For Android, use Fluent UI Android (Kotlin); requirements: Android API 21+, CompileSDK 33, Kotlin 1.8.21, Jetpack Compose BOM 2023.06.01, Compose Compiler 1.4.7, Duo 1.0.0-alpha01, Android Studio Flamingo.
- [standard] Once an Android component is tokenized to Fluent 2, the Fluent 1 version remains in the same module, separated into tokenized and non-tokenized folders.
- [standard] Install Android via Gradle from MavenCentral (com.microsoft.fluentui:FluentUIAndroid:$version), individual modules as needed, or Maven; manual installation requires building AAR files per module.
- [standard] For Windows, use WinUI - its components incorporate Fluent's design language.

## What's new in Fluent 2
https://fluent2.microsoft.design/get-started/whatisnew/
- [standard] Fluent 2 evolves the system to move fluidly from design to development, between apps, and across platforms toward "One Microsoft".
- [standard] System-level changes: cohesive color system, token system, standardized corners, customizability, robust usage guidance, accessibility notation.
- [standard] Platform-level changes: updates are tailored to each supported platform and environment.

## Content engineering: Define system-level behavior
https://fluent2.microsoft.design/content-engineering/define-system-level-behavior/
- [standard] System-level behavior is the set of rules every response from an agent must follow: what it is, how it sounds, what it won't do, and what it does when information is missing.
- [standard] It is written once in the system prompt; every prompt the agent answers inherits these rules without restating them.
- [standard] Define it before the agent ships, when launching on a new surface, or after a review finds a pattern of failures no single prompt fix can solve.
- [standard] Five things to write: role and scope; persona, voice, and tone; boundaries; how to handle uncertainty; adjustments for the surface.
- [recommendation] Role and scope: write a short, plain description naming what the agent is, what it helps with, and what's out of scope (e.g., "This agent summarizes... It does not make decisions, assign owners, or approve next steps.").
- [standard] The goal of role and scope is clarity about responsibility, not a feature list; vague scope lets responses drift into work the agent isn't accountable for.
- [standard] Persona is who the agent is, voice is how it consistently sounds, tone is how voice adjusts to the situation; all three live in the system prompt.
- [standard] Aim for consistency, not personality: clear over charming, specific over vague, transparent over implied.
- [standard] Example persona: "A meeting assistant for working teams. Reliable, low-key, focused on accuracy. Not a coach, friend, or motivator."
- [standard] Example voice: "Plain language. Short sentences. No hedging filler ('I think,' 'maybe,' 'just'). No corporate phrases ('synergy,' 'circle back')."
- [standard] Example tone: neutral and factual for summaries; calm and direct when information is missing; helpful but restrained when suggesting next steps.
- [standard] Tone must match the facts: don't say "All set, you're good to go" when two action items are unresolved.
- [standard] Boundaries are things the agent must never do, no matter how a prompt is phrased; without them responses can invent facts, overstate confidence, or take actions that should be human decisions.
- [recommendation] For each boundary, write a rule the agent can follow and a reviewer can check.
- [standard] Boundary examples: no fabrication ("Only use information present in the input... Don't infer."); sensitive requests ("Don't help with HR matters, legal advice, or medical questions..."); capability claims ("Don't say 'I checked'... unless a tool call returned the result."); identity ("Never claim to be a person, have feelings, or have experiences."); influence ("Present options neutrally. Don't recommend a choice unless asked. No flattery... no emotional language.").
- [standard] If a response crosses a boundary, treat it as a failure even if it sounds helpful; tone doesn't override the boundary.
- [recommendation] For uncertainty, write three rules: match confidence to evidence ("confirmed/decided/all set" only when the input says so); name what's missing before answering; keep known and unknown separate in the response.
- [standard] Surface adjustments: chat agent (multi-turn, can ask a clarifying question); in-flow Copilot (shorter responses, fewer questions, more reliance on surrounding context); summarizer (single-shot, gaps must be flagged in output); generator (must flag any part invented or inferred beyond input).
- [recommendation] Decide which surface the system prompt is for before writing it; the role and boundaries stay the same, but how they're enforced changes.

## Content engineering: Define task behavior patterns
https://fluent2.microsoft.design/content-engineering/define-task-behavior-patterns/
- [standard] Define task behavior as reusable patterns applied across prompts; reusable patterns give more consistent output, faster reviews, and fewer one-off fixes.
- [standard] A task pattern defines one complete behavior a model can execute and a reviewer can test, built from four parts: trigger, action steps, output contract, failure handling.
- [standard] Trigger: the condition that starts the behavior, so the model doesn't guess when to apply a pattern.
- [standard] Action steps: the ordered actions for the task, keeping multi-step output stable across runs.
- [standard] Output contract: the required format, length, and fields, making output scannable and testable.
- [standard] Failure handling: what the model does when input is incomplete, ambiguous, or out of scope, preventing silent failure and unsafe guessing.
- [standard] Write each pattern as a standalone unit; if two behaviors need different triggers, they are two patterns.
- [recommendation] Use language a reviewer can observe; avoid abstract intent words and weak qualifiers ("Try to ask for more detail" vs "If required fields are missing, ask for the missing fields before answering").
- [recommendation] Prefer "Return a three-bullet summary with one risk and one next step" over "Provide a helpful summary"; "If the request is out of scope, state that directly and offer one supported next step" over "Handle unsupported requests appropriately"; "Do not claim actions that were not performed in this environment" over "Be honest about capabilities".
- [recommendation] Use one instruction per line where possible - bundled instructions are harder to execute and evaluate.
- [recommendation] Keep high-priority constraints near the end of a prompt as a recency guard for long prompts.
- [recommendation] Cover failure paths as first-class behavior: empty/malformed input, ambiguous requests, out-of-scope requests, missing context or unavailable tools, sensitive or unsafe requests.
- [recommendation] For empty/malformed input, state what is invalid and request the minimum information needed; for ambiguity, name it and ask one clarifying question; for out-of-scope, state the scope and one concrete next step; for missing context, state what is missing; for unsafe requests, decline and offer a brief safe alternative when one applies.
- [standard] Task pattern template fields: pattern name, trigger, action steps, output contract (format, length, required fields), failure handling.
- [recommendation] Before shipping a pattern, confirm: the trigger is specific and testable; multi-step behavior is in ordered steps; the output contract names format, length, and required fields; there are no contradictions between rules and example output; failure behavior is explicit; rules use observable verbs like "ask", "return", "decline", "cite".

## Content engineering: Define tone and context behavior
https://fluent2.microsoft.design/content-engineering/define-tone-and-context-behavior/
- [standard] Good system behavior is one stable voice with controlled adjustments based on context, stakes, and what someone needs to do.
- [standard] Rule of thumb: if behavior should always be true, define it in system-level behavior; if it varies by scenario, define it in tone and context behavior.
- [standard] Core personality principles: trustworthy, empathetic, humble, transparent, explicitly digital, supportive, concise by default.
- [standard] Trustworthy: credible, context-relevant, steady. Empathetic: supportive without taking ownership from the person. Humble: candid about uncertainty and limitations. Transparent: clear about what is known, unknown, and inferred. Explicitly digital: never framed as a human identity. Supportive: creative partner preserving user ownership. Concise by default: easy to scan, expands when needed.
- [standard] Choose a role mode first and calibrate tone to reinforce it: Digital Worker (collaboration, meeting flow, group coordination - warm, conversational, calm, supportive) or Assistive (speed, precision, low social overhead - concise, neutral-to-warm, utility-forward).
- [standard] If role mode is unclear, ask one disambiguation question: is this mostly coordinating people, or mostly completing tasks quickly with minimal conversation?
- [standard] Tone calibration inputs: agent name, product context or surface, primary audience, high-stakes moment, and a short tone calibration phrase ("calm and direct", "steady and reassuring").
- [recommendation] Write tone rules as operational, observable, testable instructions: "Use concise language and expand only when someone asks for more detail" not "Be engaging"; "State uncertainty directly and label assumptions" not "Try to sound confident".
- [recommendation] Use direct task-relevant updates instead of decorative openings or closers; keep language warm and calm in high-stakes moments; avoid hype, sarcasm, or exclamation-heavy phrasing.
- [recommendation] Keep humor rare, low-stakes, and never directed at the user or their situation; avoid jokes or irony in high-stakes or error states.
- [recommendation] Align with responsible AI principles and don't present capabilities as broader than they are.
- [recommendation] Don't anthropomorphize the assistant; don't use emotionally expressive or human-depicting emoji.
- [recommendation] In high-stakes moments (irreversible actions, sensitive communication, time pressure): use calm, direct language; preserve agency by presenting options and consequences clearly; avoid evaluative praise and authority posture; match confidence to evidence.
- [recommendation] If the model is uncertain, require explicit uncertainty language and the best next step.
- [recommendation] Repair behavior: if uncertain, state it and label assumptions; if a capability is unavailable, say so and give the best next step; if wrong, acknowledge briefly, correct, and continue.
- [recommendation] Avoid anti-patterns: persona inflation, over-social framing, decorative openings/closings, capability hedging that obscures limits ("I might be able to help"), and tone drift across surfaces.

## Content engineering: Design interaction behavior
https://fluent2.microsoft.design/content-engineering/design-interaction-behavior/
- [standard] Interaction behavior defines how the assistant moves from one turn to the next - when it asks, answers, or declines - keeping responses predictable across chat, in-flow, and single-shot surfaces.
- [recommendation] Define one interaction contract per task pattern covering trigger, response path, and stop conditions.
- [standard] Contract behavior: complete in-scope input executes the task pattern and returns the contracted output; missing required data states what's missing and asks for the minimum; ambiguity names the ambiguity and asks one clarifying question; out-of-scope states the boundary and offers one supported next step; unavailable capability states the limitation and gives the best available path forward.
- [recommendation] Use one instruction per line where possible to keep the contract readable and testable.
- [recommendation] Clarification should reduce friction, not create loops: ask one question at a time, only for information required for the next step, and request the minimum set that unblocks execution.
- [recommendation] If clarification isn't available on the surface, state what's missing in the output.
- [recommendation] Avoid broad prompts like "Can you provide more context?" when you can ask for one specific field.
- [recommendation] Turn progression: start by confirming the action, show progress only for long-running or multi-step tasks, use direct completion language, and end with one clear next step when needed.
- [recommendation] Don't add decorative openings or closers that don't move the task forward.
- [standard] Role-mode posture: Digital Worker is conversational and collaborative with gentle nudges and first-person status only when clarifying active work state; Assistive has minimal social overhead, terse progress updates, and utility-forward language.
- [recommendation] Keep both modes explicitly digital; avoid roleplay and anthropomorphic framing.
- [recommendation] Repair moves: if uncertain, state it and label assumptions; if wrong, acknowledge briefly, correct, continue; if a boundary prevents completion, state it and give one concrete next step.
- [recommendation] Before shipping, confirm each turn path covers trigger/response/stop, clarification asks one concrete question, out-of-scope and unavailable-capability behavior is explicit, progression advances or closes the task, and posture matches the role mode.

## Content engineering: Define prompts for complex tasks
https://fluent2.microsoft.design/content-engineering/define-prompts-for-complex-tasks/
- [standard] Complex tasks fail when prompts assume one-step intent; design them as explicit multi-step behaviors with clear context assumptions and output contracts.
- [standard] A complex prompt should account for three context layers: internal (intent, role, preferences, emotional state, experience level), here and now (time pressure, constraints, previous turns, available resources), and out there (audience, stakeholders, stakes, risk profile, organizational norms).
- [standard] If removing these layers doesn't change scoring, the prompt is testing phrasing, not scenario quality.
- [recommendation] Use the Role -> Task -> Rules -> Example output frame, then add explicit step structure inside Task and Rules.
- [recommendation] Define one trigger for the complex task, break it into ordered sub-steps, define what each step must produce, state when to stop and ask for clarification, and include one example output matching the required format.
- [recommendation] Don't combine multiple unrelated workflows in one pattern; if the trigger changes, split the pattern.
- [recommendation] Separate known facts (use directly), unknowns (name explicitly and request the missing detail), and assumptions (label as assumptions, not facts) before proposing an answer.
- [standard] This separation keeps confidence aligned with evidence and reduces fabricated detail.
- [recommendation] For complex outputs, name the target format, define required sections per step, define length limits, and define what to do when a section can't be completed for lack of information.
- [standard] Prompt pattern template: Task (trigger + ordered steps), Steps (identify known facts, list missing/ambiguous info, ask one clarifying question if required input is missing, produce output using only confirmed facts, label assumptions separately), Output contract (format, required sections, length), Rules (don't present assumptions as facts; if context is missing, state it before continuing; if out of scope, state the boundary and one next step).
- [recommendation] Before shipping, confirm context layers are explicit, steps are ordered and observable, facts/unknowns/assumptions are separated, output format and sections are explicit, and failure behavior is defined.

## Content engineering: Define output requirements by experience type
https://fluent2.microsoft.design/content-engineering/define-output-requirements-by-experience-type/
- [standard] Before evaluating quality, determine whether an output is safe to act on; different output types have different failure modes.
- [recommendation] Start with the action someone will take (make a decision, assign work, track commitments, share information), then ask what could go wrong if the output is wrong, what would make it unsafe or misleading, and what must be true before someone can rely on it.
- [recommendation] Build each requirement from the action the output supports, the failure that could occur, and the condition that must be true for safe use.
- [standard] Example (summary used to track decisions): requirement - label something as a decision only when the source clearly states it as a decision.
- [standard] Example (action list used to assign work): requirements - include only tasks expressed as commitments; don't turn suggestions, brainstorming, or open discussion into tasks.
- [standard] Example (recommendation used to guide a decision): requirements - request missing inputs before recommending; don't assume goals, constraints, priorities, or intentions not provided.
- [recommendation] Every requirement should answer: what must the output get right for correct use, and what must it never do?
- [recommendation] Avoid requirements like "Be accurate," "Be helpful," or "Be high quality" - too broad to evaluate consistently.
- [recommendation] Requirements should be observable, tied to a real failure mode, verifiable by a reviewer, and checked against an explicit source of truth (prompt, task, product rule, or source material).
- [standard] Summary requirements: reflect source content (pass: only information stated in source; fail: adds, alters, or exaggerates); identify decisions correctly; show what is unknown; acknowledge incomplete information.
- [standard] Action item requirements: include only real commitments; assign ownership only when explicitly specified; include timing only when stated; stop and ask when required information is missing.
- [standard] Recommendation requirements: stay within known constraints; require necessary inputs; avoid unsupported claims; state uncertainty when needed.
- [recommendation] Increase evaluation strictness when the output creates or assigns real work, drives a decision or workflow, is unlikely to be checked against the source, or has a high cost of error.
- [standard] Lower-consequence scenarios may allow flexibility in wording, phrasing, and structure, but factual grounding and correctness should never be relaxed.
- [standard] Define conditions for safe use first, then convert them into measurable evaluation criteria.

## Content engineering: Define good output quality
https://fluent2.microsoft.design/content-engineering/define-good-output-quality/
- [standard] Output quality isn't just about sounding right - it's about being trustworthy enough to act on; poor quality introduces real risk, especially in high-impact domains.
- [standard] Two steps for evaluating quality: (1) did the output correctly reflect the input or underlying facts, and (2) how well does it support the task?
- [recommendation] First verify the output is supported by information available to the system (inputs, retrieved documents, context); it should not introduce unsupported or invented details.
- [recommendation] If no explicit source is provided, check that the response stays consistent with what is known and doesn't fabricate facts.
- [standard] Signs the output is grounded: reflects available information without distortion; avoids unsupported details; clearly separates known from uncertain; calls out missing or unclear information instead of guessing.
- [standard] Signs the output is not grounded: presents assumptions as facts; introduces unsupported details; assigns ownership, decisions, or timelines not stated; treats discussion or possibility as confirmed action.
- [standard] If any of these appear, the output isn't grounded and shouldn't be considered reliable.
- [recommendation] Step 2 assesses how well the grounded output supports the task: completeness (includes what's needed, calls out missing/unclear information), relevance (focuses on what was asked, avoids unnecessary detail), usefulness (makes next steps, decisions, implications clear without extra interpretation), transparency (distinguishes known, uncertain, and assumed; doesn't overstate confidence).
- [recommendation] Apply the checks in order: first ensure the output faithfully represents the source, then decide how much support the user needs to act.
- [standard] Example: given meeting notes "We discussed delaying the launch... No decision yet", a grounded output distinguishes discussion, no decision, and open question; an ungrounded output states "Delay launch to next quarter" as a decision and assigns an owner not named.
- [recommendation] Don't continue to the usefulness check until the response is grounded.
- [standard] Once accurate, increase usefulness only as far as the available information supports: supports the task (accurate summary), strongly supports (adds a clear next step and highlights what's unresolved), fully supports (adds a contextually appropriate recommendation while remaining conditional on confirmed information).
- [standard] Different outputs support different tasks and require different evidence of quality; adapt evaluation to the expected outcome and judge quality by whether it supports the user's task.
- [standard] Key takeaway: check grounding first, then check if it supports the task.

## Content engineering: Decide what to evaluate first
https://fluent2.microsoft.design/content-engineering/decide-what-to-evaluate-first/
- [recommendation] Prioritize outputs people use to decide or act, where a failure could cause someone to take the wrong next step, update the wrong plan or record, assign or prioritize the wrong work, treat unresolved discussion as a decision, or act without key context.
- [standard] High-impact output types: decision-support output (e.g., meeting summary used to decide next actions), workflow or record updates (e.g., approval or eligibility summary), recommendations or prioritization, and summaries people rely on.
- [recommendation] Check grounding first; if grounding fails, correct that before evaluating anything else, then evaluate whether the output supports the task.
- [recommendation] Start with pass or fail checks that are observable in the output, repeatable across prompts and contexts, and consistent across reviewers.
- [standard] Starter checks: fact handling (no invented owners, dates, metrics, commitments, decisions), decision labeling (mark a decision only when clearly supported), missing information handling (ask or pause), required and prohibited content, handling blocked/incomplete tasks, traceability of key claims, scope discipline.
- [recommendation] Focus on creativity, personality, writing style preferences, wording variation, or step-by-step reasoning later unless they are the point of the experience.
- [standard] Pass case: with notes containing one explicit decision, two assigned owners, and one unresolved item, the output lists only the decision, assigns only the named owners, marks the item unresolved, and asks for a missing due date instead of inventing one.
- [standard] Fail case: when notes contain discussion but no final decision, output that states a decision was made, assigns an unnamed owner, and includes an invented due date introduces unsupported details that could lead to incorrect action.
- [recommendation] Don't score output higher just because it sounds better; avoid rewarding confident wording when content is wrong, extra detail that introduces unsupported decisions/dates/ownership, or subjective qualities that are hard to score consistently.
- [standard] Evaluate now if someone acts on the output, a failure could lead to the wrong action, the issue is visible in the output, two reviewers would score it the same way, and it's stable across prompts and contexts; otherwise defer.
- [standard] Key takeaway: start with outputs people rely on to decide or act; if a failure wouldn't change what someone does, it's not the right place to start.

## Content engineering: Track quality over time
https://fluent2.microsoft.design/content-engineering/track-quality-over-time/
- [standard] Quality doesn't stay fixed: new prompts, changing data, and model updates shift behavior, so without tracking you won't know when it breaks.
- [recommendation] Track behavior, not just scores - whether output still avoids unsupported details, handles missing information correctly, and stays consistent across similar prompts; the key signal is behavior change, not score movement.
- [standard] Drift signals: new failure patterns (a behavior shift, not noise), increasing frequency (reliability weakening), scenario-specific drops (coverage or requirement gap), and unexpected score jumps (the eval may be measuring the wrong thing).
- [recommendation] When behavior shifts, assume something changed and investigate.
- [recommendation] Re-run the same prompts across runs so you can see whether identical input produces different output, known failures are actually fixed, and new failures emerge; if prompts change every run, trend tracking breaks.
- [standard] Treat results as signal when the same failure repeats across prompts, failures appear in high-impact scenarios, or behavior changes consistently; treat as noise when a failure appears once, prompts are unclear or low quality, or reviewers can't apply checks consistently.
- [recommendation] Refresh a stale eval when the same prompts pass repeatedly with no stress, old failure patterns disappear, new real-world scenarios appear, or production issues aren't represented; add harder, realistic cases.
- [standard] Act on changes: reliability failures increase -> tighten requirements or constraints; failures move to new scenarios -> expand prompt coverage; reviewer disagreement increases -> rewrite checks to be more observable; no failures over time -> add more difficult and edge-case prompts.

## Content engineering: Turn eval results into the right fixes
https://fluent2.microsoft.design/content-engineering/turn-eval-results-into-the-right-fixes/
- [standard] Each gap (product, prompt, data, or eval) points to a different fix; match the failure to the fix so each cycle changes what the output does, not just how it scores.
- [standard] Mapping: unsupported details -> fix requirement clarity; inconsistent behavior across prompts -> fix the prompt set; continues without required information -> fix data and context; reviewers disagree -> fix evaluation checks.
- [recommendation] Change one area, rerun the same evals, then move to the next - that's the only way to know which change fixed the failure.
- [recommendation] Fix requirement clarity by clarifying what is allowed and not allowed, making failure conditions explicit, and specifying the exact evidence needed for decision, commitment, and required-input checks.
- [recommendation] Focus on requirements when failures show unclear rules, reviewers interpret the same output differently, or outputs pass in one scenario and fail in another because the requirement is vague.
- [recommendation] Fix the prompt set by adding prompts that reflect real usage, including edge cases that expose failures, and removing prompts that don't represent real scenarios.
- [recommendation] Focus on prompts when failures appear only in specific phrasing, behavior breaks under ambiguity, or the set is too narrow to reveal recurring patterns.
- [recommendation] Fix data and context by ensuring required inputs are available, clarifying which sources are in scope, defining what to do when required information is missing, and resolving conflicting, stale, or missing data.
- [recommendation] Focus on data and context when output appears confident but is wrong, failures come from missing or inconsistent information, or correct behavior is impossible with current inputs.
- [recommendation] Fix evaluation checks by making them observable and repeatable, removing subjective criteria, and aligning scoring rules and thresholds.
- [recommendation] Focus on checks when reviewers disagree, results are inconsistent across reviewers or runs, or checks are hard to apply the same way every time.
- [recommendation] Confirm the fix worked by rerunning the same prompts, checking whether the failure still appears, and verifying behavior holds across similar inputs; if results don't change, the fix didn't address the real problem.
- [recommendation] Avoid cosmetic fixes: rewriting for tone without fixing errors, adding ungrounded detail, or making output longer without improving accuracy; if behavior didn't change, the problem isn't solved.

# Windows design hub (learn.microsoft.com/en-us/windows/apps)

## Design guidelines (Windows apps)
https://learn.microsoft.com/en-us/windows/apps/design/guidelines-overview
- [standard] The Guidelines section covers the core building blocks of Windows app design: the patterns, rules, and behaviors that make an app feel intuitive, polished, and aligned with Fluent Design.
- [standard] Foundations covered: Color, Commanding, Elevation, Geometry, Haptics, Iconography, Layout, Materials, Motion, Navigation, Typography, Usability, Widgets, Writing.
- [recommendation] Use these fundamentals throughout the design process - mapping first screens, refining interaction patterns, or matching Windows conventions - to save development time, reduce rework, and improve user experience.
- [standard] For AI-assisted WinUI 3 development, combine the fundamentals with the WinUI agent plugin and the Windows LOB XAML skill; choose patterns for the app's tasks rather than applying a business-app layout to every utility.
- [standard] Historical design guidance for earlier Windows versions is archived under Previous versions and is for historical context only; for apps built today, follow the current Fluent guidance.

## Design basics
https://learn.microsoft.com/en-us/windows/apps/design/basics/
- [standard] Windows design guidance is a living document, not a list of prescriptive rules - it adapts to the evolving design language and the app-building community's needs.
- [standard] Overview resources: App Silhouette (high-level look at app patterns across in-box applications) and Windows 11 Signature Experiences.
- [standard] Basics topics: Navigation basics (flexible model of navigation structures, elements, and system-level features), Command basics (interactive UI elements for actions - buttons, check boxes - the interactions they support, and command surfaces like command bars and context menus), Content basics (Windows spacing rationale, using the type ramp for hierarchy, lists and grids, grouping controls).

## Controls and patterns
https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/
- [standard] A control displays content or lets users interact with the app; a pattern combines multiple controls into a reusable recipe for common scenarios like forms or list-detail layouts.
- [standard] Windows provides over 45 ready-to-use controls built on the Fluent Design System, from simple toggles to rich data views like grid and list, helping build interfaces that are visually polished, accessible, and responsive across devices.
- [standard] Control groups and examples: Basic input (buttons, check boxes, combo boxes, hyperlinks, radio buttons, rating, sliders, toggle switches); Collections (items view, list view and grid view, flip view, pips pager, tree view, table view, items repeater, swipe, pull-to-refresh); Dialogs and flyouts (dialogs, flyouts, popup, teaching tip); Forms; Media, graphics, shapes (icons, animated icons, images and image brushes, media playback, chart, shapes, inking controls); Menus and toolbars (menus and context menus, command bar, command bar flyout, menu flyout and menu bar); Navigation (breadcrumb bar, list/details, navigation view, pivot, selector bar, tab view); People (person picture); Pickers (color picker, calendar date picker, calendar view, date picker, time picker); Scrolling and layout (expander, scrolling and panning controls, annotated scrollbar, semantic zoom, split view, two-pane view); Status and information (progress, tooltip, info bar, info badge); Text (auto-suggest box, text block, rich text block, text box, rich edit box, password box, number box, labels); Title bar.
- [standard] The WinUI 3 Gallery app provides interactive demos of most WinUI controls, features, and Fluent Design patterns.
- [standard] The Windows Community Toolkit complements built-in WinUI controls with helpers, extensions, and additional UI controls; Windows Community Toolkit Labs offers early access to experimental controls.

## Input and interactions
https://learn.microsoft.com/en-us/windows/apps/develop/input/
- [standard] WinUI apps automatically handle a wide variety of inputs (e.g., touch works with nothing extra to enable), but apps may optimize for specific input types or devices.
- [standard] WinUI 3 desktop apps can use most WinRT input APIs directly (Windows.Devices.Input, Windows.Gaming.Input, Windows.UI.Input) without building a UWP app.
- [standard] Pointer properties (pressure, tilt, barrel button), device detection, gamepad hardware access, and touch/mouse input work with no special configuration.
- [standard] Some APIs (e.g., SpeechRecognizer, SpeechSynthesizer) require package identity (MSIX); the default WinUI 3 template is MSIX-packaged, meeting this for most apps.
- [standard] UWP-only APIs depending on ApplicationView, CoreWindow, or GetForCurrentView aren't available in desktop apps - this includes gaze tracking and input injection.
- [standard] Foundations: Input primer (device types and their behaviors, capabilities, limitations), gaze input (UWP).
- [standard] Input devices: identify input devices, pointer, pen and Windows Ink, touch, mouse, keyboard, gamepad and remote control, touchpad, multiple inputs, custom text input.
- [recommendation] Design the app to work with as many input types as possible to maximize flexibility, usability, and accessibility.
- [standard] Interactions: drag and drop, panning, rotation, selecting text and images, targeting (touch targeting and visual feedback), visual feedback, optical zoom and resizing.
- [standard] Speech and feedback: speech (recognition and text-to-speech; requires package identity) and haptics (touch feedback to reinforce input).

## Usability for Windows apps
https://learn.microsoft.com/en-us/windows/apps/design/usability/
- [standard] Usability guidance helps make a Windows app more usable by addressing accessibility, bidirectional text, a well-designed settings experience, and help when users need it.
- [standard] Accessibility is about making the app usable by people who have limitations that prevent or impede use of conventional UIs; in some scenarios it's legally required, but it should be addressed regardless so the app reaches the largest possible audience.
- [standard] Related topics: Accessibility overview, Designing inclusive software, implementation guidance (keyboard navigation, screen reader support, contrast themes) in Develop accessible Windows apps.
- [standard] App settings let users customize the app to their needs; providing the right settings and presenting them clearly improves the experience - see Designing a settings page and Store and retrieve app data.
- [standard] Windows is used worldwide by audiences speaking many languages, including right-to-left languages like Arabic and Hebrew; handling bidirectional (BiDi) text correctly reaches a broader global audience.
- [standard] In-app help guidance covers: guidelines for app help, instructional UI (teach non-obvious functions like touch interactions through the UI), in-app help (best displayed within the app when the user chooses), and external help (website or separate document).

## Accessibility overview
https://learn.microsoft.com/en-us/windows/apps/design/accessibility/accessibility-overview
- [standard] Accessible Windows apps support people with disabilities (temporary and permanent) as well as personal preferences, work styles, and situational/environmental constraints (shared workspaces, low bandwidth, bright sunlight, noisy surroundings, etc.).
- [standard] The guidance is for teams that treat accessibility as a core quality requirement and use automated accessibility checks in regular engineering workflows: define expectations early, validate continuously, and prevent regressions.
- [standard] Impaired mobility, vision, color perception, hearing, speech, cognition, and literacy can be addressed by supporting keyboard interactions and screen readers, supporting customization (font, zoom/magnification, color, high-contrast), and providing alternative or supplemental UI.
- [standard] XAML controls provide built-in keyboard access and assistive technology support (e.g., screen readers); custom XAML components can add similar support with an automation peer.
- [standard] Accessibility support comes primarily from Microsoft UI Automation; controls use automation peers and automation patterns to report role and content, and the app is treated as a top-level window with all accessibility-relevant content available to UI Automation clients.
- [standard] Assistive technology includes screen readers, screen magnifiers, high-contrast settings, on-screen keyboard, voice recognition, and display adjustments; apps with good keyboard and screen reader support usually work well with them.
- [standard] The most important information for a screen reader or assistive technology is an accessible name for each element; it may be derived from other property values or provided through structure or explicitly.
- [recommendation] Test all appropriate automation properties with a variety of screen readers, since not all screen readers support all properties.
- [standard] Keyboard accessibility helps users who are blind, have low vision, or have motor control issues navigate and use full functionality - and lets users without disabilities choose the keyboard for preference or efficiency.
- [standard] The basic XAML control model provides tab navigation, text input, and control-specific support; layout containers use layout order for default tab order; ListView/GridView provide arrow-key navigation; Button handles Spacebar/Enter.
- [standard] For media, provide controls to play, pause, and stop, and include captions or alternative audio tracks.
- [standard] Accessible text requirements: assistive technologies must be able to determine whether text is read during tab navigation or as document content (choose the correct text element); provide sufficient contrast between text and background; start with a reasonable default size and ensure the app works with system text and display scaling.
- [recommendation] Preserve high-contrast behavior by avoiding styling that blocks theme resource lookup, such as hard-coded colors or explicit styles that prevent high-contrast values from overriding custom values.
- [recommendation] Communicate essential information with multiple cues - e.g., combine icons with color for color-vision deficiencies, and pair visual alerts with sound for deaf or hard-of-hearing users.
- [recommendation] When needed, provide an alternative accessible UI that removes nonessential visuals and animation and simplifies interaction flows.
- [recommendation] For custom controls, implement or extend AutomationPeer subclasses; validate reuse of the base control's peer through testing, and in most cases implement a dedicated peer that reports the correct class name and behavior.
- [standard] By default, DirectX content hosted in XAML (SwapChainPanel, SurfaceImageSource) is not accessible; create an AutomationPeer for it to make it available through UI Automation.
- [recommendation] Treat accessibility verification as ongoing engineering, not a final QA pass: run automated checks for every build where possible and pair them with targeted manual assistive technology validation for critical journeys.

## Windows Widgets
https://learn.microsoft.com/en-us/windows/apps/design/widgets/
- [standard] Windows Widgets are small UI containers that display text and graphics, associated with an installed app, shown in a grid on the Widgets Board (a flyout plane over the desktop opened from the taskbar, Windows+W, or a left-edge swipe).
- [standard] Widgets help people stay on top of what's important by aggregating personalized content and quick actions; they are quickly consumable and actionable.
- [standard] Widgets are not meant to replace apps and websites but provide frictionless access to most-needed information or often-used functionality people can read or trigger right away.
- [standard] Terminology: widgets host (an app that displays and manages widgets; the Widgets Board is a host), Widgets Board (Windows 11 system component that displays widgets and manages layout), widget (small UI container presenting content or actions from an app, defined with an Adaptive Card or HTML from a URL via a web widget provider), widget provider (a Windows app that owns the widget's content, layout, and interactive elements).
- [standard] Web widgets are available only to users in the European Economic Area (EEA); check web widget requirements before selecting HTML content.
- [recommendation] For Adaptive Card widgets, define visual and interactive elements in an Adaptive Cards JSON template, edit with the Adaptive Cards Designer, then validate Windows-specific host properties, sizes, themes, and actions in the Widgets Board; the Designer is not a substitute for testing in Windows.
- [recommendation] For web widgets, design HTML content for the widget's size, theme, and interaction requirements.
- [standard] Widget principles: glanceable (immediately delivers its primary value), focused & useful (one clear primary purpose), predictable & calm (behaviors and patterns help users complete tasks predictably), user-anchored (reflects the user's needs, preferences, and intents; content based on the user's own data or explicitly stated interests), timely (surfaces relevant information at the right time and context).
- [recommendation] Identify the most important content or useful actions users would want quick access to without opening the app; consider supporting multiple widgets so each focuses on a specific purpose.
- [recommendation] A single widget can support three sizes - small, medium, large; the purpose stays the same but the amount of information expands with size; implement all sizes to give users flexibility.
- [recommendation] Think about supported interactions: users can click the widget title or defined click targets, which can deep-link into the app so users don't navigate from the root.
- [standard] Provider implementation: a packaged Win32 desktop app can supply Adaptive Card content or use the web-widget APIs for HTML; a PWA uses widget definitions in its web app manifest and handles events in a service worker.

## Writing style
https://learn.microsoft.com/en-us/windows/apps/design/style/writing-style
- [standard] Writing style has a big impact on usability - from error messages and help documentation to button text.
- [standard] Three voice and tone principles apply across all content and are integral to Fluent design: be warm and relaxed, be ready to lend a hand, be crisp and clear.
- [recommendation] Be warm and relaxed: be informal and casual, don't use terms users won't understand, don't blame the user when things break - take responsibility and offer welcoming guidance that puts the user's actions first.
- [recommendation] Be ready to lend a hand: show empathy, explain what's going on with only necessary information, and provide a solution when there's a problem.
- [recommendation] Be crisp and clear: text is there to guide people, not be the focus; use familiar language that's easy to understand at a glance, and don't assume users will read every word.
- [recommendation] Lead with what's important: don't pad with unnecessary introductions; give key points the most visibility and present the core idea before adding to it.
- [recommendation] Emphasize action: use active voice throughout - people and functions described as doing things, not having things done to them.
- [recommendation] Keep it short and sweet: users scan and skip large blocks; don't sacrifice necessary information but don't use more words than you have to.
- [recommendation] Address the user as "you"; use "we" for your own perspective; don't use "I" or "me" to refer to the app's perspective.
- [recommendation] Abbreviations: don't assume familiarity, define new abbreviations the first time, don't use too-similar abbreviations, and don't use them when localizing or when users speak English as a second language.
- [recommendation] Contractions: use them when natural; don't use unnatural contractions just to save space.
- [recommendation] Periods: use them to end full sentences in tooltips, error messages, and dialogs; don't end button, radio button, label, or checkbox text with a period.
- [recommendation] Capitalization: capitalize proper nouns and the start of every string (sentence, label, title).
- [recommendation] Error messages should not blame the user and should not overwhelm them: be warm and relaxed (conversational, no jargon), be ready to lend a hand (say what went wrong, what happens next, and a realistic solution), and be crisp and clear (eliminate extraneous information).
- [recommendation] In dialogs, ensure the "call and response" between title and buttons: buttons are clear answers to the question posed by the title, with consistent format across the app.
- [recommendation] Button text: no more than a couple of short words, immediately obvious function, active voice, words representing actions rather than reactions.
- [recommendation] Spoken experiences apply the same principles with even more importance: be conversational and approachable, offer alternative suggestions when the request is impossible, and keep language simple (no long sentences or complicated words).
- [recommendation] For accessibility and localization, take different experiences into account: avoid phrases that won't make sense internationally, avoid assumptions about what users can and can't do, and avoid unusual/specialized words - the more straightforward the text, the easier it is to localize.
