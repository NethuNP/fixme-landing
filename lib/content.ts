import {
  IconBolt, IconBrush, IconBuildingFactory2, IconCalendarEvent, IconCamera, IconCircleCheck, IconDeviceMobile,
  IconDroplet, IconFileInvoice, IconFileCertificate, IconHammer, IconHomeUp, IconLanguage, IconLayoutGrid,
  IconListCheck, IconReceipt, IconRipple, IconRoute, IconShieldLock, IconArrowsSplit2, IconUserCheck, IconUsersGroup,
  IconWall, IconEye, IconClipboardCheck,
} from "@tabler/icons-react";

/**
 * The company behind FixMe, as named in the marketing copy.
 * NOTE: the FixMe app itself never shows the company name to customers
 * (fixme-platform CLAUDE.md, "No company name in the app", 19 Nov 2026).
 * If the client wants the site to match, set this to "" and every sentence
 * that uses it falls back to neutral wording.
 */
export const COMPANY = "R JAY Constructions";
const by = (withName: string, without: string) => (COMPANY ? withName : without);

/* ── SEO ──────────────────────────────────────────── */
export const SEO = {
  title: "FixMe | Building Maintenance & Repair Services in Sri Lanka",
  description:
    "Plumbing, electrical, roofing, painting and civil repairs in Sri Lanka. Request online, get an itemised quote, and track your job from start to finish.",
  keywords: [
    "building maintenance Sri Lanka",
    "maintenance services Colombo",
    "repair services Sri Lanka",
    "facility maintenance company",
    "corporate maintenance management",
    "plumbing and electrical repairs",
  ],
};

/* ── Services ─────────────────────────────────────── */
export const SERVICES_HEAD = {
  title: "Maintenance and Repair Services",
  titleAccent: "for Homes, Offices and Factories",
  intro: by(
    `From a leaking pipe to a full roof repair, FixMe connects you with ${COMPANY}’ skilled tradespeople. Every job begins with a site inspection, is priced line by line, and is tracked until it’s finished.`,
    "From a leaking pipe to a full roof repair, FixMe connects you with skilled tradespeople. Every job begins with a site inspection, is priced line by line, and is tracked until it’s finished.",
  ),
  cta: "Request a Service",
};

export const SERVICES = [
  { icon: IconDroplet, name: "Plumbing Repairs", text: "Leaks, blocked pipes, faulty taps, water tank and pump issues, and bathroom fittings, fixed by experienced plumbers." },
  { icon: IconBolt, name: "Electrical Services", text: "Wiring faults, power points, lighting, distribution boards and safety checks, carried out by qualified electricians." },
  { icon: IconWall, name: "Civil and Wall Repairs", text: "Cracks, damp walls, plastering, masonry and general civil repairs that keep your building safe and solid." },
  { icon: IconHomeUp, name: "Roofing and Waterproofing", text: "Roof leaks, damaged sheets and tiles, gutters, and waterproofing to keep your building dry through the monsoon." },
  { icon: IconRipple, name: "Drainage Solutions", text: "Blocked drains, overflowing gullies and drainage line repairs for homes, commercial buildings and factory premises." },
  { icon: IconBrush, name: "Painting Services", text: "Interior and exterior painting, surface preparation and repainting for homes, offices and industrial sites." },
  { icon: IconHammer, name: "Carpentry", text: "Doors, windows, cupboards, partitions and woodwork repairs, made or fixed to measure." },
  { icon: IconLayoutGrid, name: "Tiling and Flooring", text: "Floor and wall tiling, replacing broken tiles, and bathroom and kitchen retiling with clean, accurate finishes." },
];

/* ── How it works ─────────────────────────────────── */
export const HOW_HEAD = {
  title: "How FixMe Works:",
  titleAccent: "From Request to Repair in 6 Simple Steps",
  intro: "No more chasing contractors over phone calls and WhatsApp. FixMe keeps every step of your maintenance job clear, documented and on schedule.",
  cta: "Start Your Request",
};

export const STEPS = [
  { icon: IconClipboardCheck, title: "Submit your request", text: "Fill in a short online form with your site address, the service you need and a description of the problem. You’ll get a job code and a tracking link straight away." },
  { icon: IconCalendarEvent, title: "Site visit and inspection", text: "Our team visits at a time that suits you. They take photos and room-by-room measurements, so the quote is based on the real conditions on site." },
  { icon: IconFileInvoice, title: "Receive an itemised quotation", text: "You get a clear quotation listing materials, labour, quantities and rates, sent by email and SMS. No vague lump sums." },
  { icon: IconUserCheck, title: "Approve and get matched with the right team", text: "Once you approve, we assign tradespeople based on their skills, availability and past performance, so you get the right people without delays." },
  { icon: IconRoute, title: "Track progress in real time", text: "Use your tracking link to follow the job from site visit to completion. If extra work comes up, it’s quoted and approved separately, so nothing is added without your consent." },
  { icon: IconCircleCheck, title: "Job completed, invoice issued", text: "Your invoice is based on the approved quotation, with any approved extra work listed separately. You can pay in full or in instalments." },
];

/* ── Why FixMe (homeowners) ───────────────────────── */
export const WHY = [
  { icon: IconRoute, title: "Track every step", text: "Your job code and tracking link show where your job is, from request to finish." },
  { icon: IconReceipt, title: "No surprise pricing", text: "Itemised quotations you approve before work starts, and invoices that match them." },
  { icon: IconUserCheck, title: "The right team, every time", text: "Tradespeople matched on skills, availability and past performance." },
  { icon: IconLanguage, title: "Your language", text: "Chat with FixMe in English, සිංහල or தமிழ்." },
];

/* ── For business ─────────────────────────────────── */
export const BUSINESS_HEAD = {
  kicker: "FixMe for Business",
  title: "Maintenance Management for Businesses with Multiple Sites",
  intro: "Managing maintenance across factories, branches and offices shouldn’t depend on phone calls, emails and spreadsheets. FixMe for Business gives your organisation one place to report, review and resolve every maintenance issue.",
  howTitle: "How it works for your organisation",
  whyTitle: "Why businesses choose FixMe",
  ctaPrimary: "Book a Business Demo",
  ctaSecondary: "Talk to Our Team",
};

export const BUSINESS_HOW = [
  { icon: IconCamera, title: "Report issues from the field", text: "Site staff report a defect from their phone in under a minute: choose the site, add the location, category and urgency, and attach up to 5 photos." },
  { icon: IconListCheck, title: "One queue for your maintenance team", text: "Every report goes into a central queue, with urgent issues shown first. Filter by site, category or status, and get notified each time a new issue comes in." },
  {
    icon: IconArrowsSplit2,
    title: "Handle it in-house or award it to us",
    text: by(
      `For each report, your maintenance executive decides whether to fix it internally or award it to ${COMPANY} for a professional repair.`,
      "For each report, your maintenance executive decides whether to fix it internally or award it to FixMe for a professional repair.",
    ),
  },
  { icon: IconFileInvoice, title: "Approve quotations online", text: "Review itemised quotations and accept or reject them online, with a reason if you reject. No printing, signing or scanning." },
  { icon: IconEye, title: "Full visibility, every job", text: "See the status, site visit date, quotations and invoices for every job you’ve awarded, all in one place." },
];

export const BUSINESS_WHY = [
  { icon: IconBuildingFactory2, title: "Multi-site management", text: "Add all your factories, branches and premises under one organisation account." },
  { icon: IconUsersGroup, title: "Role-based access", text: "Organisation admins, maintenance executives and reporters each see only what they need." },
  { icon: IconShieldLock, title: "Secure and private", text: "Your organisation’s data is kept fully separate. No other customer can see your sites, reports or jobs." },
  { icon: IconDeviceMobile, title: "Works like an app", text: "Install FixMe on any phone’s home screen. Nothing to download from an app store." },
  { icon: IconFileCertificate, title: "A clear record of every job", text: "Every report, decision, quotation and invoice is documented, which helps with audits, budgeting and planning." },
];

/* ── FAQ (also published as FAQPage JSON-LD) ──────── */
export const FAQ = [
  { q: "Do I need an account to request a repair?", a: "No. Fill in a short online form or chat with FixMe, giving your site address, the service you need and a description of the problem. You’ll get a job code and a tracking link straight away." },
  { q: "What happens after I send a request?", a: "Our team visits the site at a time that suits you, takes photos and measurements, and sends you an itemised quotation by email and SMS. Once you approve it, we assign tradespeople matched to the job." },
  { q: "How do I track my job?", a: "Open the tracking link you received, or enter your job code and the mobile number you used on the request page. You can follow the job from site visit to completion." },
  { q: "What if extra work is needed during the job?", a: "Extra work is quoted and approved separately, so nothing is added without your consent. Approved extra work is listed separately on your invoice." },
  { q: "Can I pay in instalments?", a: "Yes. Your invoice is based on the approved quotation, and you can pay it in full or in instalments." },
  { q: "Which areas and types of buildings do you cover?", a: "FixMe handles maintenance and repairs in Sri Lanka for homes, offices, commercial buildings and factories." },
  { q: "We manage several sites. Can FixMe handle that?", a: "Yes. FixMe for Business gives your organisation one account for all its sites. Staff report defects with photos, your maintenance executive reviews them in one queue, and every awarded job is tracked through to the invoice." },
];

/* ── What is FixMe (scroll statement) ─────────────── */
export const INTRO = by(
  `FixMe is ${COMPANY}’ building repair service in Sri Lanka. Request online, get an itemised quote, track it to the invoice.`,
  "FixMe is a building repair service in Sri Lanka. Request online, get an itemised quote, track it to the invoice.",
)
