---
title: "Organisation Research"
description: "Two layers per source:"
---

Two layers per source:

- **Curated documents** (`apple-hig.md`, `google-material.md`, …) — verified structure maps plus labelled, deduplicated rules. Start here.
- **`raw/`** — unedited extraction files written directly by research agents: every page captured, with URLs and the source's own rule statements, plus `[unfetchable]` markers. Use these when you need the full detail behind a curated summary.

| Source | Curated doc | Raw extraction |
|---|---|---|
| Apple | `apple-hig.md` | `raw/apple-foundations.md`, `raw/apple-components.md` |
| Google / Material 3 | `google-material.md` | `raw/material-foundations.md`, `raw/material-components.md` |
| Microsoft / Fluent 2 / Windows | `microsoft-fluent.md` | `raw/microsoft-fluent.md` |
| Atlassian | `atlassian.md` | `raw/atlassian.md` |
| IBM / Carbon | `ibm-carbon.md` | `raw/ibm-carbon.md` |
| Shopify / Mailchimp | `shopify-polaris.md`, `mailchimp.md` | `raw/shopify-mailchimp.md` |
| GOV.UK | `govuk.md` | `raw/govuk.md` |
| NN/g | `nngroup.md` | `raw/nngroup.md` |

Raw files are appended by agents and may be uneven in depth. The curated documents are the reviewed layer; when they disagree with a raw file, the raw file's URL is the tie-breaker to re-check.

## Status (measured)

Raw extraction total: **8,280 lines / 181,511 words** across 10 files.

| Source | Raw coverage | Notes |
|---|---|---|
| Apple | `raw/apple-foundations.md` (43 pages), `raw/apple-components.md` (106 pages) | All Foundations + Patterns, all 64 component leaves, 42 Inputs/Technologies pages. 0 unfetchable. |
| Material 3 | `raw/material-foundations.md` (35 pages), `raw/material-components.md` (37 components) | 546 foundation rules; component specs and XR sections not captured. |
| Fluent 2 / Windows | `raw/microsoft-fluent.md` (48 pages) | 5 pages need Microsoft sign-in and are marked unfetchable. |
| Atlassian | `raw/atlassian.md` (915 lines) | Foundations, Rovo UI, release phases, 22 components; ~40 components remain. |
| IBM Carbon | `raw/ibm-carbon.md` (69 sections) | All 44 components, all 18 patterns, remaining foundations, data visualisation. |
| Shopify / Mailchimp | `raw/shopify-mailchimp.md` (14 pages) | Polaris/App Home guides and remaining Mailchimp pages; Shopify pattern compositions only listed as URLs. |
| GOV.UK | `raw/govuk.md` (43 pages) | All remaining components and patterns, accessibility strategy, community principles. |
| NN/g | `raw/nngroup.md` (18 articles) | Across heuristics, testing, IA, mobile, forms, content, psychology, AI. |
