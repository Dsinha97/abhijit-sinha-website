# Abhijit Sinha Website — Knowledge Wiki

Synthesized map of the design specs for abhijitsinha.in, an AMFI-registered Mutual Fund Distributor site. Raw specs live in [`../sources/`](../sources/); this wiki is the working reference.

## Pages

- [Design System](design-system.md) — colors, typography, layout rules, reusable UI modules
- [Mobile Viewport Pitfalls](mobile-viewport-pitfalls.md) — why floating, clipping and sideways-scrolling elements break on real phones, and the rules that keep them fixed
- [Regulatory Compliance](regulatory-compliance.md) — ARN/EUIN identifiers, statutory text, remuneration model, grievance ladder
- [Site Architecture](site-architecture.md) — route map and shared page framework
- [Page: Homepage](page-homepage.md)
- [Page: Solutions](page-solutions.md)
- [Page: Insurance](page-insurance.md) — `/insurance`, `/health-insurance`, `/life-insurance`: built 2026-12-11, second regulated activity
- [Page: Disclosures](page-disclosures.md)
- [Page: Investor Services](page-investor-services.md)
- [Page: Schedule](page-schedule.md)
- [Calculators](calculators.md) — SIP growth & goal-planner formulas and component spec
- [SEO & Metadata](seo-and-metadata.md) — sitemap, OG tags, JSON-LD schema
- [Contact Channels](contact-channels.md) — WhatsApp, email, phone, forms, scheduler
- [Legal Copy](legal-copy.md) — Privacy Policy & Terms of Use content
- [Deployment & Domain](deployment-domain.md) — Vercel deployment, the executed `abhijitsinha.in` cutover, and the GoDaddy DNS traps it surfaced
- [Admin Dashboard](admin-dashboard.md) — the `/admin` lead inbox and content editor: approach rationale, access control, and the Phase 2–5 roadmap
- [Data Model](data-model.md) — Supabase schema, RLS policies, and the `verify-lead` → `submit-lead` edge functions
- [Security Hardening](security-hardening.md) — the public-repo audit, the `vercel.json` security headers, and the per-host CSP rationale
- [Improvement Backlog](improvement-backlog.md) — what competitive benchmarking is worth acting on, what is already shipped, and which of its recommendations must be rejected on compliance grounds

## Not covered here

`Images/` (site assets) and `Important Docs/` (ARN registration & NISM certificate PDFs — sensitive, excluded) are outside this wiki's scope by design. So is the competitive-benchmarking source document, which names real competing firms alongside criticism of their regulatory disclosures and is `.gitignore`d for that reason — its usable half is distilled, competitors unnamed, in [Improvement Backlog](improvement-backlog.md). See [Regulatory Compliance](regulatory-compliance.md#sensitive-source-documents--handling-rule).

See [log.md](log.md) for the change history, and [AGENTS.md](AGENTS.md) for how this wiki is maintained.

- [page-knowledge-corner](page-knowledge-corner.md) — `/knowledge-corner` and `/knowledge-corner/[slug]`: articles, click-to-load videos, curated links, and the article publishing compliance control.
