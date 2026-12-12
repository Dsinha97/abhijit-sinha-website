// Single source of truth for regulatory identifiers, contact details, nav,
// and configurable integrations. Components and pages must read from here —
// never hardcode ARN/EUIN/phone/email/commission figures inline.
// See docs/wiki/regulatory-compliance.md for provenance of every value below.

export const distributor = {
  name: 'Abhijit Sinha',
  arn: 'ARN-367596',
  euin: 'E703717',
  // V-D (Specialized Investment Fund Distributors) added 2026-12-04 from
  // Important Docs/NISM Cert V-D.pdf: passed 20 Nov 2026, valid to 19 Nov 2029.
  certification: 'NISM Series V-A and V-D Certified',
  officeCity: 'Navi Mumbai',
  // Postal address exactly as published on the Google Business Profile
  // (googleBusiness below). NAP — name, address, phone — consistency is what
  // local search matches the site and the listing on, so any edit here must
  // be mirrored on the listing, and vice versa. Changing it is a change to
  // the declared principal place of business: see CLAUDE.md.
  // The field split follows Google's own comma order so that
  // `${street}, ${locality}, ${region} ${postalCode}` reconstructs `full`
  // exactly: Panvel is the municipal jurisdiction and therefore the
  // addressLocality, while Kharghar / Navi Mumbai are address lines above it.
  // schema.org has no taluka field, so do not "correct" this to
  // locality: 'Navi Mumbai' — that drops Panvel from the structured data
  // while the listing still carries it.
  address: {
    street: 'Sector 35E, Kharghar, Navi Mumbai',
    locality: 'Panvel',
    region: 'Maharashtra',
    postalCode: '410210',
    countryCode: 'IN',
    full: 'Sector 35E, Kharghar, Navi Mumbai, Panvel, Maharashtra 410210',
  },
  officeHours: {
    display: 'Monday – Saturday, 10:00 AM – 7:00 PM IST (Sunday closed)',
    // schema.org openingHours form, consumed by SEO.astro.
    schema: ['Mo-Sa 10:00-19:00'],
  },
  email: 'support@abhijitsinha.in',
  phone: '+91-8976539234',
  phoneHref: 'tel:+918976539234',
  whatsappNumber: '918976539234', // country code, no '+' or separators
  // Confirmed against Important Docs/ARN Registration.pdf ("ARN Validity 11-AUG-2026 to 01-JUL-2029").
  arnValidity: '11/08/2026 to 01/07/2029',
  linkedin: 'https://www.linkedin.com/in/abhijit-sinha-243b7243/',
} as const;

// The Google Business Profile for the practice. Every URL here is a plain
// top-level navigation, never an embed: no iframe, no script, no image host,
// so nothing reaches Google until a visitor clicks — the same contract
// SchedulerEmbed.astro and VideoCard.astro keep, and the reason vercel.json's
// CSP needs no Google entry. Adding a map embed later would change that and
// would require `frame-src https://www.google.com`.
// placeId is the stable identifier; the CID form of the same place is
// 16207515595332838480.
export const googleBusiness = {
  name: 'Abhijit Sinha Mutual Fund Distributor',
  placeId: 'ChIJ9zAUWBnB5zsRUORqF5Cp7OA',
  profileUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJ9zAUWBnB5zsRUORqF5Cp7OA',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Sector+35E%2C+Kharghar%2C+Navi+Mumbai%2C+Maharashtra+410210&destination_place_id=ChIJ9zAUWBnB5zsRUORqF5Cp7OA',
  reviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJ9zAUWBnB5zsRUORqF5Cp7OA',
} as const;

// Further mailboxes referenced in the original specs but not yet provisioned
// on the domain. Everything routes to distributor.email until these exist.
// (support@abhijitsinha.in is live and is distributor.email.)
export const plannedMailboxes = {
  contact: 'contact@abhijitsinha.in',
  compliance: 'compliance@abhijitsinha.in',
} as const;

export const statutory = {
  riskWarning:
    'Mutual fund investments are subject to market risks, read all scheme related documents carefully.',
  regularPlanNotice:
    'All mutual fund transactions are executed in Regular Plans. Distribution commissions are received directly from Asset Management Companies as per statutory limits.',
  distributorDisclaimer:
    'Abhijit Sinha is an AMFI-registered Mutual Fund Distributor (ARN-367596). Content on this website is for educational and distribution purposes only.',
} as const;

// Insurance distribution (added 2026-12). A SECOND regulated activity, kept
// apart from the AMFI/mutual fund identifiers above. Abhijit Sinha is
// appointed as an agent of two insurers and says no separate IRDAI agent
// licence exists, so the appointment is what the pages show. Agent and planner
// codes are deliberately NOT recorded here: the repo is public, and the codes
// sit in Important Docs/Insurance (gitignored). Brochure links are the
// insurers' own hosted PDFs - never the "Buy Online" flows, which bypass the
// agent - and no premium, claim-ratio, discount or award line is copied from
// them. See docs/wiki/plan-insurance-pages.md.
export type InsurancePlan = {
  name: string;
  /** One neutral line: what the product is, in the insurer's category words. */
  summary: string;
  /** Risk or limitation that must stay beside the description. */
  note: string;
  brochureUrl: string;
  /** Insurer-hosted product-benefits PDF, where one exists. */
  benefitsUrl?: string;
  /** Plain facts read from the insurer's own pages, each kept beside its limits. */
  facts?: string[];
  /** Present only where read from the insurer's own document. */
  uin?: string;
};

export const insurance = {
  statutoryLine: 'Insurance is the subject matter of solicitation.',
  separateActivityLine:
    'Insurance is a separate activity from mutual fund distribution. The AMFI registration (ARN) relates to mutual funds only; insurance is distributed as an appointed agent of the insurers named on this site.',
  commissionLine:
    'Insurers pay commission on policies sold through an agent. Details are available on request.',
  idCardLine: 'Agent identity card and appointment letter shown on request.',
  ulipRiskWarning: 'In ULIPs, the investment risk in the investment portfolio is borne by the policyholder.',
  logoNotice: 'All logos and trademarks are the property of their respective owners.',
  insurers: {
    kotak: {
      name: 'Kotak Mahindra Life Insurance Company Limited',
      short: 'Kotak Life',
      category: 'Life insurance',
      logo: 'images/insurers/kotak-life.png',
      logoWidth: 674,
      logoHeight: 150,
      logoClass: 'h-9 w-auto',
      role: 'appointed agent',
      // Published IRDAI registration and CIN, read from the footer of kotaklife.com
      // (screenshot supplied by Abhijit, 2026-12-11).
      irdaiRegNo: '107',
      cin: 'U66030MH2000PLC128503',
      website: 'https://www.kotaklife.com',
      grievanceUrl: 'https://www.kotaklife.com',
      grievanceEmail: 'kli.grievance@kotak.com',
      grievanceNote: 'See the Grievance Redressal section on kotaklife.com or write to kli.grievance@kotak.com.',
    },
    care: {
      name: 'Care Health Insurance Limited',
      short: 'Care Health',
      category: 'Health insurance',
      logo: 'images/insurers/care-health.png',
      logoWidth: 404,
      logoHeight: 125,
      logoClass: 'h-10 w-auto',
      role: 'appointed agent',
      // Read from the printed footer of Care's own brochures (Care Supreme,
      // Ultimate Care), 2026-12-11.
      irdaiRegNo: '148',
      cin: 'U66000DL2007PLC161503',
      website: 'https://www.careinsurance.com',
      grievanceUrl: 'https://www.careinsurance.com/customer-grievance-redressal.html',
      grievanceNote: 'Grievance officer details are on the insurer’s grievance page.',
    },
  },
  irdaiGrievanceUrl: 'https://bimabharosa.irdai.gov.in/',
  // Kotak brochure PDFs: verified live (HTTP 200, application/pdf) 2026-12-08.
  // The insurer can rename files, so re-check before relying on them.
  kotakTermPlans: [
    {
      name: 'Kotak e-Term',
      summary: 'A non-participating, non-linked, individual pure-risk term plan.',
      uin: '107N129V04',
      facts: [
        'Pure protection: no survival or maturity benefit at the end of the term.',
        'Three death-benefit payout choices: immediate lump sum, level recurring or increasing recurring, as the brochure describes.',
      ],
      note: 'A pure-risk term plan pays only on the insured event during the policy term. Read the brochure for exclusions, eligibility and disclosure requirements.',
      brochureUrl:
        'https://www.kotaklife.com/assets/images/uploads/insurance-plans/Kotak-e-Term-Plan-Brochure.pdf',
    },
    {
      name: 'Kotak Signature Term Plan',
      summary:
        'A non-participating, non-linked, individual pure-risk term plan with optional accident, disability and critical illness riders.',
      uin: '107N139V02',
      facts: [
        'Entry age 18 to 65, with cover available up to age 85.',
        'Includes a Special Exit Benefit (premiums returned on termination within a stated period), subject to the conditions in the brochure.',
        'Three optional riders: Accidental Death Benefit, Permanent Disability and Critical Illness.',
      ],
      note: 'Riders are optional and carry their own terms and conditions. Read the brochure for exclusions and eligibility.',
      brochureUrl:
        'https://www.kotaklife.com/assets/images/uploads/insurance-plans/Kotak_Signature_Term_Plan_Brochure.pdf',
    },
  ] as InsurancePlan[],
  kotakUlips: [
    {
      name: 'Kotak e-Invest Plus',
      summary: 'A non-participating unit-linked life insurance savings product.',
      note: 'The investment risk is borne by the policyholder. There is no withdrawal or surrender in the first five years.',
      brochureUrl:
        'https://www.kotaklife.com/assets/images/uploads/insurance-plans/kotak-e-invest-plus-UIN-107L137V02-brochure.pdf',
      uin: '107L137V02',
    },
    {
      name: 'Kotak T-ULIP Nxt',
      summary: 'A non-participating unit-linked life insurance savings product.',
      uin: '107L138V01',
      note: 'The investment risk is borne by the policyholder. There is no withdrawal or surrender in the first five years.',
      brochureUrl:
        'https://www.kotaklife.com/assets/images/uploads/insurance-plans/Kotak_T-ULIP_NXT_Brochure.pdf',
    },
  ] as InsurancePlan[],
  kotakAnnuity: {
    name: 'Kotak Variable Index Annuity Plan',
    summary:
      'A non-participating, non-linked general annuity with immediate and deferred options (deferment of 5 to 25 years) and an optional variable annuity linked to the NIFTY 50.',
    uin: '107N165V02',
    note: 'Although labelled non-linked, the optional variable annuity is linked to the NIFTY 50 and so carries market risk. Annuity rates and options depend on the plan terms.',
    brochureUrl:
      'https://www.kotaklife.com/assets/images/uploads/insurance-plans/kotak-variable-index-linked-annuity-plan-brochure.pdf',
  } as InsurancePlan,
  // Care brochures: insurer-hosted PDFs on cms.careinsurance.com, verified
  // 2026-12-11. Ultimate Care Senior links its brochure only: Care's own
  // Senior page points at the standard Ultimate Care Customer Information
  // Sheet, so no sheet is shown for it until Care supplies the right one.
  carePlans: [
    {
      name: 'Care Supreme',
      summary: 'An individual and family health insurance plan from Care Health Insurance.',
      note: 'Co-payments, sub-limits, waiting periods and exclusions apply. Read the brochure and policy wording before deciding.',
      brochureUrl: 'https://cms.careinsurance.com/cms/public/uploads/download_center/care-supreme---brochure.pdf',
      benefitsUrl: 'https://cms.careinsurance.com/cms/public/uploads/download_center/care-supreme---product-benefits.pdf',
      facts: [
        'Waiting periods: 0 days for accidents, 30 days initial, 2 years for named ailments and 3 years for pre-existing diseases, as stated in the policy wording.',
      ],
      uin: 'CHIHLIP27061V032627',
    },
    {
      name: 'Ultimate Care',
      summary: 'An individual and family health insurance plan from Care Health Insurance.',
      note: 'Co-payments, sub-limits, waiting periods and exclusions apply. Read the brochure and policy wording before deciding.',
      brochureUrl: 'https://cms.careinsurance.com/cms/public/uploads/download_center/ultimate-care---brochure.pdf',
      benefitsUrl: 'https://cms.careinsurance.com/cms/public/uploads/download_center/ultimate-care---product-benefits.pdf',
      facts: [
        'Waiting periods: 30 days initial (except accidental hospitalisation), 24 months for named ailments and 36 months for pre-existing diseases, as stated in the policy wording.',
      ],
      uin: 'CHIHLIP26058V022526',
    },
    {
      name: 'Ultimate Care Senior',
      summary: 'A health insurance plan from Care Health Insurance designed for senior citizens.',
      // UIN omitted until Care confirms a separate Senior Customer Information Sheet/UIN.
      note: 'Optional co-payment, sub-limit and deductible choices may apply. Check the brochure and policy schedule for the exact terms.',
      benefitsUrl: 'https://cms.careinsurance.com/cms/public/uploads/download_center/ultimate-care-senior---product-benefits.pdf',
      facts: [
        'Entry: at least one adult aged 61 or above.',
        'Waiting periods: 30 days initial, 24 months for named ailments and 36 months for pre-existing diseases, as stated in the policy wording.',
      ],
      brochureUrl:
        'https://cms.careinsurance.com/cms/public/uploads/download_center/ultimate-care-senior---brochure.pdf',
    },
  ] as InsurancePlan[],
} as const;

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Insurance', href: '/insurance' },
  { label: 'Knowledge Corner', href: '/knowledge-corner' },
  { label: 'Disclosures', href: '/disclosures' },
  { label: 'Investor Services', href: '/investor-services' },
];

export const primaryCta: NavItem = { label: 'Schedule a Meeting', href: '/schedule' };

export const redressalLinks = [
  { label: 'CAMS Online', href: 'https://mycams.camsonline.com' },
  { label: 'KFintech', href: 'https://mfs.kfintech.com/investor' },
  { label: 'SEBI SCORES 2.0', href: 'https://scores.sebi.gov.in/' },
] as const;

// The footer used to spread the entire header nav plus every redressal link
// plus Privacy Choices into one full-size row — thirteen items, and it read as
// clutter. This is a deliberately short selection rendered inline under the
// copyright line, not a second navigation: the header already carries the nav,
// and the pages themselves carry the deep links.
//
// Two omissions are on purpose. `About` and `Schedule a Meeting` are dropped
// because the header shows both on every page. The CAMS and KFintech portals
// are dropped because they are self-service RTA logins that belong on
// /investor-services, where they are explained — but SEBI SCORES stays, since
// the grievance channel is a statutory footer expectation
// (docs/wiki/design-system.md, global framework item 4).
//
// `kind` drives which element Footer.astro renders: an external anchor, the
// privacy-notice reopen button, or a plain internal link.
export type FooterLink = NavItem & { kind?: 'external' | 'privacy-choices' };

export const footerLinks: FooterLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Insurance', href: '/insurance' },
  { label: 'Knowledge Corner', href: '/knowledge-corner' },
  { label: 'Investor Services', href: '/investor-services' },
  { label: 'Disclosures', href: '/disclosures' },
  { label: 'SEBI SCORES 2.0', href: 'https://scores.sebi.gov.in/', kind: 'external' },
  { label: 'IRDAI Bima Bharosa', href: insurance.irdaiGrievanceUrl, kind: 'external' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Use', href: '/terms' },
  // Not a navigation target — reopens the privacy notice in place.
  { label: 'Privacy Choices', href: '#privacy-choices', kind: 'privacy-choices' },
];

// Scheduler is deliberately provider-agnostic: the specs mention Cal.com /
// Calendly, but Abhijit may end up on Google Calendar Appointment Schedules
// instead. Swapping providers is only ever this one config edit — see
// src/components/SchedulerEmbed.astro and docs/wiki/page-schedule.md.
export type SchedulerProvider = 'cal' | 'calendly' | 'google' | 'none';
export const scheduler: { provider: SchedulerProvider; url: string } = {
  provider: 'calendly',
  url: 'https://calendly.com/abhijitsinha-support/30min',
};

/** Structurally identical to DataTable's CellLink, so these rows drop straight
 *  into a table cell without the data layer importing from a component. */
export type PortalLink = { text: string; href: string };

export type RtaPortalRow = {
  provider: string;
  coveredAmcs: string;
  /** One or more destinations - the depository row legitimately has two. */
  portals: PortalLink[];
  services: string;
};

export const rtaPortals: RtaPortalRow[] = [
  {
    provider: 'CAMS (Computer Age Management Services)',
    coveredAmcs: 'HDFC, ICICI Prudential, SBI, Aditya Birla Sun Life, Kotak, DSP, and others',
    portals: [{ text: 'mycams.camsonline.com', href: 'https://mycams.camsonline.com' }],
    services: 'Instant CAS, Nominee Update, Bank Change, SIP Pause',
  },
  {
    provider: 'KFintech (KFin Technologies)',
    coveredAmcs: 'Axis, Nippon India, UTI, Mirae Asset, Bandhan, Invesco, and others',
    portals: [{ text: 'mfs.kfintech.com/investor', href: 'https://mfs.kfintech.com/investor' }],
    services: 'e-CAS Download, Capital Gains Statement, Folio Consolidation',
  },
  {
    provider: 'MF Central (Unified Platform)',
    coveredAmcs: 'All AMCs combined (Joint initiative of CAMS & KFintech)',
    portals: [{ text: 'mfcentral.com', href: 'https://mfcentral.com' }],
    services: 'Unified portfolio view, non-commercial service requests',
  },
  {
    provider: 'DigiLocker / Depository CAS',
    coveredAmcs: 'NSDL / CDSL Consolidated Statement Portals',
    portals: [
      { text: 'nsdl.co.in', href: 'https://nsdl.co.in' },
      { text: 'cdslindia.com', href: 'https://www.cdslindia.com' },
    ],
    services: 'Demat and Mutual Fund combined statement',
  },
];

export type CommissionRow = {
  assetClass: string;
  subCategories: string;
  year1: string;
  year2Plus: string;
};

// Sourced from the Oct–Dec 2026 AMC brokerage rate cards held in
// `Important Docs/Commission Structure/`. Those PDFs are sensitive and are never
// committed — see CLAUDE.md. Figures are BASE trail commission per annum,
// EXCLUDING GST, taken as the min/max across every scheme row in all cards on
// file, with the minimum rounded down and the maximum rounded up to 2 d.p. so
// the published range always encloses the actual rates.
//
// These ranges cover `rateCardAmcs` ONLY — the sixteen AMCs flagged
// `rateCardOnFile` below — NOT the full eighteen-AMC empanelment. Widening the
// list of AMCs named beside this table without first re-deriving the figures
// from their rate cards would make a statutory claim the documents do not
// support. Re-derive, then flip `rateCardOnFile`, when new rate cards arrive.
//
// Two things to know when re-deriving:
//   - quant publishes THREE AUM slabs (BASE Plus > 2 Cr, BASE 50 L–2 Cr, OPEN
//     < 50 L). The BASE Plus column is used here, being the highest, so the
//     range encloses whichever slab actually applies as AUM moves. quant trail
//     is perpetual, so its rates land in BOTH year columns.
//   - Bank of India, HSBC, Invesco and Trust were added on 2026-12-03. Every one
//     of their scheme rates sits inside the existing ranges EXCEPT ultra-short
//     schemes (BOI 0.30, HSBC 0.25, Invesco 0.381), which lifted the Liquid &
//     Cash ceiling from 0.21 to 0.39. The Trust card covers December 2026 only
//     (not the full quarter); its rates are inside every range, so the ranges
//     are unaffected, but renew it when the Q1 FY28 card arrives.
//   - SBI and Aditya Birla Sun Life (Oct–Dec 2026 cards) were added on 2026-12-03
//     with Abhijit's go-ahead. Three bounds widened because their rows fall
//     outside: Solution-Oriented min 0.51→0.39 (SBI Children's Savings Plan
//     0.398), Liquid & Cash max 0.39→0.49 (ABSL Ultra Short to Short 0.49, SBI
//     0.42, both Low Duration), Passive & FoF max 0.85→1.00 (SBI Dynamic Asset
//     Allocation Active FoF 1.000, filed under FoF as the card does). All other
//     rows of both cards sit inside the existing ranges.
//   - The quant card on file is dated 1–31 August 2026 and has lapsed; it needs
//     replacing with one covering the current `commissionPeriod`.
// `qsif_Long_Short_Funds_...pdf` in the same folder is deliberately EXCLUDED:
// SIFs are a separate SEBI product category, not mutual fund schemes, and this
// table's asset classes are mutual fund categories.
export const commissionSchedule: CommissionRow[] = [
  {
    assetClass: 'Equity Schemes',
    subCategories:
      'Large Cap, Large & Mid Cap, Mid Cap, Small Cap, Multi Cap, Flexi Cap, Focused, Value, Quant, ELSS, Sectoral & Thematic',
    year1: '0.10% - 1.45%',
    year2Plus: '0.10% - 1.45%',
  },
  {
    assetClass: 'Hybrid Schemes',
    subCategories:
      'Aggressive Hybrid, Balanced Advantage / Dynamic Asset Allocation, Multi-Asset Allocation, Equity Savings, Conservative Hybrid, Arbitrage',
    year1: '0.15% - 1.15%',
    year2Plus: '0.15% - 1.05%',
  },
  {
    assetClass: 'Solution-Oriented Schemes',
    subCategories: "Retirement funds and Children's funds (lock-in applies)",
    year1: '0.39% - 1.11%',
    year2Plus: '0.39% - 1.11%',
  },
  {
    assetClass: 'Debt & Fixed Income',
    subCategories:
      'Corporate Bond, Banking & PSU, Credit Risk, Short / Medium / Long Duration, Gilt, Dynamic Bond, Floater',
    year1: '0.03% - 0.95%',
    year2Plus: '0.03% - 0.95%',
  },
  {
    assetClass: 'Liquid & Cash Management',
    subCategories: 'Overnight, Liquid, Money Market, Ultra Short Duration, Low Duration',
    year1: '0.02% - 0.49%',
    year2Plus: '0.02% - 0.49%',
  },
  {
    assetClass: 'Passive, Index & Fund-of-Funds',
    subCategories:
      'Index Funds, ETF Fund-of-Funds, Gold & Silver FoFs, Overseas and Multi-Asset Fund-of-Funds',
    year1: '0.03% - 1.00%',
    year2Plus: '0.03% - 1.00%',
  },
];

// The period the published commission ranges above were derived from. Shown on
// /disclosures so a visitor can see how current the figures are.
export const commissionPeriod = '1 October 2026 to 31 December 2026';

// AMCs Abhijit is empanelled with. Sourced from
// `Important Docs/Commission Structure/Empanelment List.xlsx` (refreshed
// 2026-12-03), which records all eighteen as Applied = Yes, Empanelment Done = Yes.
//
// `rateCardOnFile` is a SEPARATE fact from empanelment and the two must never be
// conflated: it is true only where that AMC's current brokerage rate card is
// actually held on file and its scheme rates are therefore inside the ranges in
// `commissionSchedule`. /disclosures publishes the full list under empanelment
// but names only `rateCardAmcs` beside the commission table, because the table
// is a dated statutory claim and can only cover cards that have been seen.
//
// Logos are reproduced unaltered, on a white tile, with the AMC name as alt
// text — every one of these marks is dark artwork drawn for a light background.
// The tile is what makes eighteen different aspect ratios read as one band;
// wherever these are displayed, the "empanelment is not an endorsement" line
// must be displayed with them.
//
// The PNGs in public/images/amc/ are trimmed to the mark's own bounds (the
// ICICI source shipped as a 180x180 canvas that was only 41% logo, which made
// it render visually half the size of the others no matter what CSS said) and
// capped at 480px wide (the Edelweiss SVG rasterised to 11134px). `maxH` then
// balances the spread of true aspect ratios — 2.01:1 to 6.76:1 — so each mark
// occupies a similar area, because the eye compares area, not height: roughly
// `max-h-12` at 2:1 down to `max-h-9` past 4:1, where the tile's width becomes
// the real constraint. Re-measure and re-pick `maxH` when a logo is replaced.
//
// `logo: null` renders a plain wordmark tile instead of an image. Nothing uses
// it today, but keep the branch: it is the graceful fallback for an AMC whose
// mark is missing or unusable, and it is how Aditya Birla Sun Life rendered
// before a logo was supplied.
export type AmcPartner = {
  name: string;
  logo: string | null;
  maxH: string;
  rateCardOnFile: boolean;
};

// Alphabetical. Any ordering that grouped the rate-card holders first would read
// as a ranking, which cuts against the non-endorsement line.
export const empanelledAmcs: AmcPartner[] = [
  // 2.52:1. The only source found for this one is 131x52 native, so unlike the
  // rest it renders at barely 1.2x DPR and looks slightly soft on retina.
  // Swap in a larger file if one turns up; nothing else needs changing.
  { name: 'Aditya Birla Sun Life Mutual Fund', logo: 'images/amc/aditya-birla-sun-life.png', maxH: 'max-h-11', rateCardOnFile: true },
  // 5.93:1
  { name: 'Axis Mutual Fund', logo: 'images/amc/axis.png', maxH: 'max-h-9', rateCardOnFile: true },
  // 3.18:1 — the source is only 170x81, so it renders soft on retina. Swap in a
  // larger file if one turns up; nothing else needs changing.
  { name: 'Bank of India Mutual Fund', logo: 'images/amc/bank-of-india.png', maxH: 'max-h-10', rateCardOnFile: true },
  // 4.96:1 — width-limited by the tile in practice
  { name: 'DSP Mutual Fund', logo: 'images/amc/dsp.png', maxH: 'max-h-9', rateCardOnFile: true },
  // 5.05:1
  { name: 'Edelweiss Mutual Fund', logo: 'images/amc/edelweiss.png', maxH: 'max-h-9', rateCardOnFile: true },
  // 2.93:1
  { name: 'HDFC Mutual Fund', logo: 'images/amc/hdfc.png', maxH: 'max-h-10', rateCardOnFile: false },
  // 6.76:1 — the widest mark, width-limited by the tile
  { name: 'HSBC Mutual Fund', logo: 'images/amc/hsbc.png', maxH: 'max-h-8', rateCardOnFile: true },
  // 2.05:1 — the most compact mark, so it gets the most height
  { name: 'ICICI Prudential Mutual Fund', logo: 'images/amc/icici-prudential.png', maxH: 'max-h-12', rateCardOnFile: true },
  // 4.03:1
  { name: 'Invesco Mutual Fund', logo: 'images/amc/invesco.png', maxH: 'max-h-10', rateCardOnFile: true },
  // 2.01:1
  { name: 'ITI Mutual Fund', logo: 'images/amc/iti.png', maxH: 'max-h-12', rateCardOnFile: false },
  // 2.97:1
  { name: 'Kotak Mahindra Mutual Fund', logo: 'images/amc/kotak.png', maxH: 'max-h-10', rateCardOnFile: true },
  // 2.45:1
  { name: 'Motilal Oswal Mutual Fund', logo: 'images/amc/motilal-oswal.png', maxH: 'max-h-11', rateCardOnFile: true },
  // 2.54:1
  { name: 'Nippon India Mutual Fund', logo: 'images/amc/nippon-india.png', maxH: 'max-h-11', rateCardOnFile: true },
  // 2.32:1 — lowercase 'quant' is the AMC's own styling, not a typo.
  { name: 'quant Mutual Fund', logo: 'images/amc/quant.png', maxH: 'max-h-11', rateCardOnFile: true },
  // 5.22:1
  { name: 'SBI Mutual Fund', logo: 'images/amc/sbi.png', maxH: 'max-h-9', rateCardOnFile: true },
  // 4.62:1
  { name: 'Trust Mutual Fund', logo: 'images/amc/trust.png', maxH: 'max-h-9', rateCardOnFile: true },
  // 2.55:1
  { name: 'UTI Mutual Fund', logo: 'images/amc/uti.png', maxH: 'max-h-11', rateCardOnFile: true },
  // 4.42:1
  { name: 'WhiteOak Capital Mutual Fund', logo: 'images/amc/whiteoak-capital.png', maxH: 'max-h-9', rateCardOnFile: true },
];

// The AMCs whose rate cards `commissionSchedule` was actually derived from. This
// is the ONLY list that may be named beside the commission table.
export const rateCardAmcs = empanelledAmcs.filter((amc) => amc.rateCardOnFile);

export const site = {
  distributor,
  googleBusiness,
  plannedMailboxes,
  statutory,
  insurance,
  nav,
  primaryCta,
  footerLinks,
  redressalLinks,
  scheduler,
  rtaPortals,
  commissionSchedule,
  commissionPeriod,
  empanelledAmcs,
  rateCardAmcs,
  // POST endpoint for the contact forms — the Supabase `verify-lead` edge
  // function, which checks the Turnstile token and then forwards to the
  // untouched `submit-lead`. Set PUBLIC_FORM_ENDPOINT in .env (see
  // .env.example). When empty, ContactForm.astro renders in a
  // disabled/informational state. Pointing this back at `submit-lead` is the
  // one-line rollback if the gate ever misbehaves.
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT ?? '',

  // Cloudflare Turnstile site key for the contact forms. Public by design —
  // it identifies the widget, not the account; the secret half never leaves
  // the Supabase edge-function secrets. When empty no widget renders and no
  // request reaches Cloudflare at all, which is what keeps local dev (and a
  // misconfigured key) working: `verify-lead` fails open only when its secret
  // is unset. See docs/wiki/security-hardening.md.
  turnstileSiteKey: import.meta.env.PUBLIC_TURNSTILE_SITE_KEY ?? '',

  // POST endpoint for the first-party analytics beacon — the Supabase `track`
  // edge function. When empty, src/scripts/analytics.ts no-ops entirely and
  // makes no network request at all.
  analyticsEndpoint: import.meta.env.PUBLIC_ANALYTICS_ENDPOINT ?? '',

  // Supabase connection for the /admin dashboard and the build-time content
  // fetch. Both values are public by design — Row Level Security is what
  // protects the data, and every admin table is gated on the caller's email
  // appearing in the `admin_allowlist` table. The service_role key must NEVER
  // appear in this file or anywhere else under src/ or public/.
  supabase: {
    url: import.meta.env.PUBLIC_SUPABASE_URL ?? '',
    anonKey: import.meta.env.PUBLIC_SUPABASE_ANON_KEY ?? '',
  },
};

export default site;
