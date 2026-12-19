---
title: "Document 5 — UX Research Handbook"
description: "A practical reference for planning, running and synthesising user research."
sidebar:
  order: 5
---

A practical reference for planning, running and synthesising user research. It expands Part 11 of the Master Handbook with method-by-method guidance.

The primary framework is NN/g's research method taxonomy (attitudinal/behavioural × qualitative/quantitative × context of use, plus generative/formative/summative phases). Method details below are standard practice, labelled [Recommendation]; claims of evidence are [Research].

---

## 1. Start with the decision

Write the decision before choosing a method:

- "Should we ship A or B?" → comparative usability test or A/B test.
- "Why do users abandon at step 3?" → analytics + moderated usability test.
- "What do users need from the new feature?" → interviews + contextual inquiry.
- "Is our IA findable?" → tree testing.
- "How do users group these settings?" → card sorting.
- "Is this release better than the last?" → benchmark study or analytics.

No decision, no study.

## 2. Research plan template

```
Decision this informs:
Research questions (3–5 max):
Method(s) and why:
Participants: who, how many, recruitment, incentives, accessibility needs
Tasks / questions / stimuli:
Metrics (if quantitative):
Logistics: dates, tooling, consent, recording, data storage
Analysis plan:
Deliverable and audience:
```

## 3. Methods in practice

### User interviews
- 30–60 min, semi-structured.
- Ask about past behaviour and concrete stories; avoid hypotheticals and leading questions.
- One interviewer asks, one takes notes where possible.
- Probe ("tell me more", "what happened next"), don't pitch.
- 5–12 per segment usually reaches saturation for discovery.
- Analyse by affinity mapping; report themes with quotes, not every anecdote.

### Contextual inquiry / field studies
Observe and ask in the real environment. Capture artifacts, workarounds, interruptions, vocabulary. Limit: time, observer effect. Output: workflow models, opportunity areas.

### Diary studies
Define prompts and duration (often 1–4 weeks), reward completion, expect attrition. Best for behaviour over time and in-the-moment context. Analyse chronologically and thematically.

### Moderated usability testing
- Prototype or product, realistic tasks, think-aloud.
- 5–8 participants per round is typical for finding major issues.
- Neutral facilitation: don't teach, don't defend.
- Severity rating after the session: impact × frequency × persistence.
- Record and clip evidence.

### Unmoderated usability testing
- Clear tasks and success criteria, screening, larger n (10–50+).
- Metrics: completion, time, misclick, SEQ.
- Limit: no probing, so tasks must stand alone.

### Card sorting
Open (participants name groups), closed (given categories), hybrid. 15–30 participants for quantitative-ish analysis. Analyse similarity matrices, dendrograms. Use for IA generation, not validation.

### Tree testing
Give participants the tree without visuals and a task; measure first click, success, directness, time. 50+ participants for stable numbers. Use for evaluating an IA.

### First-click testing
Show a screen and ask where they'd click first. First click strongly predicts eventual success in many task types [Research]. Cheap and fast.

### Heuristic evaluation
3–5 expert evaluators against heuristics (Nielsen's ten, or platform guidelines). Fast, catches obvious issues; not user evidence. Pair with usability testing.

### Cognitive walkthrough
Walk each step: will the user attempt the right action? See it? Understand the feedback? Good for first-time-use flows.

### Surveys
- Define constructs, write neutral questions, pilot.
- One idea per question; avoid double-barrelled/leading items; balance scales; include "don't know" where real.
- Watch sampling and non-response bias.
- Analyse frequencies and cross-tabs; don't over-interpret small segments.

### Analytics
Funnels, cohorts, paths, event properties, search terms, error codes. Use to find *where*, then research to find *why*. Instrument with a plan; define events and properties in a tracking plan.

### A/B testing
- One primary metric, guardrail metrics, pre-registered duration/sample.
- Random assignment, sufficient power, no peeking.
- Watch novelty and seasonality; segment for heterogeneity.
- Tests validate existing options; they don't invent new ones.

### Benchmarking
Same tasks, same protocol, repeated over releases. Use task success, time, errors, SEQ, SUS. Compare like with like.

## 4. Recruiting and sampling

- Define behaviour-based screening (e.g. "has uploaded a file in the last month"), not just demographics.
- Include people with disabilities, older users, non-native speakers, extreme users.
- Recruit through product lists (with consent), panels, communities; check incentives against policy.
- Sample size by method: qualitative 5–12 per segment; tree test 50+; surveys 100+ for stable estimates; unmoderated 10+; A/B depends on traffic.
- Document your sample and its limits in the report.

## 5. Bias and validity

| Bias | Where | Mitigation |
|---|---|---|
| Leading questions | Interviews, surveys | Neutral wording, pilot |
| Confirmation bias | Analysis | Multiple analysts, code raw data first |
| Social desirability | Interviews, surveys | Behavioural questions, anonymity |
| Survivorship | User lists | Include churned users |
| Hawthorne/observer | Field studies | Prolonged engagement |
| Small-sample overreach | Usability tests | Report counts, not percentages |
| Metric gaming | A/B | Guardrails, qualitative follow-up |

## 6. Synthesis

1. Clean and anonymise data.
2. Code observations into units.
3. Affinity map into themes.
4. Rank by impact and frequency.
5. Write findings as: *evidence* → *insight* → *recommendation* → *severity*.
6. Separate observations from interpretation.
7. Share in multiple formats: one-page summary, detailed app appendix, 5-minute walkthrough.

### Severity scale
- 4: blocks task / causes data loss
- 3: severe difficulty
- 2: minor friction
- 1: cosmetic
- 0: not a problem

## 7. Deliverables

| Artefact | Use | Risk |
|---|---|---|
| Findings report | Decision-making | Shelf-ware if long |
| Journey map | Alignment on stages | Becomes fiction without data |
| Personas | Communication | Invented personas mislead |
| JTBD statements | Feature framing | Vague if not tied to evidence |
| Highlight reel | Empathy, stakeholder buy-in | Emotion without analysis |
| Research repository | Reuse | Rot if unmaintained |

## 8. Ethics and operations

- Informed consent, clear purpose, recording notice, right to withdraw.
- Minimise personal data; secure storage; retention limit; anonymise.
- Incentives fair and non-coercive.
- Accessible research: captions, screen-reader-compatible tools, accessible locations/remote options, extra time, sign-language interpreters when needed.
- Emotional safety: sensitive topics need trained moderation and support resources.
- Share results back with participants where appropriate.

## 9. Continuous discovery

- Weekly small studies beat annual big ones.
- Keep a rolling interview programme and a research repository.
- Pair research with instrumentation: every finding should suggest what to measure.
- Review research at decision meetings, not only in docs.

## 10. Common mistakes

- A method without a decision.
- Hypothetical questions instead of past behaviour.
- Reporting small qualitative samples as percentages.
- Survey questions with two variables.
- Stopping an A/B test when it looks good.
- Personas with invented names and details.
- No repository; repeating studies.
- Excluding disabled participants.
- Findings without recommendations or owners.
- Ignoring data privacy in recordings.
