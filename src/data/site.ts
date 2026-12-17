// Everything on the site comes from this file: the firm's details, practice
// areas, solicitors, sample results and offices. Change it here and the pages
// update on the next build.

export const site = {
  name: "Garside Neve",
  legalName: "Garside Neve LLP",
  tagline: "Solicitors in Leeds and Otley",
  description:
    "Garside Neve is a twelve-solicitor firm in Leeds, acting for families, employees and growing businesses in disputes, estates and property matters.",
  phone: "0113 496 0400",
  email: "enquiries@garsideneve.example",
  founded: 1987,
  // Shown in the footer. Solicitors in England and Wales must show their SRA
  // details on their website; replace these with your own.
  disclaimer:
    "Garside Neve LLP is a limited liability partnership registered in England and Wales (OC318842), authorised and regulated by the Solicitors Regulation Authority (SRA number 418226). A list of members is available at our registered office, 4 Park Square East, Leeds LS1 2NE. The information on this website is general and isn't legal advice. Contacting us doesn't make you a client until we've confirmed in writing that we can act for you.",
  social: [{ label: "LinkedIn", url: "https://www.linkedin.com/" }],
};

export const home = {
  kicker: "Solicitors on Park Square, Leeds, since 1987",
  heroTitle: "Steady advice for the moments that decide what comes next",
  heroText:
    "For almost forty years we've acted for people and companies across West Yorkshire, in court, in the boardroom and at the kitchen table. You speak to a solicitor on the first call.",
  primaryCta: "Request a consultation",
  secondaryCta: "Meet our solicitors",
  facts: [
    { figure: "1987", label: "Founded on Park Square" },
    { figure: "12", label: "Solicitors, 7 partners" },
    { figure: "2", label: "Offices in West Yorkshire" },
  ],
  approachTitle: "How we work with you",
  approach: [
    {
      title: "A solicitor on the first call",
      text: "Your first conversation is with a solicitor, not a call centre. We'll tell you plainly whether we can help and what it's likely to cost.",
    },
    {
      title: "Fees in writing before work starts",
      text: "Hourly, fixed fee or no win, no fee, you'll have a client care letter that sets out exactly how billing works.",
    },
    {
      title: "Updates you don't have to chase",
      text: "Every client has a named solicitor and a paralegal, and a written update at least every two weeks while the matter is active.",
    },
  ],
};

export type PracticeArea = {
  slug: string;
  name: string;
  summary: string;
  intro: string;
  matters: string[];
  questions: { q: string; a: string }[];
};

export const practiceAreas: PracticeArea[] = [
  {
    slug: "business-litigation",
    name: "Commercial disputes",
    summary: "Contract claims, shareholder fallouts and commercial disputes in the courts and at mediation.",
    intro:
      "When a deal goes wrong, the outcome often depends on what happens in the first few weeks. We move early to preserve documents, assess the risk and look for a settlement before costs climb, and we go to trial when settling isn't the right answer.",
    matters: [
      "Breach of contract and warranty claims",
      "Shareholder and partnership disputes",
      "Restrictive covenants and confidential information",
      "Commercial lease disputes",
      "Debt recovery and enforcing judgments",
    ],
    questions: [
      {
        q: "How long does a commercial claim take?",
        a: "Most claims in the Business and Property Courts in Leeds settle or reach trial within 12 to 18 months. Many settle sooner, often after disclosure or at mediation.",
      },
      {
        q: "Will I have to give evidence?",
        a: "Owners and key staff usually give a witness statement, and may be cross-examined at trial. We prepare you in at least two sessions beforehand.",
      },
    ],
  },
  {
    slug: "estate-planning",
    name: "Wills, trusts and probate",
    summary: "Wills, lasting powers of attorney and trusts, and helping families through probate.",
    intro:
      "A good plan is one your family can actually follow. We draft wills and trusts in plain English, go through them with you line by line, and when the time comes we help executors and trustees with each step of probate and the estate administration.",
    matters: [
      "Wills, including mirror wills for couples",
      "Lasting powers of attorney for property and health",
      "Disabled person's trusts and life interest trusts",
      "Probate and estate administration",
      "Contested wills and Inheritance Act claims",
    ],
    questions: [
      {
        q: "Do I need a trust, or is a will enough?",
        a: "It depends on your property, your family and what you want to happen. For many households a will and lasting powers of attorney are enough, and we'll say so when they are.",
      },
      {
        q: "What does a will cost?",
        a: "Wills are a fixed fee agreed after the first meeting: from £360 for a single will and £540 for mirror wills, including VAT, so you know the cost before we start drafting.",
      },
    ],
  },
  {
    slug: "employment-law",
    name: "Employment law",
    summary: "Acting for employees in dismissal, discrimination and pay disputes, and on settlement agreements.",
    intro:
      "Losing a job or being treated unfairly at work is personal. We listen first, look at the documents you have and give you an honest view of your options, from negotiating a settlement agreement to bringing a claim in the employment tribunal.",
    matters: [
      "Unfair and constructive dismissal",
      "Discrimination and harassment",
      "Unpaid wages and holiday pay",
      "Settlement agreement advice",
      "Whistleblowing",
    ],
    questions: [
      {
        q: "Is there a deadline to bring a claim?",
        a: "Yes, and it's short. Most tribunal claims have a strict time limit counted in months, and you must contact Acas for early conciliation before you can claim. Call us early so no deadline is missed.",
      },
      {
        q: "Will my employer pay for settlement agreement advice?",
        a: "Usually, yes. Most employers contribute towards your legal fees, and for many people that covers our advice in full. We'll confirm the figure before we start.",
      },
    ],
  },
  {
    slug: "real-estate",
    name: "Property",
    summary: "Buying, selling and leasing property, boundary disputes and planning for owners and landlords.",
    intro:
      "From a first commercial lease to a disputed right of way, we handle the paperwork and the arguments that come with owning property. Our conveyancing team works directly with lenders and estate agents so everything is ready on completion day.",
    matters: [
      "Residential and commercial conveyancing",
      "Commercial leases and lease renewals",
      "Boundary, right of way and title disputes",
      "Planning applications and appeals",
      "Landlord and tenant matters",
    ],
    questions: [
      {
        q: "Do I need a solicitor to buy a house?",
        a: "You need a solicitor or licensed conveyancer to handle the legal transfer, and your mortgage lender will insist on one. We quote a fixed fee, with searches and Land Registry fees listed separately.",
      },
    ],
  },
  {
    slug: "family-law",
    name: "Family law",
    summary: "Divorce, finances on separation and arrangements for children, handled with discretion.",
    intro:
      "We help clients reach agreement where they can and stand firm in court where they must. Our family solicitors are members of Resolution and trained mediators, and we always keep the children's routine in view.",
    matters: [
      "Divorce and dissolution of civil partnerships",
      "Child arrangements",
      "Financial settlements and pensions on divorce",
      "Prenuptial and postnuptial agreements",
      "Cohabitation disputes",
    ],
    questions: [
      {
        q: "How long does a divorce take?",
        a: "Under the no-fault divorce rules there's a 20-week wait between the application and the conditional order, then at least six weeks before the final order. Agreeing the finances can run alongside.",
      },
    ],
  },
  {
    slug: "personal-injury",
    name: "Personal injury",
    summary: "Serious injuries from road collisions, accidents at work and unsafe premises.",
    intro:
      "After a serious injury, we deal with the insurers so you can focus on getting better. We gather records, work with medical experts and value your claim carefully before any offer is accepted.",
    matters: [
      "Road traffic collisions",
      "Accidents at work",
      "Slips and trips in public places",
      "Defective products",
      "Fatal accident claims",
    ],
    questions: [
      {
        q: "What does it cost to bring an injury claim?",
        a: "Injury claims are on a no win, no fee basis. If you win, our success fee is capped at 25% of your damages for pain and past losses, and it's set out in writing at the start.",
      },
    ],
  },
];

export type Attorney = {
  slug: string;
  name: string;
  role: string;
  initials: string;
  areas: string[]; // practice area slugs
  phone: string;
  email: string;
  summary: string;
  bio: string[];
  education: string[];
  admissions: string[];
  memberships: string[];
};

export const attorneys: Attorney[] = [
  {
    slug: "margaret-garside",
    name: "Margaret Garside",
    role: "Founding partner",
    initials: "MG",
    areas: ["business-litigation", "real-estate"],
    phone: "0113 496 0411",
    email: "m.garside@garsideneve.example",
    summary: "Disputes lawyer for family-owned businesses for more than thirty-five years.",
    bio: [
      "Margaret founded the firm in 1987 after six years in the litigation team of a Manchester practice. She has taken more than sixty cases to trial, most of them disputes between business owners who once trusted each other.",
      "Clients describe her as direct and unhurried. She's known for telling a client early when a case should settle, and for being ready to fight it when it shouldn't.",
      "Outside the office she chairs the trustees of a Wharfedale wildlife trust and teaches advocacy to trainee solicitors.",
    ],
    education: ["LLB, University of Leeds, 1979", "Law Society Finals, College of Law, Chester, 1980"],
    admissions: ["Admitted as a solicitor, 1982", "Solicitor-advocate, higher rights of audience (civil), 1998"],
    memberships: ["Leeds Law Society, past president", "Commercial Litigation Association"],
  },
  {
    slug: "daniel-neve",
    name: "Daniel Neve",
    role: "Partner",
    initials: "DN",
    areas: ["employment-law", "business-litigation"],
    phone: "0113 496 0412",
    email: "d.neve@garsideneve.example",
    summary: "Acts for employees in dismissal, discrimination and pay claims.",
    bio: [
      "Daniel joined Margaret in 1994 and leads the employment team. He acts for employees, from shop-floor staff to directors, in claims against their employers, and advises on settlement agreements for people leaving on their own terms.",
      "Before qualifying he spent four years in HR at a Bradford manufacturer, which he says taught him how employers actually make decisions about people.",
    ],
    education: ["LLB, University of Sheffield, 1990", "Law Society Finals, Nottingham, 1991"],
    admissions: ["Admitted as a solicitor, 1993"],
    memberships: ["Employment Lawyers Association", "Leeds Law Society"],
  },
  {
    slug: "priya-raman",
    name: "Priya Raman",
    role: "Partner",
    initials: "PR",
    areas: ["estate-planning"],
    phone: "0113 496 0415",
    email: "p.raman@garsideneve.example",
    summary: "Wills, trusts and probate, with a focus on families caring for a disabled relative.",
    bio: [
      "Priya leads the private client team. She helps families put plans in place, and helps executors and trustees carry them out when the time comes.",
      "Much of her work is for families caring for a relative with a disability, where a careful trust can protect means-tested benefits for decades. She often speaks to parent groups and schools about planning ahead.",
    ],
    education: ["LLB, University of Birmingham, 2003", "Legal Practice Course, College of Law, York, 2004"],
    admissions: ["Admitted as a solicitor, 2006"],
    memberships: ["Society of Trust and Estate Practitioners, full member (TEP)", "Law Society Wills and Inheritance Quality Scheme"],
  },
  {
    slug: "thomas-okonjo",
    name: "Thomas Okonjo",
    role: "Partner",
    initials: "TO",
    areas: ["personal-injury"],
    phone: "0113 496 0417",
    email: "t.okonjo@garsideneve.example",
    summary: "Personal injury and fatal accident claims on behalf of injured people.",
    bio: [
      "Thomas acts for people seriously hurt on the roads, at work and on unsafe premises. He started his career defending claims for insurers, and now uses what he learned there for injured clients.",
      "He keeps a small caseload on purpose, so each client has his direct line and hears from him personally.",
    ],
    education: ["LLB, University of Manchester, 2006", "Legal Practice Course, Manchester Metropolitan University, 2007"],
    admissions: ["Admitted as a solicitor, 2009"],
    memberships: ["Association of Personal Injury Lawyers, senior litigator", "Law Society Personal Injury Accreditation"],
  },
  {
    slug: "ellen-holroyd",
    name: "Ellen Holroyd",
    role: "Senior associate",
    initials: "EH",
    areas: ["family-law"],
    phone: "0113 496 0420",
    email: "e.holroyd@garsideneve.example",
    summary: "Divorce, finances and child arrangements, and an accredited family mediator.",
    bio: [
      "Ellen handles divorce, financial settlements and arrangements for children, and is an accredited family mediator. She helps clients settle what can be settled and prepares carefully for the hearings that remain.",
    ],
    education: ["LLB, Leeds Beckett University, 2011", "Legal Practice Course, University of Law, Leeds, 2012"],
    admissions: ["Admitted as a solicitor, 2014"],
    memberships: ["Resolution, accredited specialist", "Family Mediation Council, accredited mediator"],
  },
  {
    slug: "marcus-ellery",
    name: "Marcus Ellery",
    role: "Associate",
    initials: "ME",
    areas: ["real-estate", "business-litigation"],
    phone: "0113 496 0424",
    email: "m.ellery@garsideneve.example",
    summary: "Commercial leases, conveyancing and property disputes.",
    bio: [
      "Marcus works on commercial leases, conveyancing and title disputes, and supports the disputes team on property cases. He trained with the firm and qualified into the property team in 2019.",
    ],
    education: ["LLB, University of York, 2016", "Legal Practice Course, University of Law, Leeds, 2017"],
    admissions: ["Admitted as a solicitor, 2019"],
    memberships: ["Leeds Law Society, Junior Lawyers Division"],
  },
];

// These are SAMPLE results written for this template. Replace them with your
// own, and follow the SRA's rules on publicising past results.
export const results = {
  disclaimer:
    "These results are samples written for this template and don't describe real cases. Past results don't guarantee a similar outcome in any future matter. Every case is different and depends on its own facts and law.",
  items: [
    { figure: "£1,400,000", kind: "Judgment", area: "business-litigation", year: 2025, text: "Breach of a supply contract between two Yorkshire food wholesalers, after a seven-day trial in Leeds." },
    { figure: "£980,000", kind: "Settlement", area: "personal-injury", year: 2025, text: "Collision with a lorry on the A64 that left a delivery driver unable to return to work." },
    { figure: "Struck out", kind: "Defence ruling", area: "business-litigation", year: 2024, text: "Restrictive covenant claim against a former sales manager struck out before disclosure." },
    { figure: "£86,000", kind: "Settlement", area: "employment-law", year: 2024, text: "Age discrimination claim by a production supervisor with 27 years' service." },
    { figure: "Upheld", kind: "Contested will", area: "estate-planning", year: 2024, text: "Will upheld against a challenge brought by two relatives living overseas." },
    { figure: "£41,500", kind: "Tribunal award", area: "employment-law", year: 2023, text: "Unpaid holiday pay for 41 warehouse staff, decided at the Leeds Employment Tribunal." },
    { figure: "Allowed", kind: "Planning appeal", area: "real-estate", year: 2023, text: "Appeal allowed for a family bakery extending into the shop next door." },
    { figure: "£410,000", kind: "Settlement", area: "personal-injury", year: 2023, text: "Fall on an unlit stairwell in a shopping arcade, causing a spinal injury." },
  ],
};

export const offices = [
  {
    name: "Leeds",
    label: "Main office",
    street: "4 Park Square East",
    city: "Leeds",
    postal: "LS1 2NE",
    phone: "0113 496 0400",
    hours: [
      { days: "Monday to Thursday", time: "8.30am to 5.30pm" },
      { days: "Friday", time: "8.30am to 4pm" },
    ],
    parking: "Pay and display on Park Square, or the Wellington Street car park, five minutes' walk. Tell us if you need a space and we'll keep one for you.",
    access: "Step-free entrance on Park Square East, lift to the second floor.",
    mapsUrl: "https://www.openstreetmap.org/search?query=Park%20Square%20East%20Leeds",
  },
  {
    name: "Otley",
    label: "Branch office",
    street: "21 Kirkgate",
    city: "Otley",
    postal: "LS21 3HJ",
    phone: "0113 496 0480",
    hours: [{ days: "Tuesday and Thursday", time: "9am to 5pm, by appointment" }],
    parking: "Free for two hours in the Bridge Street car park, behind the building.",
    access: "Ground floor, step-free from the rear car park.",
    mapsUrl: "https://www.openstreetmap.org/search?query=Kirkgate%20Otley",
  },
];

export const consultation = {
  title: "Request a consultation",
  text: "Tell us briefly what's happening and how to reach you. A solicitor reads every request and we reply within one working day.",
  caution:
    "Please don't include confidential details yet. Until we've checked for conflicts and agreed to act for you, what you send isn't covered by legal professional privilege.",
  afterTitle: "What happens next",
  after: [
    "We run a conflict check to make sure we can act for you.",
    "A solicitor calls you to talk it through, usually within one working day.",
    "If we're a good fit, we send a client care letter that sets out the fees before any work begins.",
  ],
};

export function areaName(slug: string) {
  return practiceAreas.find((a) => a.slug === slug)?.name ?? slug;
}

export function sectionNumber(slug: string) {
  return practiceAreas.findIndex((a) => a.slug === slug) + 1;
}
