---
title: "Page: Insurance (hub, health, life)"
type: page
tags: [insurance, irdai, compliance]
sources:
  - wiki/plan-insurance-pages.md
related:
  - plan-insurance-pages.md
  - regulatory-compliance.md
  - site-architecture.md
  - contact-channels.md
updated: 2026-12-11
---

# Page: Insurance (`/insurance`, `/health-insurance`, `/life-insurance`)

Built 2026-12-11 on branch `feat/insurance-pages` (not merged at the time of writing). Insurance is a **second regulated activity**, kept apart from the AMFI mutual fund content. The decisions and open questions behind it are in [plan-insurance-pages](plan-insurance-pages.md).

## Pages

- **`/insurance` (hub).** Plain-language basics, the premium/cover/claim flow, five terms, a life vs health table, a "how a conversation works" strip, FAQ, closing call to action. It does not compare plans across the market: Abhijit is appointed by two insurers only.
- **`/health-insurance` (Care Health).** What health insurance is, three plans (Care Supreme, Ultimate Care, Ultimate Care Senior) as non-ranked cards with waiting periods and a link to Care's own brochure and benefits PDFs, a glossary table, claim steps, FAQ.
- **`/life-insurance` (Kotak Life).** Two term plans, two ULIPs and one annuity, each a card linking Kotak's own brochure PDF. ULIPs and the annuity sit in their own sections under an "IRDAI, not SEBI" callout with the statutory ULIP risk line; the annuity keeps its NIFTY 50 market-risk note.

Product pages are top level, not under `/insurance/`, with a breadcrumb back to the hub.

## Data and components

`insurance` in `src/data/site.ts` holds insurer names, registration lines (Care's registration number and CIN were read from Care's own brochure footers, and Kotak's from the footer of kotaklife.com (screenshot from Abhijit); UINs were checked against the insurers' brochures on 2026-12-11), grievance links, and every plan with its brochure URL, facts and UIN where known. Plan cards (`InsurancePlanCard`), the shared disclosure block (`InsuranceDisclosure`) and the closing call to action (`InsuranceCta`) read from it. **No agent or planner codes are recorded:** the repo is public, so pages say the ID card and appointment letter are shown on request.

## Site-wide pieces

- One footer sentence on **every page**: insurance is the subject matter of solicitation and a separate activity. The mutual fund risk warning and Regular Plans notice are unchanged.
- Header and footer link "Insurance"; the nav item stays highlighted on the two product pages.
- `/disclosures` has an Insurance Distribution section; Privacy and Terms carry insurance paragraphs; the homepage has one calm insurance card under the scheme cards.
- Contact: schedule, WhatsApp or phone. The form gains an insurance option only, with a "no health details, PAN or policy numbers" note. **`mode` is capped at 20 characters in `verify-lead`**, so a longer option value fails with HTTP 400.

## Rules that held

Brochure links only, never Buy Online flows; no premiums, claim ratios, discounts, awards or "recommended" language; waiting periods, co-payments and sub-limits stay beside any benefit; no fee or "no obligation" claims (unsourced, removed). Ultimate Care Senior shows no Customer Information Sheet until Care supplies the right one.

## Unconfirmed

The Kotak grievance email (`kli.grievance@kotak.com`, from policy documents, not found in Kotak's grievance policy PDF), written confirmation of health licence scope, and the insurers' no-objection to names, logos and brochure use. Not yet built: the `/mutual-funds` route and nav change from `plans/agents/briefs/2026-12-09-insurance-and-routes-plan.md`.

Related: [plan-insurance-pages](plan-insurance-pages.md) · [regulatory-compliance](regulatory-compliance.md) · [site-architecture](site-architecture.md) · [contact-channels](contact-channels.md)

## After the merge

`PUBLIC_FORM_ENDPOINT` and the Turnstile site key are set for Production only, so a Vercel preview shows "Form submissions are not yet connected" and a disabled Submit. That is deliberate (decided 2026-12-11): a preview form would write real leads into the live admin inbox. So the contact form's new insurance options are untested end to end until production. After the merge, submit one test enquiry with "Insurance Enquiry" as the mode and confirm it appears in `/admin/leads`, then delete it.

## Sources

Code: `src/pages/insurance.astro`, `health-insurance.astro`, `life-insurance.astro`, `src/data/site.ts`, `src/components/Insurance*.astro`. Log entries 2026-12-11. Antigravity's mockup and handoff are in `plans/agents/antigravity/`.
