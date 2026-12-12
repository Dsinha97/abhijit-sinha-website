---
title: "Contact Channels"
type: system
tags: [contact, whatsapp, forms]
sources:
  - sources/whatsapp-contact.md
  - sources/homepage.md
  - sources/schedule.md
  - sources/investor-services.md
related:
  - admin-dashboard.md
  - data-model.md
  - legal-copy.md
  - page-investor-services.md
  - page-schedule.md
  - regulatory-compliance.md
  - security-hardening.md
  - seo-and-metadata.md
updated: 2026-10-28
---

# Contact Channels

How a visitor reaches Abhijit across the site. Sources: [whatsapp-contact.md](../sources/whatsapp-contact.md), [homepage.md](../sources/homepage.md), [schedule.md](../sources/schedule.md), [investor-services.md](../sources/investor-services.md).

## Channels

| Channel | Detail | Where it appears |
|---|---|---|
| Floating WhatsApp button | `wa.me/918976539234`, prefilled message "Hello Abhijit, I would like to know more about mutual fund investments and SIPs." | Every page, bottom-right, fixed position |
| Direct email | `support@abhijitsinha.in` | Footer, `/schedule`, `/disclosures` |
| Direct phone | `+91-8976539234`. Reachable during the office hours below (Mon–Sat 10am–7pm IST) — **note these are the Google Business Profile's opening hours, not a separately confirmed phone window.** This row read "Mon–Fri 10am–6pm" from the source spec until 2026-09-06; no phone-specific hours are rendered anywhere on the site, so the listing was taken as the authoritative public commitment | Footer, `/schedule` |
| Homepage inquiry form | Name, Email, Mobile (either one, not both required), Investment Goal, Mode (SIP/Lump Sum), Message | `/` `#contact` |
| Investor Services request form | Name, Email, Mobile (either one, not both required), Service Category dropdown, Message. **No folio field** — the source spec listed one and it was deliberately removed (see below) | `/investor-services` |
| Scheduler | Booking UI — `scheduler.provider` in `site.ts` is set to **Calendly**; the component stays provider-agnostic so the spec-era "TBD (Cal.com / Calendly / Google)" is still a one-line swap | `/schedule` — see [page-schedule](page-schedule.md) |
| LinkedIn | `distributor.linkedin` in `site.ts`, opens in a new tab | `/` `#about`, under the profile credentials card |
| Office / Google Business Profile | `distributor.address.full` + `distributor.officeHours.display`; "View on Google", "Get Directions" and "Review us on Google" links from `googleBusiness` in `site.ts` | Address: footer (every page), `/schedule` logistics card, `/` `#contact`, `/disclosures`, `/terms`. Links: footer, `/schedule`, `/` `#contact` |

## WhatsApp button component

Standard SVG icon, `aria-label` for screen readers, visible focus ring, 44–48px touch target, opens `wa.me` link in a new tab. Phone number and default message are props, not hardcoded — sourced from site config. Collapsed to an icon-only circle by default at every breakpoint; the "Chat on WhatsApp" label expands on `hover`/`focus-visible` (both, so keyboard users get the same reveal). The accessible name comes from the anchor's `aria-label` regardless of whether the label text is visible.

## Form submission handling (not specified in source docs)

The specs describe form *fields* but not a backend — the handling below is an implementation decision layered on top of them, not something the specs prescribe.

Both forms POST to the Supabase `verify-lead` edge function (`PUBLIC_FORM_ENDPOINT`), which runs the bot checks and then forwards to `submit-lead` — which validates the submission, stores it in the `leads` table, and emails a copy. See [data-model.md](data-model.md) for both endpoint contracts and [admin-dashboard.md](admin-dashboard.md) for the inbox that reads it. When `PUBLIC_FORM_ENDPOINT` is empty, `ContactForm.astro` still degrades to its original disabled/informational state.

## Bot protection (2026-09-03)

```
browser --(FormData + cf-turnstile-response)--> verify-lead --(FormData)--> submit-lead --> leads + email
```

The gate is a **new function in front of `submit-lead`, not a change to it**. `submit-lead` is the only working lead path on the site and its source is not in this repo, so it stayed unredeployed and stayed the rollback: repoint `PUBLIC_FORM_ENDPOINT` at `.../submit-lead` and the forms behave exactly as they did before. *(Changed 2026-12-12: `submit-lead` was redeployed as v12 for the email-or-mobile change; see the section at the end of this page. The rollback still works, but it now rolls back to v12's behaviour, not the original.)*

Why a gate was needed at all: the only pre-existing defence was a honeypot plus `submit-lead`'s rate limit of **3/hour per email address**. A bot that varies the address was throttled by nothing.

`verify-lead` checks, in order — a filled honeypot or a too-fast submit returns a **normal-looking success and forwards nothing**, so a bot learns nothing from the response:

1. Origin allowlist (same list as `track`; unallowlisted origins get 403, not a silent pass).
2. 16KB body cap.
3. Honeypot `website` non-empty → silent success.
4. `form_dwell_ms` under 2500ms → silent success.
5. Field length caps, rejected with a message a human can act on. **These mirror the `maxlength` attributes in `ContactForm.astro` — change both together.**
6. Per-IP rate limit, 5 per 15 minutes, keyed on a SHA-256 of the first `x-forwarded-for` hop. In-memory only; the IP is never stored, matching the analytics posture.
7. Cloudflare Turnstile `siteverify`.

**The fail-open/fail-closed asymmetry is deliberate.** With `TURNSTILE_SECRET_KEY` unset, `verify-lead` forwards unverified and logs a warning — a secret that was never configured, or mis-set, must never take the site's only lead channel offline. With the secret set, a missing or invalid token is a 403. The client side lines up: no `PUBLIC_TURNSTILE_SITE_KEY` means no widget renders and nothing is requested from Cloudflare at all, which is also what keeps local development free of third parties.

`submit-lead`'s response — status code and JSON body — is relayed verbatim, so its own validation wording and its per-email limit still reach the visitor.

Client-side (`ContactForm.astro`) adds the widget, the dwell timestamp, and the `maxlength` caps. None of it is authoritative; a bot can POST straight at the endpoint and never run the script, which is why every check is repeated server-side. Two details worth keeping: on **success** the submit button stays disabled (a second click would only duplicate the lead), and on **failure** the button is re-enabled *and* `turnstile.reset()` is called — a Turnstile token is single-use, so without the reset every retry after a failure is rejected and the form looks broken.

Turnstile is disclosed in **Privacy Policy §5.6** (see [legal-copy.md](legal-copy.md) for the full shipped section list), and the privacy notice's cookie wording names the exception. Cloudflare receives the visitor's IP; the form contents never leave for Cloudflare. See [security-hardening.md](security-hardening.md) for the CSP entries the widget requires.

**The folio-number field was removed** from the Investor Services form. Folio numbers are financial identifiers, and collecting them through a web form means storing sensitive account data at rest for no operational gain; they are collected over WhatsApp or phone once contact is established. The form copy now says so explicitly, and Privacy Policy §5.1 asks visitors not to enter account identifiers. Do not reintroduce the field without a retention policy and a matching disclosure.

## Unconfirmed mailboxes

`support@abhijitsinha.in` is live and is the distributor's primary address (`distributor.email` in `src/data/site.ts`). `contact@abhijitsinha.in` and `compliance@abhijitsinha.in` are referenced in the disclosures/investor-services specs but are not yet provisioned — until they are, all mail routes to `support@abhijitsinha.in`.

Related: [regulatory-compliance](regulatory-compliance.md) · [page-schedule](page-schedule.md) · [page-investor-services](page-investor-services.md)

## Office address & the Google Business Profile

Added 2026-09-06. The site previously published only a bare city (`officeCity: 'Navi Mumbai'`); the declared address is now the full postal address taken from the Google Business Profile:

**Sector 35E, Kharghar, Navi Mumbai, Panvel, Maharashtra 410210** · Mon–Sat 10:00–19:00 IST, Sunday closed.

`distributor.address` in `site.ts` holds it in structured form (street / locality / region / postalCode / countryCode) plus a `full` string for display; `distributor.officeHours` holds both a human `display` string and the schema.org `Mo-Sa 10:00-19:00` form that `SEO.astro` emits. `officeCity` is retained but is no longer rendered anywhere.

**This is a NAP pair.** Name, address and phone are the fields local search reconciles the site and the listing on, so the address in `site.ts` and the address on the listing must be edited together or the two stop matching. The `full` string is deliberately byte-identical to Google's own rendering, **Panvel included** — Panvel is the municipal jurisdiction and Google places it between the locality and the state. The structured fields are split on the same comma order so that `${street}, ${locality}, ${region} ${postalCode}` rebuilds `full` exactly: `addressLocality` is therefore **Panvel**, with Kharghar and Navi Mumbai as address lines inside `streetAddress`. schema.org has no taluka field, so do not "correct" the locality to Navi Mumbai — that silently drops Panvel from the structured data while the listing still carries it.

One divergence remains: the listing carries **no phone number** while the site publishes `+91-8976539234`. Adding it on Google's side is the largest outstanding local-SEO gap and needs no code change.

The listing has **zero reviews**, which is why the "Review us on Google" CTA exists on `/` and `/schedule`, and why `SEO.astro` deliberately emits no `aggregateRating` or `review` — rating markup with nothing behind it is both a structured-data penalty and, on a regulated-content site, a misrepresentation.

**Link-out only, no map embed.** All three Google URLs are ordinary top-level navigations, so nothing reaches Google until a visitor clicks — the same contract `SchedulerEmbed.astro` and `VideoCard.astro` keep, and the reason `vercel.json` needs no Google host and the Privacy Policy §5.4 third-party-embed promise is untouched. Adding a map iframe later would break all three of those at once and would require `frame-src https://www.google.com` in the CSP — see [security-hardening](security-hardening.md).

Identifiers live in `googleBusiness` in `site.ts`: place ID `ChIJ9zAUWBnB5zsRUORqF5Cp7OA` (CID `16207515595332838480`), with prebuilt profile, directions and write-review URLs. Related: [seo-and-metadata](seo-and-metadata.md).

## Sources

Original specs, kept as provenance and not more current than this page: [whatsapp-contact.md](../sources/whatsapp-contact.md), [homepage.md](../sources/homepage.md), [schedule.md](../sources/schedule.md), [investor-services.md](../sources/investor-services.md). Where this page and a spec disagree, check the shipped code first (see `AGENTS.md`). Evidence: primary (the owner's design specs).

## Email or mobile: either one, not both (2026-12-12)

Abhijit asked why mobile was mandatory. Both fields are now optional, but at least one is required, since a lead with neither cannot be answered. The rule is checked twice, with the same wording: in `ContactForm.astro` (blocks the submit, shows "Please enter an email address or a mobile number so we can get back to you.") and in `verify-lead` (400), because a bot can post straight at the endpoint.

- **No schema change.** `leads.email` and `leads.mobile` stay `NOT NULL`; a skipped field arrives as an empty string.
- **Admin inbox:** the Email and Call buttons only render when that field has a value, and the row summary falls back to the mobile number.
- **`submit-lead` had to change too (v12, 2026-12-12).** Its own validation required a valid email AND a mobile with 8+ digits, so with `verify-lead` alone an email-only enquiry was rejected with "Please enter a valid mobile number." — found by testing on production. The user explicitly approved redeploying it. v12 requires at least one of the two, still validates whichever is given, keys the 3/hour limit on the mobile number when no email was given (so mobile-only leads do not share one empty-email bucket), and omits `replyto` from the notification email when there is no email.
- **Verified on production:** an email-only enquiry is stored and shows in `/admin/leads` with an Email button and no Call button; the empty, bad-email-only and bad-mobile-only cases are rejected by direct calls. A mobile-only enquiry was also tested on production and worked (reported by the user, 2026-12-12; not observed by Claude). Both test leads were deleted afterwards.
- **Rollback:** the v11 source was saved to the scratchpad only (not in the repo, which still does not hold `submit-lead`). The v11 behaviour is the old both-required validation, so rollback is also a revert of the form change.
