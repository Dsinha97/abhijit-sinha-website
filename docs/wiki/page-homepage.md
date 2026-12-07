---
title: "Page: Homepage"
type: page
tags: [homepage]
sources:
  - sources/homepage.md
related:
  - contact-channels.md
  - page-schedule.md
  - page-solutions.md
  - regulatory-compliance.md
  - site-architecture.md
updated: 2026-10-28
---

# Page: Homepage (`/`)

Source: [homepage.md](../sources/homepage.md). Shares the framework in [site-architecture](site-architecture.md).

## Sections, in order

1. **Hero banner** — `banner.png` (≥768px) / `banner-mobile.jpeg` (<768px), shown whole and undistorted (`aspect-ratio` per breakpoint, no crop, no dark overlay). The banner graphics are *finished designs* that already bake in the logo, headline, tagline, and all four pillars (Goal-Based Investing, Risk-Managed Portfolios, Disciplined Wealth Creation, Long-Term Financial Growth) — don't re-render that copy as an overlay on top of it; carry it instead in the image's `alt` text for accessibility/SEO. Both are Abhijit's new artwork (2026-12-07). The mobile banner is 1024×1536 (2:3), so the hero's mobile `aspect-[2/3]` in `index.astro` must match it; it uses the older stacked logo with the SIF tagline, while the desktop banner and header use the horizontal logo.

   The banner is 2:1, so at typical desktop widths it renders taller than the viewport. This is the one page that sets `overlayHeader` on `BaseLayout` — the regulatory strip and nav go translucent and run all the way to the top of the page instead of sitting above it (see [site-architecture](site-architecture.md#overlay-header-homepage-only)), and the CTA band (the page's one `<h1>`, a supporting line, and the two buttons: "Schedule a 15-Minute Intro Call" → `/schedule`, "Explore Investment Solutions" → `/solutions`) is `sticky bottom-0` as the hero's last child. That pins it to the bottom of the window while the banner scrolls past above it — so the actions are visible without scrolling on first load — and releases into normal flow the instant the hero section ends, with no hardcoded height/margin math.
2. **Investment philosophy** — `Buffet-quote.jpeg` with callout on discipline and structured asset allocation over market timing.
3. **About Abhijit Sinha** (`id="about"`) — two columns:
   - Left: `profile-pic.jpg` (`object-top` framing so the face isn't cropped), name, credentials box (Commerce Graduate, MBA Finance, 35 years AM industry experience, former Head of Sales Management at a leading Indian AMC, ARN-367596), then "Schedule a Conversation" (`/schedule`) and "Connect on LinkedIn" (`distributor.linkedin`, new tab) stacked underneath.
   - Right: first-person bio (four paragraphs — career history, sales-management background, distributor mission, investing philosophy).

   This section is also what the homepage's nav scroll-spy watches — see [site-architecture](site-architecture.md#nav-active-state-scroll-spy).
4. **Distribution solutions summary** — four product cards: Equity / Hybrid / Debt / Liquid & Overnight Schemes, plus the Regular Plan mandatory note (see [regulatory-compliance](regulatory-compliance.md)).
5. **Direct written inquiry** (`id="contact"`) — dual action: (A) banner linking to `/schedule`, (B) inline form (Name, Email, Mobile, Investment Goal, Mode: SIP/Lump Sum, Submit). See [contact-channels](contact-channels.md) for the form-handling approach. Since 2026-09-06 the left card also carries an **Our Office** block below the "Schedule a Meeting" button: address, hours, and two outbound buttons — "Get Directions" and "Review us on Google". They reuse the LinkedIn button treatment from the `#about` credentials card (44px tap target, inline SVG, "opens in a new tab" `aria-label`), and they are plain anchors, never a map embed — see [contact-channels](contact-channels.md).
6. **Statutory footer** — shared, see [regulatory-compliance](regulatory-compliance.md).

## Note on source duplication

The homepage source file also contains a full `/schedule` blueprint appended at the end (sections numbered "3." and beyond) — that content has been treated as the authoritative source for [page-schedule](page-schedule.md) instead, since a dedicated `schedule.md` source also exists and the two are consistent.

Related: [site-architecture](site-architecture.md) · [page-solutions](page-solutions.md) · [page-schedule](page-schedule.md) · [contact-channels](contact-channels.md)

## Sources

Original specs, kept as provenance and not more current than this page: [homepage.md](../sources/homepage.md). Where this page and a spec disagree, check the shipped code first (see `AGENTS.md`). Evidence: primary (the owner's design specs).
