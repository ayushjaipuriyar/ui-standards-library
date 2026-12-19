---
title: "Part 02 — HCI and Cognitive Psychology"
description: "Popular collections group a mixed bag under the name \"laws of UX\"."
sidebar:
  order: 2
---

## Preamble: on "laws of UX"

Popular collections group a mixed bag under the name "laws of UX". They are not one kind of thing:

- **Empirical laws** fitted to data under specific conditions: Fitts's law, Hick–Hyman law.
- **Memory phenomena**: the serial position effect, chunking.
- **Heuristics** coined by practitioners: Jakob's law, Nielsen's ten heuristics.
- **Perceptual principles**: the Gestalt groupings.
- **Popular but contested claims**: decision fatigue, ego depletion.

Use them as lenses that generate questions, not as proof that a design is right. Where a claim is contested, this part says so.

---

## 2.1 Cognitive load

**What it says.** Working memory is limited, and the effort of learning or solving a problem depends on how much of it the material demands. Sweller's framework distinguishes intrinsic load (inherent difficulty of the task), extraneous load (imposed by poor presentation or unnecessary processing) and germane load (effort spent building schemas).

**What it does and doesn't justify.** It justifies reducing extraneous load: consistent placement, chunking, clear labels, removing irrelevant decoration, not splitting attention between sources. It does *not* justify removing genuine complexity from expert tasks; intrinsic load is part of the work.

**How it shapes interface decisions.** Group related fields; keep instructions next to the field they explain (avoid split attention); show one step at a time in long flows; use formats that match the task's mental model; don't make users hold values from one screen while entering them on another.

**Misuse.** "Reduce cognitive load" used as a blanket excuse for fewer visible features, even when the user must then navigate more. Load moved around the interface is not load removed.

**Sources & confidence.** Sweller (1988), *Cognitive Science*. [Research] for the memory model; the germane-load component is debated. The interface guidance is [Recommendation].

## 2.2 Working memory

**What it says.** A limited capacity system for holding and manipulating information briefly (Baddeley & Hitch's model: phonological loop, visuospatial sketchpad, central executive; episodic buffer added later). Capacity is small: Miller's 7±2 is now generally treated as an upper bound for chunk-based span; Cowan argues the true focus-of-attention capacity is around 4 chunks.

**How it shapes interface decisions.** Never require remembering a code, a value or a location from a previous screen. Keep context visible (sticky headers, breadcrumbs, summaries before confirmation). Chunk long numbers and identifiers. Autofill and suggest.

**Misuse.** Designing flows as if users keep the whole form in their head, e.g. a multi-page wizard with no progress or review step.

**Sources & confidence.** Baddeley & Hitch (1974); Cowan (2001), *Behavioral and Brain Sciences*. [Research].

## 2.3 Mental models

**What it says.** People reason with internal representations of how a system works (Craik, 1943; applied to HCI by Norman). When the system's behaviour matches the model, it feels obvious; when it doesn't, users are surprised, blame themselves, or stop using it.

**How it shapes interface decisions.** Match the user's domain vocabulary and causality. If the system must work differently, teach the model early and consistently. Mismatches surface as errors: e.g. a "saved" file that actually needs a second sync step.

**Misuse.** Assuming the designer's model (the data model, the state machine) is the user's model. Users don't know your entities; they know their job.

**Sources & confidence.** [Research] for the concept; [Interpretation] for the specific design advice.

## 2.4 Affordances and signifiers

**What it says.** An affordance is a possible action offered by an object, relative to an actor (Gibson, 1979). Norman separated affordances from **signifiers**, the perceptible cues that indicate where and how an action can be taken: a button's shape, an underline on a link, a drag handle.

**How it shapes interface decisions.** Make clickable things look clickable, and non-clickable things not look clickable. Provide hover, pressed and focus states. Use familiar control shapes. On touch, every interactive area needs a visible boundary or a clear icon; hover does not exist.

**Misuse.** Flat design that removes all signifiers, so users must hunt for tappable regions; or decorative elements that look interactive. Both are testing failures, not taste debates.

**Sources & confidence.** Gibson (1979); Norman (1988, revised 2013). [Research] for the concepts; [Recommendation] for application.

## 2.5 Feedback loops and the action cycle

**What it says.** Norman models interaction as: goal → intention → action specification → execution → perception of result → interpretation → evaluation. The **gulfs** of execution (can I do it?) and evaluation (did it work?) are where design fails.

**How it shapes interface decisions.** Bridge the execution gulf with visible controls and clear labels; bridge the evaluation gulf with state that shows the result (loading, success, error, changed data). Every action needs an observable outcome.

**Misuse.** Silent operations, optimistic UI that never reconciles with the server, state changes with no visual trace.

**Sources & confidence.** Norman (1988, 2013). [Research] for the model; [Recommendation] for practice.

## 2.6 Hick's law (Hick–Hyman law)

**What it says.** Choice reaction time grows approximately linearly with the logarithm of the number of equally likely alternatives: RT = b·log₂(n+1) (Hick, 1952; Hyman, 1953 extended it to unequal probabilities).

**What it does and doesn't justify.** It is a real, replicated lab phenomenon for simple, homogeneous, unlabelled choices. It does *not* mean "fewer menu items is always better": with meaningful labels, categories and unequal likelihood, users don't scan every option with equal cost. Search, autocomplete, grouping and sensible defaults can beat simply deleting options.

**How it shapes interface decisions.** Limit choices at the moment of decision; group and prioritise; provide defaults and search for large sets; don't present a wall of equal-weight buttons.

**Misuse.** Citing Hick's law to strip necessary options into hidden menus. The goal is a shorter decision, not a shorter list.

**Sources & confidence.** Hick (1952); Hyman (1953). [Research] with strong boundary conditions; the menu advice is [Interpretation].

## 2.7 Fitts's law

**What it says.** Time to acquire a target is a function of distance and target size: MT = a + b·log₂(2D/W). Larger and closer targets are faster to hit.

**What it does and doesn't justify.** It justifies large touch targets, important controls near the working area, and edge/corner placement on desktop (a screen edge acts as an infinite target). It does not model scrolling, occlusion, fat fingers, or the cost of *reaching* on a phone: on touch, thumb reach matters as much as size.

**How it shapes interface decisions.** Minimum touch target sizes (platform guidelines: 44×44 pt iOS, 48×48 dp Android), spacing between targets, primary actions in easy reach, destructive actions not adjacent to primary ones.

**Misuse.** Icon-only buttons with 16 px hit areas; close buttons next to primary actions.

**Sources & confidence.** Fitts (1954). [Research] for pointer tasks; touch-target guidance is [Standard]/[Recommendation] per platform.

## 2.8 Jakob's law

**What it says.** Users spend most of their time on other sites, so they expect yours to work like the ones they already know (coined as a heuristic by Jakob Nielsen).

**What it does and doesn't justify.** It justifies conventional navigation, familiar control behaviour and standard icons. It is a heuristic, not an empirical law, and it has limits: users also adapt quickly to a coherent, well-signposted novel system, and platform-specific conventions differ.

**How it shapes interface decisions.** Don't reinvent the cart, the back button, the search field or the login form without a strong reason. When you must deviate, signpost it.

**Sources & confidence.** Nielsen's heuristic. [Interpretation] grounded in consistency research, not a lab law.

## 2.9 Gestalt principles

**What it says.** Perception groups elements by proximity, similarity, common region, continuity, closure, common fate and figure–ground (Wertheimer, 1923; modern treatments include Palmer's common-region finding, 1992).

**How it shapes interface decisions.** Proximity organises forms (label near its field, space between groups). Similarity signals the same kind of thing (same style for same function). Common region groups by container (cards, panels, fieldsets). Continuity guides alignment and flow. These work preattentively, before the user reads anything.

**Misuse.** Relying on borders only while spacing is inconsistent; mixing styles for the same element type; grouping unrelated controls in one card.

**Sources & confidence.** [Research] (perceptual principles with strong evidence); application is [Recommendation].

## 2.10 Miller's law and its limits

**What it says.** Miller (1956) observed limits around 7±2 in immediate memory span and absolute judgement, and stressed **chunking**: meaningful groups count as one item.

**Limits.** It was never a law of interface design, and it is frequently misquoted as "no more than 7 menu items" or "7 fields per form". Cowan (2001) argues the actual capacity is closer to 4 chunks. Memory span also depends on material, rehearsal and expertise.

**How it shapes interface decisions.** Chunk content: phone numbers, card numbers, long lists into labelled groups. Don't use a magic number as a design rule; use chunking and grouping.

**Sources & confidence.** Miller (1956), *Psychological Review*; Cowan (2001). [Research], with the popular version corrected.

## 2.11 Serial position effect

**What it says.** In free recall of lists, items at the beginning (primacy) and end (recency) are remembered better than those in the middle (Murdock, 1962).

**How it shapes interface decisions.** Put the most important navigation items first or last; repeat critical information in confirmation screens; place the most important field early in a form; order documentation so the first and last items carry weight.

**Limits.** It is about recall of lists, not visual scanning of a screen; its strength depends on list length, task and material. Don't over-generalise it to layout.

**Sources & confidence.** [Research]; application [Interpretation].

## 2.12 Decision fatigue

**What it says.** The popular claim is that the quality of decisions degrades as a person makes more of them. The most cited evidence is a study of Israeli parole decisions (Danziger, Levav & Avnaim-Pesso, 2011, PNAS), which found favourable decisions dropped through the day and spiked after a break.

**Limits and contested status.** Re-analyses argued the pattern could be explained by the ordering of cases and scheduling (e.g. prisoners with hearings after breaks may differ systematically), and the broader "ego depletion" literature has failed large preregistered replications (Hagger et al., 2016). Treat decision fatigue as plausible but not established.

**How it shapes interface decisions even so.** Reducing needless decisions remains good practice for reasons that don't depend on the fatigue theory: fewer choices lower effort and error (see Hick's law), and defaults are powerful. Sensible defaults, saved preferences, and batching are justified regardless.

**Sources & confidence.** [Research, contested]. Do not present the parole-judge story as settled science.

## 2.13 Information scent

**What it says.** People forage for information like animals for food: they follow cues (link labels, snippets, icons) that promise the information they need, and give up when the "scent" weakens (Pirolli & Card, 1999).

**How it shapes interface decisions.** Link and button labels should name the destination or outcome, not the mechanism ("View invoices", not "Click here" or "Manage"). Search result snippets should show the matching content. Navigation categories should use the user's vocabulary. Strong scent reduces backtracking.

**Misuse.** Cute or vague labels, category names that reflect internal org structure, truncated search snippets that hide the match.

**Sources & confidence.** Pirolli & Card (1999), *Psychological Review*. [Research] for the theory; [Recommendation] for labels.

## 2.14 Attention and perception

**What it says.** Attention is selective and capacity-limited (Kahneman, 1973). Visual processing has preattentive features (colour, size, orientation, motion) that pop out, while other distinctions need serial search (Treisman & Gelade, 1980). People miss changes they are not attending to (change blindness), and they learn to ignore things that look like ads or decoration (banner blindness).

**How it shapes interface decisions.** Use one strong visual signal for the most important thing per screen. Don't rely on subtle colour differences for critical states (also an accessibility issue). Place important information where attention already goes (focal content), not in peripheral chrome. Motion attracts attention, which is why it must be used sparingly.

**Misuse.** Competing accents everywhere, so nothing stands out; critical alerts styled like ordinary banners.

**Sources & confidence.** [Research] for the mechanisms; prioritisation advice is [Interpretation].

## 2.15 Recognition vs recall (psychology basis)

**What it says.** Recognising a stimulus is easier than reproducing it from memory. In interface terms, showing options beats requiring commands.

**How it shapes interface decisions.** See Part 01 §1.8. Menus, suggestion lists, recent items, visible state, and persistent context all offload memory.

**Limits.** Recognition is not free: scanning many options also costs time (Hick's law). The right design balances the two: a small, well-labelled, searchable set beats both a long memorised command list and an enormous visible menu.

**Sources & confidence.** [Research]; the balance is [Interpretation].

---

## Summary table

| Concept | Kind | Strongest practical takeaway |
|---|---|---|
| Cognitive load | Framework | Cut extraneous load; keep intrinsic complexity. |
| Working memory | Empirical model | Never require cross-screen recall. |
| Mental models | Theoretical construct | Match the user's model of the job. |
| Affordances/signifiers | Theoretical construct | Interactive things must look interactive. |
| Action cycle | Model | Bridge execution and evaluation gulfs. |
| Hick's law | Empirical law | Shorten decisions, not just lists. |
| Fitts's law | Empirical law | Size, spacing, reach of targets. |
| Jakob's law | Heuristic | Follow conventions unless deviation pays. |
| Gestalt | Perceptual principles | Group by proximity/region, not just borders. |
| Miller's law | Empirical, misquoted | Chunk; don't chase the number 7. |
| Serial position | Empirical phenomenon | First and last items carry weight. |
| Decision fatigue | Contested | Reduce needless choices; don't cite as proven. |
| Information scent | Theory | Label by destination and outcome. |
| Attention/perception | Empirical | One strong signal; don't rely on subtlety. |
| Recognition vs recall | Empirical | Show options; keep context visible. |
