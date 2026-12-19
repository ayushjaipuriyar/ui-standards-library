---
title: "Part 01 — Product Design Philosophy"
description: "Design principles are decision heuristics: short statements that help a team choose between options when no rule covers the case."
sidebar:
  order: 1
---

## Why principles matter (and what they are)

Design principles are decision heuristics: short statements that help a team choose between options when no rule covers the case. They sit between **values** (what a team believes, e.g. "this is for everyone") and **rules** (testable requirements, e.g. "body text must meet 4.5:1 contrast"). A principle that cannot rule an option in or out is a slogan, not a principle.

Two properties make a principle useful:

1. **It is falsifiable against a design.** You can look at a screen and say whether it follows "start with user needs".
2. **It resolves a real tension.** "Simple" only means something if it tells you what to cut when simple and complete conflict.

Keep that distinction in mind: the entries below mix documented principles from design systems with general HCI concepts, and each is labelled accordingly.

---

## 1.1 Human-centred design

**Definition.** An approach to interactive systems that focuses on users, their needs and requirements, and applies human-factors, ergonomics and usability knowledge throughout the design process (ISO 9241-210).

**Why it works.** Every interface is a model of some human activity. When the model is built from observation of real people doing real work, the interface fits the task. When it is built from the designer's imagination, it fits the designer.

**When it applies.** Always, but its *methods* scale: a two-person team can use five interviews and a job shadow; a large organisation can run longitudinal studies.

**Common misapplication.** Treating "the user" as a single imagined persona and skipping the observation step. HCD is an evidence process, not a mindset.

**Sources & confidence.** ISO 9241-210 [Standard]. The method guidance is [Recommendation]; see Part 11 for research methods.

## 1.2 User-centred design and user needs

**Definition.** Designing from the user's goals, context and constraints rather than from the system's internal structure or the organisation's org chart.

**Why it works.** Users arrive with goals, not feature names. Aligning the interface with goals ("send this invoice") rather than system objects ("create a ledger entry") reduces translation work at every step.

**When it applies.** Especially when the domain expert and the end user are different people (enterprise tools), or when the product is used under stress, one-handed, or infrequently.

**Common misapplication.** "Users asked for a faster horse." Stated needs are one input; observed behaviour, workarounds and pain points are often more informative. Distinguish stated, latent and unmet needs.

**Sources & confidence.** [Recommendation], grounded in HCD; supported by usability research (Part 11).

## 1.3 Design thinking

**Definition.** A human-centred, iterative problem-solving process popularised as five non-linear stages: empathise, define, ideate, prototype, test (d.school model). Related models exist (double diamond: discover, define, develop, deliver).

**Why it works.** It legitimises divergence before convergence and cheap prototypes before expensive builds. The stages are useful checkpoints, not a waterfall.

**When it applies.** Early product definition, ambiguous problems, cross-functional workshops.

**Limitations.** Critics have argued that the process can be shallow without deep domain expertise, that it underplays power and organisational context, and that its commercial version drifted into a workshop culture that substitutes for shipping. Treat it as a facilitation scaffold, not a theory of design.

**Sources & confidence.** [Interpretation]. The stages are a teaching model, not an empirical finding.

## 1.4 Simplicity

**Definition.** Reducing what a user must understand, decide or do to reach their goal.

**Why it works.** Every visible option, field and paragraph competes for attention and working memory (Part 02). Removing the unnecessary lets the necessary be seen.

**When it applies.** Always, but "simple" is not "few". Hiding a field the user needs creates a navigation problem instead of a form problem. The test is *effort to complete the task*, not *number of elements*.

**Common misapplication.** Removing labels, hints or escape routes in the name of minimalism. Clarity beats minimalism. A dense table can be simpler than six cleverly hidden menus for an expert doing daily work.

**Sources & confidence.** [Recommendation] across the surveyed design systems; the density exception is [Interpretation], supported by enterprise design guidance.

## 1.5 Consistency

**Definition.** Same things look and behave the same, internally and across related products; different things look different.

**Why it works.** Users transfer learning from one screen to the next. Inconsistency forces re-learning and erodes trust ("is this the same button?").

**When it applies.** Navigation, terminology, component behaviour, error handling, platform conventions.

**Common misapplication.** Consistency of *appearance* at the cost of consistency of *meaning*, or consistency across platforms where each platform expects its own conventions. "Consistent, not uniform" is the usual resolution: consistent in intent, adapted in form.

**Sources & confidence.** [Recommendation]; the adaptation caveat is [Interpretation] backed by platform guidelines (Part 15).

## 1.6 Familiarity and predictability

**Definition.** Using patterns users already know from the platform, the web or their other tools; making the system behave the same way each time.

**Why it works.** Learning is expensive; recognition of existing patterns is cheap. Predictability turns the interface into a tool rather than a puzzle.

**When it applies.** Core interactions (navigation, form controls, gestures) should be conventional; novelty is better spent where it creates real advantage.

**Common misapplication.** Clever custom controls for standard tasks (custom scroll, custom date picker, inverted gestures). Each novelty spends user attention.

**Sources & confidence.** [Recommendation]; relates to Jakob's Law (Part 02), which is a heuristic, not a law.

## 1.7 Progressive disclosure

**Definition.** Showing the essentials first and revealing advanced or rare options on demand, in a logical order.

**Why it works.** Reduces initial cognitive load and decision points without removing capability. Good for infrequent, advanced or dangerous settings.

**When it applies.** Settings, advanced search, onboarding, long forms (multi-step), expert toolbars.

**Common misapplication.** Hiding *frequently used* actions to look clean. If a disclosure costs an extra tap on the main path, it is the wrong trade. Also avoid deep nesting: two levels of disclosure is usually the maximum before users lose the thing.

**Sources & confidence.** [Recommendation] across design systems; supported by cognitive-load research (Part 02).

## 1.8 Recognition over recall

**Definition.** Preferring visible options, labels and context to remembering commands, codes or previous screens.

**Why it works.** Recognition is cheaper than recall; users should not have to hold information in working memory while acting on it.

**When it applies.** Menus, pickers, autocomplete, recent items, visible state, breadcrumbs, inline help, keeping entered values on error.

**Common misapplication.** Turning everything into a visible list and overwhelming the screen. Recognition aids should be scannable and grouped, not exhaustive.

**Sources & confidence.** [Recommendation] (a classic usability heuristic); grounded in memory research (Part 02).

## 1.9 Error prevention

**Definition.** Designing so errors are hard to make, then making them recoverable when they happen.

**Why it works.** A prevented error costs nothing; a corrected one costs time, trust and sometimes data. Prevention is cheaper than error messaging.

**When it applies.** Destructive actions, irreversible operations, constrained inputs, form validation, date formats, money.

**Common misapplication.** Blaming users ("user error") for slips the design invited: tiny targets, ambiguous labels, no confirmation on delete, free-text where a picker would do. Note the balance: excessive confirmation dialogs train people to dismiss them.

**Sources & confidence.** [Recommendation]; supports the distinction between slips and mistakes from Norman's work on human error.

## 1.10 User control and freedom

**Definition.** Users can undo, cancel, exit and change their mind; they are never trapped.

**Why it works.** Control lowers the cost of exploration, which is how people learn interfaces. Traps create anxiety and support tickets.

**When it applies.** Multi-step flows, modal states, long operations, destructive actions, autoplay.

**Common misapplication.** Fake exits (cancel that loses data silently), modals that cannot be dismissed, forced flows where skipping would be legitimate.

**Sources & confidence.** [Recommendation] (classic heuristic); aligned with Apple's emphasis on user agency and Android's back-navigation expectations.

## 1.11 Feedback

**Definition.** The system visibly, promptly and meaningfully responds to every action.

**Why it works.** Feedback closes the loop between intention and outcome (Norman's gulf of evaluation). Without it, users repeat actions, assume failure, or lose confidence.

**When it applies.** Every action, with intensity proportional to consequence: immediate micro-feedback for a tap, progress for long work, confirmation for completed results, errors that explain and suggest.

**Common misapplication.** Feedback that is late (no response for 1 s), noisy (toast for everything), or meaningless (spinners with no label for long operations).

**Sources & confidence.** [Recommendation]; grounded in the action cycle (Part 02).

## 1.12 Forgiveness and recoverability

**Definition.** The system assumes users will make mistakes and makes recovery cheap: undo, redo, drafts, autosave, clear error recovery.

**Why it works.** People explore and learn by trying. If mistakes are cheap, exploration is safe; if they are expensive, people freeze or leave.

**When it applies.** Editing, forms, destructive actions, offline work.

**Common misapplication.** Confirmation dialogs as the only safety net. Prefer reversible actions (undo) plus confirmation only for irreversible, high-cost ones.

**Sources & confidence.** [Recommendation]; relates to the undo/redo patterns documented by Apple, Material and GOV.UK.

## 1.13 Learnability

**Definition.** How quickly a new user can reach a first success, and how the product supports growth to expertise.

**Why it works.** Products are used across a skill curve. Onboarding handles the novice, progressive disclosure and shortcuts serve the expert, and consistency keeps the curve smooth.

**When it applies.** Onboarding, empty states, help, defaults, keyboard shortcuts, terminology.

**Common misapplication.** Optimising only for the demo moment (first-run tour) and not for the second week. Measure time-to-first-success and time-to-competence, not tour completion.

**Sources & confidence.** [Recommendation]; supported by research distinguishing first-use from long-term use (Part 11).

---

## Cross-cutting tensions

Principles conflict on purpose. Some documented tensions:

| Tension | Typical resolution |
|---|---|
| Simplicity vs. completeness | Keep the main path simple; disclose depth for experts. |
| Consistency vs. platform convention | Consistent intent, native form per platform. |
| Familiarity vs. innovation | Innovate only where the gain is demonstrable. |
| Error prevention vs. speed | Protect irreversible actions; let reversible ones be fast. |
| Feedback vs. noise | Intensity proportional to consequence. |

Resolving these explicitly, and recording the decision, is what turns a principle list into a working design system.
