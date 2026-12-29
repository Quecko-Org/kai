// Open positions: the text of the live job pages (careers/*.html), unchanged.
// /careers lists them in this order and /careers/<slug> renders each one.
// A section has either paragraphs or a list, as on the live pages.
// Each page's title and description for search engines are in lib/seo.ts.

export type JobSection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

export type Job = {
  slug: string;
  /** Also what the application form sends as positionAppliedFor. */
  title: string;
  company: string;
  /** As shown on the page. Left out while a role has no confirmed location
   *  (the CFO role, SEO & GEO doc task 4): the Location line is then not shown
   *  at all, on the listing and on the job page. */
  location?: string;
  /** The same place for search engines (JobPosting jobLocation). */
  place?: { locality: string; country: string };
  employment: string;
  /** schema.org employmentType for the JobPosting data. */
  employmentType: "FULL_TIME" | "PART_TIME" | "CONTRACTOR";
  /** The day the role went up on this site (JobPosting datePosted, which
   *  Google requires). 24 Nov 2026 is the day the three roles first went
   *  live, on the old site (commit f41f69d, "new career form live"). A role
   *  that is only renamed keeps its date. */
  datePosted: string;
  reportsTo: string;
  sections: JobSection[];
};

const HOW_TO_APPLY: JobSection = {
  id: "how-to-apply",
  heading: "How to apply",
  paragraphs: [
    "Use the application form below. All applications are treated confidentially.",
    "We are an equal opportunity employer.",
  ],
};

const ABOUT_US_CYPRUS =
  "Kai is building the financial infrastructure through which AI agents act on behalf of people and businesses. Humans retain control. Agents execute. The Kai platform brings fiat, crypto and stocks into one place, with compliance built in from the first screen. The Kai group operates regulated entities in Switzerland and the EU, and D.L. Certify Services Ltd is the group's operations company in Cyprus.";

export const JOBS: Job[] = [
  {
    slug: "senior-compliance-officer",
    title: "Senior Compliance Officer",
    company: "D.L. Certify Services Ltd (Kai group)",
    location: "Limassol, Cyprus (hybrid)",
    place: { locality: "Limassol", country: "CY" },
    employment: "Full-time",
    employmentType: "FULL_TIME",
    datePosted: "2026-11-24",
    reportsTo: "Head of Operations, with regular reporting to the Board of Directors",
    sections: [
      { id: "about-us", heading: "About us", paragraphs: [ABOUT_US_CYPRUS] },
      {
        id: "the-role",
        heading: "The role",
        paragraphs: [
          "As Senior Compliance Officer, you will be the group-level officer overseeing our regulatory operations under the EU framework and MiCA. You will work closely with our regional MLROs in Switzerland (Swiss SRO licence) and Latvia (MiCA), keep compliance standards consistent across the group, and work with product, engineering and operations so that controls are designed into the platform from the start. This is a hybrid role combining hands-on execution with team management responsibilities.",
        ],
      },
      {
        id: "key-responsibilities",
        heading: "Key responsibilities",
        list: [
          "Oversee the group's compliance framework under the EU framework and MiCA, and coordinate with the regional MLROs in Switzerland and Latvia.",
          "Set and maintain group-wide compliance policies, procedures and standards.",
          "Oversee KYC/KYB and CDD/EDD across the group, including higher-risk relationships.",
          "Oversee transaction screening and transaction monitoring, including alert tuning and suppression.",
          "Own the group risk matrix and risk assessment and keep it current.",
          "Oversee case management operations, from alert to investigation to decision.",
          "Oversee CTR and SAR reporting together with the regional MLROs.",
          "Report to the Head of Operations and present compliance updates to the Board.",
          "Advise product and engineering on compliance requirements for new products, markets and features.",
        ],
      },
      {
        id: "requirements",
        heading: "Requirements",
        list: [
          "At least 5 years in a compliance department in a senior role.",
          "At least 2 years as a compliance officer at a fintech company.",
          "Strong knowledge of the following areas. Candidates will be tested on all of them: KYC/KYB; CDD/EDD; TS/TM (transaction screening and transaction monitoring); risk matrix and risk assessment; case manager operations; alert tuning and suppression; CTR/SAR reporting.",
          "Knowledge of the EU regulatory framework and MiCA.",
          "Fluent English.",
          "Able to work from Limassol on a hybrid basis.",
          "Crypto experience is mandatory and must be clearly detailed in the candidate's CV.",
          "Experience with surveillance/ monitoring platforms is mandatory and must be explicitly described in the CV.",
        ],
      },
      {
        id: "what-we-offer",
        heading: "What we offer",
        list: [
          "A central, group-level role in a regulated, multi-jurisdiction fintech group.",
          "Direct work with management and the Board.",
          "A competitive package based on experience.",
          "An international team.",
        ],
      },
      HOW_TO_APPLY,
    ],
  },
  {
    slug: "compliance-agent",
    title: "Compliance Agent",
    company: "D.L. Certify Services Ltd (Kai group)",
    location: "Limassol, Cyprus (hybrid)",
    place: { locality: "Limassol", country: "CY" },
    employment: "Full-time",
    employmentType: "FULL_TIME",
    datePosted: "2026-11-24",
    reportsTo: "Senior Compliance Officer",
    sections: [
      { id: "about-us", heading: "About us", paragraphs: [ABOUT_US_CYPRUS] },
      {
        id: "the-role",
        heading: "The role",
        paragraphs: [
          "As a Compliance Agent, you will do the group's day-to-day compliance work and report to the Senior Compliance Officer. You will carry out checks, monitoring, case handling and documentation in the same compliance domains overseen by the Senior Compliance Officer, and you will prepare reports and escalations for the Senior Compliance Officer. This is a hands-on execution role. You will not own policy, strategy or regulator-facing leadership.",
        ],
      },
      {
        id: "key-responsibilities",
        heading: "Key responsibilities",
        list: [
          "Perform KYC/KYB and CDD/EDD checks and reviews, including higher-risk relationships.",
          "Carry out transaction screening and transaction monitoring, including alert handling, and support the Senior Compliance Officer on alert tuning and suppression.",
          "Handle case management work from alert to investigation, document findings and escalate decisions to the Senior Compliance Officer.",
          "Prepare CTR and SAR drafts and supporting files for the Senior Compliance Officer and the regional MLROs.",
          "Support the Senior Compliance Officer on the group risk matrix and risk assessment, including evidence gathering and record keeping.",
          "Apply group compliance policies, procedures and standards, and support the Senior Compliance Officer in keeping them current.",
          "Support work under the EU framework and MiCA, and work with the Senior Compliance Officer and the regional MLROs as directed.",
          "Prepare compliance reports and escalations for the Senior Compliance Officer.",
          "Support the Senior Compliance Officer on compliance requirements for new products, markets and features.",
        ],
      },
      {
        id: "requirements",
        heading: "Requirements",
        list: [
          "At least 2 years in a compliance, AML or financial crime operations role.",
          "Hands-on experience of KYC/KYB, CDD/EDD, or transaction screening and transaction monitoring.",
          "Experience of case handling, including documentation, evidence gathering and escalation.",
          "Familiarity with CTR or SAR reporting processes, or the ability to learn them quickly.",
          "Working knowledge of the EU regulatory framework and MiCA, or a clear ability to build it on the job.",
          "Fluent English.",
          "Able to work from Limassol on a hybrid basis.",
          "Hands-on and comfortable in a fast-moving start-up environment.",
        ],
      },
      {
        id: "what-we-offer",
        heading: "What we offer",
        list: [
          "A hands-on role in a regulated, multi-jurisdiction fintech group.",
          "Work with the Senior Compliance Officer on the group's day-to-day compliance operations.",
          "A competitive package based on experience.",
          "An international team.",
        ],
      },
      HOW_TO_APPLY,
    ],
  },
  {
    slug: "chief-financial-officer",
    title: "Chief Financial Officer (CFO)",
    company: "Kai",
    // no location until one is confirmed: no line on the page, no jobLocation
    employment: "Full-time, permanent",
    employmentType: "FULL_TIME",
    datePosted: "2026-11-24",
    reportsTo: "Co-CEOs",
    sections: [
      {
        id: "about-us",
        heading: "About us",
        paragraphs: [
          "Kai is building an AI-native financial platform that lets individuals and businesses hold and manage fiat currencies and digital assets in one secure app. The group operates a multi-region, multi-licence operation. We are preparing to operate under the EU Markets in Crypto-Assets Regulation (MiCA).",
          "We are looking for a CFO to build and lead the group's finance function as we move from launch to a multi-jurisdiction, regulated business.",
        ],
      },
      {
        id: "the-role",
        heading: "The role",
        paragraphs: [
          "As CFO, you will own finance across the group: reporting, planning, treasury, tax and the financial side of regulation. You will make sure each regulated entity meets its capital and safeguarding obligations, keep the Board and investors informed with clear numbers, and give the leadership team the financial picture it needs to make decisions.",
        ],
      },
      {
        id: "key-responsibilities",
        heading: "Key responsibilities",
        list: [
          "Lead financial strategy, budgeting, forecasting and financial modeling for the group and each entity.",
          "Own statutory and consolidated financial reporting across a multi-region, multi-licence operation, and for any new entities, including month-end, quarter-end and year-end closing.",
          "Prepare management reporting and Board packs, present results to the Board, and prepare investor reporting.",
          "Own treasury and liquidity across fiat and digital assets: cash management, funding, payment schedules and relationships with credit institutions, payment providers and settlement partners.",
          "Own the financial controls around the safeguarding of client funds and client crypto-assets, including segregation and daily reconciliation, working with operations, custody and compliance.",
          "Plan and monitor capital and prudential requirements for regulated entities, including own funds under MiCA (Article 67), and contribute the financial input to authorization applications.",
          "Own regulatory and prudential financial reporting, working with legal and compliance.",
          "Provide the financial input to business continuity, recovery and orderly wind-down planning.",
          "Manage intra-group arrangements, cost allocation, recharges and transfer pricing.",
          "Lead tax planning and compliance across jurisdictions with external advisors, including VAT and the tax treatment of digital assets.",
          "Manage the relationship with external auditors and accountants, and lead audit readiness.",
          "Select and run finance systems and tooling, and automate reporting and reconciliation.",
          "Build and lead the finance team as the group grows.",
        ],
      },
      {
        id: "requirements",
        heading: "Requirements",
        list: [
          "At least 10 years of experience in finance, including at least 5 years in a senior finance leadership role (CFO, Finance Director or Head of Finance), ideally in regulated financial services, payments, fintech or digital assets.",
          "A degree in finance, accounting, economics or a related field; a professional qualification (for example CPA, ACCA, CA or CFA) is a strong advantage.",
          "Strong command of IFRS, consolidation and statutory reporting across a multi-region, multi-licence operation.",
          "Experience with capital, prudential and safeguarding requirements for a regulated firm (for example a CASP, e-money institution, payment institution or investment firm).",
          "Treasury and liquidity management experience, ideally across both fiat and digital assets.",
          "Working knowledge of digital-asset accounting, custody and on-chain reconciliation, or the ability to learn it quickly.",
          "Credible in front of regulators, auditors and investors.",
          "Fit and proper: good repute, honesty and integrity, a clean professional record, and the time to commit to the role. You may be assessed by regulators as a member of management.",
          "Fluent English; German or Greek is an advantage.",
          "Hands-on and comfortable in a fast-moving start-up environment.",
        ],
      },
      {
        id: "nice-to-have",
        heading: "Nice to have",
        list: [
          "Experience preparing the financial sections of a MiCA CASP authorization or a comparable license application.",
          "Experience with cryptoasset regulatory regimes.",
          "Experience with fundraising and investor relations at a growth-stage company.",
        ],
      },
      {
        id: "what-we-offer",
        heading: "What we offer",
        list: [
          "A central role in building a regulated, multi-jurisdiction financial technology group.",
          "Direct access to the Board and the founders.",
          "A competitive package based on experience.",
          "An international team.",
        ],
      },
      HOW_TO_APPLY,
    ],
  },
];

/** The listing on /careers is in the live page's order: Senior Compliance Officer, Compliance Agent, CFO. */
export const jobBySlug = (slug: string) => JOBS.find((job) => job.slug === slug);
