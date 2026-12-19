---
title: "Part 11 — UX Research and Usability"
description: "UX research exists to reduce uncertainty about users, not to produce artefacts."
sidebar:
  order: 11
---

## Preamble

UX research exists to reduce uncertainty about users, not to produce artefacts. A method is worth using only if its result could change a decision. This part maps the methods, what each is good for, and its limits.

The primary framework is NN/g's three dimensions: **attitudinal vs behavioural** (what people say vs what they do), **qualitative vs quantitative** (why/how to fix vs how many/how much), and **context of use** (natural, scripted, limited, no product). Research also has a phase: **generative** (strategise), **formative** (design), **summative** (launch/assess).

---

## 11.1 The method landscape

| Method | Attitude/Behaviour | Qual/Quant | Context | Best for |
|---|---|---|---|---|
| User interviews | Attitudinal | Qual | Natural/scripted | Needs, vocabulary, mental models |
| Contextual inquiry / ethnography | Both | Qual | Natural | How work actually happens |
| Diary study | Attitudinal/behavioural | Qual | Natural, longitudinal | Behaviour over time, in-the-moment |
| Field study | Both | Qual | Natural | Real environment, constraints |
| Moderated usability test | Behavioural | Qual | Scripted | Why users fail, interaction detail |
| Unmoderated usability test | Behavioural | Qual/Quant | Scripted, limited | Broad coverage, metrics, quick checks |
| Card sorting | Attitudinal | Qual/Quant | No product | Mental-model groupings, IA labels |
| Tree testing | Behavioural | Quant | Limited | Findability in an IA without UI |
| First-click testing | Behavioural | Quant | Scripted | Is the first step obvious |
| Heuristic evaluation | Attitudinal (expert) | Qual | No users | Fast issue discovery against principles |
| Cognitive walkthrough | Behavioural (expert) | Qual | Scripted | Step-by-step learnability |
| Surveys | Attitudinal | Quant | Varies | Prevalence, attitudes, segmentation |
| Analytics | Behavioural | Quant | Natural | What happens at scale; where to dig |
| A/B testing | Behavioural | Quant | Natural | Causally testing one change on a metric |
| Benchmarking / SUS | Attitudinal/behavioural | Quant | Scripted | Comparable usability scores over time |

**Confidence.** [Research]/[Recommendation] from NN/g's method taxonomy; individual method details are expert practice.

## 11.2 Qualitative methods

**User interviews.** Semi-structured, open questions about past behaviour ("tell me about the last time you…"), not hypotheticals ("would you use…?"). 5–12 per segment is typical for saturation in discovery. Limit: self-report, recall bias, small samples.

**Contextual inquiry / ethnography.** Observe people in their environment, ask while they work. Best for understanding constraints, workarounds and vocabulary. Limit: time-consuming; observer effect; analysis-heavy.

**Diary studies.** Participants log experiences over days/weeks. Best for longitudinal or episodic behaviour (onboarding, health, infrequent tasks). Limit: attrition, self-report quality, needs prompts.

**Usability testing (moderated).** Facilitator, think-aloud, probing. Foundational for understanding *why* something fails. Limit: sample size, lab effect, facilitator bias.

**Usability testing (unmoderated).** Task-based, recorded, often remote and larger n. Best for validation and metrics. Limit: no probing, task misinterpretation, needs clear tasks.

**Card sorting.** Open (users create groups), closed (users sort into given groups), hybrid. Informs IA and naming. Limit: groups aren't navigation; results are messy.

**Tree testing.** Evaluates an existing hierarchy with no visual design. Complements card sorting (generate vs evaluate).

**First-click testing.** Shows a screenshot and asks where the user would click first. Strong predictor of task success in many studies. Limit: only the first step.

**Heuristic evaluation.** Experts review against heuristics (e.g. Nielsen's ten). Fast, catches obvious issues. Limit: expert opinion, not user evidence; multiple evaluators needed.

**Cognitive walkthrough.** Walk through tasks asking: will the user try the right action? Notice it? Understand the feedback? Good for learnability of new flows.

**Affinity mapping.** Cluster observations into themes. The synthesis step that turns raw data into findings; do it before deciding.

## 11.3 Quantitative methods

**Surveys.** Define the decision first; keep them short; avoid leading/double-barrelled questions; randomise where needed; watch response bias. Good for prevalence and prioritisation, bad for "why".

**Analytics / instrumentation.** Funnels, retention, path analysis, search logs, error logs. Good for scale and discovery; can't explain intent alone.

**A/B testing.** Random assignment, one primary metric, pre-registered analysis, enough sample, no peeking. Limits: only tests existing ideas, novelty effects, metric gaming, needs traffic.

**Benchmarking.** Repeated identical tasks to track usability over releases; SUS or task success/time/error metrics. Good for trend, bad for diagnosing causes.

**Usability metrics.** Task success, time on task, error rate, SEQ (Single Ease Question), SUS (System Usability Scale; 0–100; ~68 average per Bangor et al.).

## 11.4 Choosing a method

Ask in order:
1. What decision will this inform?
2. Is the question about what people do (behavioural) or what they say (attitudinal)?
3. Do I need to know why (qualitative) or how many (quantitative)?
4. What context matters: real environment, scripted task, or none?
5. What phase: explore, design, validate?

Then pick the cheapest method that answers it, and triangulate: usability tests + analytics + interviews answer more than any one alone (NN/g).

## 11.5 Sampling, bias and validity

- **Small samples** are legitimate for qualitative issue-finding, not for prevalence. The "5 users find 85% of problems" claim (Nielsen, 2000) is a heuristic with strong assumptions: homogeneous users, similar tasks, qualitative tests. It does not hold for quantitative or high-variance populations.
- **Recruit for diversity of behaviour**, not demographics only: power users, novices, edge conditions.
- **Beware leading questions**, social desirability, survivorship bias (only interviewing current users), interviewer bias.
- **Triangulate** across methods and data sources.
- **Report uncertainty** honestly: "6 of 8 participants", not "users hate it".

## 11.6 Synthesis and deliverables

- **Affinity mapping** → themes.
- **User journey maps** → stages, actions, pain points, emotions; useful to align teams, not as research in themselves.
- **Personas** → archetypes built from data, not imagination; useful for communication, dangerous when invented.
- **Jobs to Be Done** → the progress a user is trying to make; useful for framing features around outcomes.
- **Findings → recommendations** with severity: each finding should have evidence (quote/clip/metric), impact, frequency and a suggested action.
- **Research repository**: tag by product area, method, date; make it searchable; retire stale studies.

## 11.7 Operational practices

- Research operations: participant recruiting, consent and privacy, incentives, scheduling, recording, repository.
- Consent and data handling are mandatory: recordings are personal data; minimise, secure and delete per policy.
- Continuous discovery: small, frequent studies beat one big annual study.
- Democratise carefully: non-researchers doing research need training and a review path.
- Include people with disabilities and marginalised groups in recruitment, with accessible research tooling (captions, screen-reader-compatible surveys).

## Common mistakes

- Running a method because it's familiar, without a decision attached.
- Asking about hypothetical futures instead of past behaviour.
- Treating a small qualitative sample as a percentage.
- Leading questions and confirmation bias in analysis.
- Survey design with multiple variables in one question.
- A/B tests stopped early on a lucky result.
- Personas invented rather than derived.
- Research reports with no severity, no recommendation and no owner.
- No repository: the same study rediscovered yearly.
- Excluding people with disabilities from testing.
