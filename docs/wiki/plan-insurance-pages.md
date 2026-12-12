---
name: plan-insurance-pages
description: Plan for adding insurance distribution (CARE Health, Kotak) to the site; blockers and data needed before any copy is written
metadata:
  type: project
---

# Insurance distribution pages — plan (2026-12-03, updated 2026-12-07, not built)

Status: **built 2026-12-11 on branch `feat/insurance-pages`, not yet merged — see [page-insurance](page-insurance.md).** The text below is the planning record; the build followed the three-page structure and the rules in it. Open items are listed in page-insurance. Sources: Abhijit's forwarded emails of 2026-12-03 and `Important Docs/Insurance/`.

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

## Answers received (2026-12-07)

| # | Question | Answer | Source |
| --- | --- | --- | --- |
| 1 | Written approval for insurer names/logos | Abhijit says both insurers gave **written permission to use their brochures** and he will say which to upload. Whether it also covers insurer names or logos in our own copy is **not confirmed**; the CARE letter requires written approval for both. Copy of the permission requested. | Abhijit, WhatsApp |
| 2 | What "Kotak" means | **Life** insurance (Kotak Mahindra Life), appointed 29 Oct 2026. Not health. | Kotak ID card and letter |
| 3 | IRDAI licence number and validity | Abhijit says there is **no separate IRDAI agent licence**; the insurer's appointment letter and ID card are the authority. Show the insurer and appointment, not a licence number. Assumption on IRDAI rules: confirm before publishing any licence-related line. | Abhijit, WhatsApp |
| 4 | Licence scope for standalone health | Kotak (life) is consistent with IC38. **Closed 2026-12-11:** Abhijit points to the CARE appointment letter of 7 Nov 2026, which appoints him an Insurance Agent (health planner) of a standalone health insurer, so selling its products is implied; the letter itself does not list products. No separate written scope from CARE. | Abhijit, WhatsApp; appointment letter |
| 5 | Insurer grievance contacts | **Found.** Link to each insurer's own grievance page rather than copying numbers. Kotak Life: toll-free helpline, WhatsApp, complaint form, then Grievance Manager, Grievance Redressal Officer and Internal Ombudsman (14 days each), then Insurance Ombudsman and IRDAI Bima Bharosa. Care Health: toll-free helpline, email, WhatsApp, three escalation levels ending at the Grievance Redressal Officer and Internal Ombudsman, then IRDAI and the external Ombudsman. Both PDFs of named officers were not opened. | insurer websites |
| 6 | Comparison rule | Unchanged: needs a neutral frame. | open |

Brochures on file in `Important Docs/Insurance/`: two official CARE brochures (Ultimate Care, Care Supreme, with disclaimer, UIN and IRDAI registration) and two without an insurer disclaimer (Secure Plus premium table, Secure Child benefits image). Prefer the first two; none for Kotak yet. Product features and discounts in the brochures must not be presented as recommendations. The footer line for each insurer's registration is "Insurance is the subject matter of solicitation".

Kotak item to feature (sent by Abhijit 2026-12-07, **not yet confirmed as the one he wants**): Kotak e-Term, a non-participating, non-linked individual pure-risk term plan, on `kotaklife.com/term-insurance/kotak-e-term`. The page links Kotak's own brochure PDF and a product presentation (not opened). Link the insurer-hosted brochure, not the "Buy Online" flow, which bypasses the agent. Do not copy the page's headline claims (cover at a per-day price, claim settlement ratio, online discount): they are the premium and claim-ratio figures this plan rules out.

Second Kotak item (sent by Abhijit 2026-12-07, also **unconfirmed**): Kotak Signature Term Plan, a non-participating, non-linked individual pure-risk term plan with cover starting at a higher sum assured, cover up to age 85, a special exit benefit and optional accident, disability and critical illness riders, on `kotaklife.com/term-insurance/kotak-signature-term-plan`. Same rules: link Kotak's own brochure, not the Buy Online flow, and do not copy its worked premium example, the discounts (female life, salaried) or its marketing language.

Two Kotak ULIPs (sent by Abhijit 2026-12-07), **do not publish until Abhijit confirms he is permitted to sell unit-linked products and wants them on this site**: Kotak e-Invest Plus (`kotaklife.com/ulip-plans/kotak-e-invest-plus`) and Kotak T-ULIP Nxt (`kotaklife.com/ulip-plans/kotak-t-ulip-nxt`). Both are non-participating unit-linked life insurance savings products where the investment risk is borne by the policyholder, with no withdrawal or surrender in the first five years; each page links an insurer brochure and a product presentation (not opened). A ULIP is an insurance product regulated by IRDAI, not a mutual fund regulated by SEBI, so any page must say that plainly and carry the statutory ULIP risk wording, and must not sit beside the AMFI mutual fund content as if it were one. Do not copy NAVs, fund returns against benchmarks, the 8% / 4% illustrations, the tax-saving claim, or goal-based pitch language ("dream home", "retirement"). Link the insurer's own brochure, not Buy Online. Unconfirmed: whether his appointment and IC38 certificate cover unit-linked products.

Fifth Kotak item (sent by Abhijit 2026-12-07, **unconfirmed, medium risk**): Kotak Variable Index Annuity Plan (`kotaklife.com/retirement-and-pension-plans/kotak-variable-index-linked-annuity-plan`), a non-participating, non-linked general annuity with immediate and deferred options (deferment 5 to 25 years) and an optional variable annuity linked to the NIFTY 50, so it carries market risk although labelled non-linked; keep both facts together in any description. Do not copy its "who should consider" suitability language, annuity rates or the marketing text. Link the insurer's own brochure, not Buy Online. Unconfirmed: whether his appointment covers annuity products.

## Display list and Care brochure set (2026-12-08)

- **Abhijit's display list** (`Insurance Products to be displayed.docx`, "some of the products"): Life = the five Kotak items already recorded above (e-Term, Signature Term, e-Invest Plus, T-ULIP Nxt, Variable Index Linked Annuity), each as an insurer URL; Health = Ultimate Care and Care Supreme, "product details attached". This confirms he wants these listed, but it does **not** answer whether his appointment covers unit-linked or annuity products, so the ULIPs and the annuity stay out of the first version. Scope is unchanged: Care health plus Kotak term plans.
- **Care PDFs now on file** (`Important Docs/Insurance/`, local only): brochure, product-benefits sheet and Customer Information Sheet for Care Supreme and Ultimate Care; brochure and product-benefits for Ultimate Care Senior (its Customer Information Sheet is listed but missing). Ultimate Care Senior is not on his display list, so whether it goes on the site is unconfirmed. Care Supreme's brochure carries "Insurance is a subject matter of solicitation" and the UIN; the page should link Care's own brochure.
- **Do not copy** from these brochures: premium payback, "unlimited" bonus, Loyalty Boost, wellness and welcome discounts (up to 30%), "Best Claim Settlement Company" and "Smart Insurer" award lines, zone rate cards, "future of health insurance" language. Any plan description must keep the co-payments, sub-limits and waiting periods the brochures state beside the benefits, not drop them.
- **Decisions (2026-12-08, from the site owner):** (1) Kotak's own product-page links stand in for brochures; link the page, never its Buy Online flow, and copy nothing from it. (2) Logos: the owner has no concern about using them. CARE's letter still says written approval, so one line from each insurer is requested in the message to Abhijit and should be kept on file. (3) Comparison frame (blocker 6) is dropped: CARE is health and Kotak is life, so the two are different product categories and are not shown against each other. Each product page still carries no lead or "recommended" plan.
- Message to Abhijit drafted (not sent here): ULIP and annuity scope, Ultimate Care Senior, health-licence scope, Kotak links, logo and brochure permission.
- Still open: health-licence scope, whether his appointment covers ULIPs and annuities, Ultimate Care Senior, and the written logo and brochure permission.

## Abhijit's reply and Kotak brochure links (2026-12-08)

- **Scope:** Abhijit says he **can sell any product of both companies**. That lifts the appointment-scope block on the Kotak ULIPs and the annuity, and covers CARE standalone health in his words (still not in writing from CARE). The ULIP rules stand: not beside the AMFI mutual fund content, statutory ULIP risk wording, plain "IRDAI, not SEBI" line, no NAVs, returns or illustrations. The annuity keeps its NIFTY 50 market-risk note.
- **Kotak permission found** (his forward of 2026-12-04, "Putting the logo and some product details on my website"): he asked a Kotak Life Wealth contact to approve the logo and some product details from standard published brochures. The reply says it is fine "as per Company Complains" (read: compliance) and "you can add **product names and brochure details**". It is an informal reply from a sales contact. It clearly covers names and brochure details; it does **not** clearly cover the logo. Abhijit offers to send Kotak a link to our page for confirmation: do that before launch.
- **CARE permission found, but thin** (his forward of 2026-12-04, "Agent Registration successful || Review Form-1B"): on 3 Dec Abhijit asked CARE to approve the logo and some products on the site, using standard published brochures. A CARE contact replied that he is a Care Health Insurance partner and "you can use the **one pager of care products**" as needed. That most likely means the one-page product images in `Important Docs/Insurance/`. It does **not** mention the logo, the name or the full brochures, and it is not the written approval CARE's appointment letter requires. Earlier note that none was found was wrong. Ask CARE for one explicit line covering logo, name and linking Care brochures, or send them our draft page for confirmation.
- **Problem:** Kotak product pages push "Buy Online" / "apply online", which bypasses the agent. **Decision (Claude, pending acknowledgement):** link each plan's insurer-hosted **brochure PDF**, not the product page. This replaces the earlier "link the product page" note above. Verified live (HTTP 200, `application/pdf`) on 2026-12-08, all under `https://www.kotaklife.com/assets/images/uploads/insurance-plans/`:
  - e-Term: `Kotak-e-Term-Plan-Brochure.pdf`
  - Signature Term: `Kotak_Signature_Term_Plan_Brochure.pdf`
  - e-Invest Plus: `kotak-e-invest-plus-UIN-107L137V02-brochure.pdf`
  - T-ULIP Nxt: `Kotak_T-ULIP_NXT_Brochure.pdf`
  - Variable Index Linked Annuity: `kotak-variable-index-linked-annuity-plan-brochure.pdf`

  Each product page also has a "Presentation" PDF; not linked. Kotak could rename files, so re-check before launch. Follow-up question for Kotak: agent-tagged links that credit Abhijit.
- **Ultimate Care Senior (Abhijit, 2026-12-08):** he sent the plan's page on careinsurance.com, so it is wanted. He thinks CARE put the wrong file on the site. Checked: the Senior page's brochure and product-benefits links are Senior files, but its Customer Information Sheet link is the standard **Ultimate Care** sheet (`ultimate-care---customer-information-sheet.pdf`, UIN `CHIHLIP26058V022526`), not a Senior one. A separate Senior sheet could not be ruled out from CARE's site. The missing sheet is therefore CARE's error, not ours: do not present the Ultimate Care sheet as Senior's, and link the Senior brochure and product-benefits files only until CARE supplies the right sheet.
- **Abhijit's follow-up (2026-12-08):** no need to chase the permissions now. Once the page is ready he will send the link to both insurers and ask whether they have any objections, so the pre-launch confirmation for the Kotak logo and the CARE logo, name and brochure use runs through that review, not a standalone written line. For Ultimate Care Senior he says to **leave the Customer Information Sheet out for now** and he will try to get the right one from CARE later; the plan is still wanted, linked by brochure and product-benefits files only.
- Still open: no objection from CARE and Kotak after they see the page (covers logos and names), health-licence scope in writing, a correct Ultimate Care Senior Customer Information Sheet from CARE.

Still needed from Abhijit: a copy of the written permission and the explicit CARE and Kotak logo lines. Brochure choice is settled (Kotak brochure PDFs linked from kotaklife.com; Care brochures on file).

## Proposed information architecture (once unblocked)

- **Three pages (Abhijit's structure, 2026-12-07):** `/insurance` is the root (shared basics, insurance vs mutual funds, how a conversation works, a door to each product page); `/health-insurance` covers Care Health; `/life-insurance` covers Kotak Life term plans. The product pages sit at the top level, not under `/insurance/`, with a small "Insurance > Health insurance" line and links back and across. One header nav item, **Insurance**, after Solutions (no dropdown); the footer links get Insurance too. No premium quotes, no "best plan", no claim-settlement ratios. Draft copy for all three is kept locally, not in the repo.
- `site.ts` gains an `insurance` block: insurer name, agent/planner code, licence number, validity, grievance link. Codes are display identifiers, so they sit with the other regulatory identifiers and follow the same "never edit without a new value from Abhijit" rule.
- A second regulated-activity disclosure, kept apart from the AMFI block: "Insurance is the subject matter of solicitation. Insurance is a separate activity from mutual fund distribution." Footer gets the insurance line next to the existing SEBI/AMFI statutory text, **on every page (decided 2026-12-07)**; the mutual fund risk warning and Regular Plans notice are unchanged, in `Footer.astro` for every page.
- `/disclosures` gets an insurance section (appointment, licence, no commission claims). Commission scale for insurance is disclosed **on request** per the code of conduct; do not publish rates.
- Home page: one calm card under Solutions, not a hero. Mutual funds stay the primary offer.
- Contact form: add a topic option only. No health data, age, pre-existing conditions or policy numbers through the form (same reasoning as the removed folio field; health data is sensitive personal data under DPDP). Collect over phone/WhatsApp.
- Privacy Policy and Terms: add an insurance paragraph; update the "what we do" wording that currently says mutual fund distributor only.
- JSON-LD: leave `FinancialService` as is. Do not add `InsuranceAgency` until the licence number is public on the page.
- CSP/analytics: no third-party embeds; insurer links are plain anchors.

## Call with Abhijit and new documents (2026-12-07)

- **Logos:** Abhijit has a **verbal** confirmation from both insurers about using their logos. The CARE appointment letter requires **written** approval, so logos stay off the site until one line from each insurer (WhatsApp or email is enough) is on file. Until then pages name the insurer in plain text.
- **New Care document, "Secure for Child" deck (33 slides):** an insurer-internal sales training deck, every slide marked "Internal Training and circulation". It leans on road-accident fear and sets out underwriting rules. **Not for the site and not to be forwarded**; the brochure permission is unlikely to cover it.
- **Kotak grievance redressal policy PDF:** saved locally; link Kotak's own copy rather than republishing.
- **Scope of the first version:** Care health and Kotak term plans only; ULIPs and annuities stay out until his permission to sell them is confirmed.

## Order of work

1. Get the remaining items above (brochure choice, Kotak brochures, copy of permission, health-licence scope).
2. Draft copy; run `compliance-check`.
3. Add `site.ts` data, then `/insurance`, footer line, disclosures section.
4. Privacy/Terms edit, wiki ingest, `ship-check`.
