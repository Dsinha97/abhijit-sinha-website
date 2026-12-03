---
name: plan-insurance-pages
description: Plan for adding insurance distribution (CARE Health, Kotak) to the site; blockers and data needed before any copy is written
metadata:
  type: project
---

# Insurance distribution pages — plan (2026-12-03, not built)

Status: **plan only.** Nothing here is built because several facts the pages would assert are not yet confirmed. Sources: Abhijit's forwarded emails of 2026-12-03 and `Important Docs/Insurance/`.

## What the documents actually say

| Item | Evidence | Note |
| --- | --- | --- |
| IRDAI exam | III pass certificate, **IC38 — Insurance Agent in Life Insurance**, passed 29 Oct 2026, 40/50, certificate number held in `Important Docs/` | The certificate is for the *Life* exam. NISM Series V-D (SIF) in the 23 Nov email is a different, securities-side certificate. |
| CARE Health | Appointment letter 7 Nov 2026, Health Planner code, Agency Manager code and Branch (held in `Important Docs/Insurance/`, not recorded here because the repo is public) | Letter says he **may not work with any other standalone health insurer**. |
| Kotak | Email 31 Oct 2026, **Kotak Mahindra Life Insurance**, agent code held in the forwarded email, not recorded here | This is a *life* insurer's appointment, not a health insurer. |

## Open questions for Abhijit (blockers)

1. **CARE written approval to use its name and logo.** The appointment letter requires prior written approval from the company before publishing any material about it or using its trademarks. Do we have it? Without it the page can name the agency relationship only in a plain factual line, with no logo.
2. **What "Kotak health" means.** The only Kotak document is a Life Insurance agency code. Is there a Kotak General Insurance (health) appointment, or is this life cover with health riders? The page must describe the product category the appointment really covers.
3. **IRDAI agent licence number and validity** (shown on the licence/ID card, separate from the exam URN). IRDAI rules expect the licence number and validity to be displayed.
4. **Life vs health licence scope.** IC38 is the Life exam. Confirm with CARE/Kotak that the licence he holds permits selling standalone health, so the page does not claim more than he is licensed for.
5. **Insurer grievance contacts** for each insurer (the footer needs insurance grievance and IRDAI Bima Bharosa details, as it already has for SEBI/AMFI).
6. **Comparison rule.** CARE's code of conduct says to advise impartially across insurers he represents. If he sells both, the page needs a neutral "compare" frame, not a lead product.

## Proposed information architecture (once unblocked)

- New route `/insurance` (nav entry via `nav` in `site.ts`): who it is for, what is offered, how a conversation works, plain-language glossary. No premium quotes, no "best plan", no claim-settlement ratios.
- `site.ts` gains an `insurance` block: insurer name, agent/planner code, licence number, validity, grievance link. Codes are display identifiers, so they sit with the other regulatory identifiers and follow the same "never edit without a new value from Abhijit" rule.
- A second regulated-activity disclosure, kept apart from the AMFI block: "Insurance is the subject matter of solicitation. Insurance is a separate activity from mutual fund distribution." Footer gets the IRDAI line next to the existing SEBI/AMFI statutory text, in `Footer.astro` for every page.
- `/disclosures` gets an insurance section (appointment, licence, no commission claims). Commission scale for insurance is disclosed **on request** per the code of conduct; do not publish rates.
- Home page: one calm card under Solutions, not a hero. Mutual funds stay the primary offer.
- Contact form: add a topic option only. No health data, age, pre-existing conditions or policy numbers through the form (same reasoning as the removed folio field; health data is sensitive personal data under DPDP). Collect over phone/WhatsApp.
- Privacy Policy and Terms: add an insurance paragraph; update the "what we do" wording that currently says mutual fund distributor only.
- JSON-LD: leave `FinancialService` as is. Do not add `InsuranceAgency` until the licence number is public on the page.
- CSP/analytics: no third-party embeds; insurer links are plain anchors.

## Order of work

1. Get answers 1–5 above.
2. Draft copy; run `compliance-check`.
3. Add `site.ts` data, then `/insurance`, footer line, disclosures section.
4. Privacy/Terms edit, wiki ingest, `ship-check`.
