/**
 * Flagship case studies. Only publish facts. Anything unknown stays out of the data (and out of the
 * page) and is tracked as a `TODO(owner)` comment instead. Empty arrays hide their section.
 */

export type WorkSlug = 'certava' | 'kirabaki' | 'katalogku' | 'vorto';

export interface ArchNode {
  label: string;
  detail?: string;
}

export interface Decision {
  choice: string;
  tradeoff: string;
}

export interface CaseStudy {
  slug: WorkSlug;
  name: string;
  /** Public product site. Left out for employer work, which has no page of its own to link to. */
  url?: string;
  /** Short plain description, shown under the name. */
  tagline: string;
  /** One or two sentences on what the product does for its users. */
  outcome: string;
  summary: string;
  role: string;
  timeline?: string;
  status: string;
  category: string;
  /** schema.org SoftwareApplication applicationCategory */
  appCategory: string;
  stack: string[];
  problem: string[];
  constraints: string[];
  myRole: string[];
  approach: string[];
  architecture: ArchNode[];
  decisions: Decision[];
  /** Real, verifiable metrics only. */
  results: { label: string; value: string }[];
  /** One sourced sentence for cards, the resume and llms.txt. Omit when there is nothing verified. */
  impact?: string;
  next: string[];
  /** Left out for employer work: internal screens are not published. */
  screenshot?: {
    src: string;
    alt: string;
    caption: string;
    /** Card crop. Centered heroes should use `center`. */ focus?: 'left' | 'center';
  };
  audience: string;
  language: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'certava',
    name: 'Certava',
    url: 'https://certava.ai',
    tagline: "Shows what's missing before the audit",
    outcome:
      "Certava reads your procedures and records against their requirements, and shows what's missing before the audit. It supports ISO 9001:2015, ISO 14001:2015 and ISO 45001:2018.",
    summary:
      'Certava is an ISO intelligence platform. It reads the procedures and records a team already has, shows what is missing before the audit, and supports ISO 9001:2015, ISO 14001:2015 and ISO 45001:2018. Secured about RM100k in Cradle Fund funding.',
    role: 'Technical Co-Founder',
    timeline: '2025 to now',
    status: 'Live',
    category: 'B2B SaaS',
    appCategory: 'BusinessApplication',
    stack: [
      'Next.js 15',
      'React 19',
      'TypeScript',
      'MongoDB (Mongoose)',
      'Gemini',
      'OpenAI',
      'Stripe',
      'Radix UI',
      'Tailwind CSS',
    ],
    problem: [
      'A tracker can say complete while the auditor would not. A file on record is not the same as proof.',
      'The gap often turns up in the week of the audit, when there is no time to find the record or reassign the work.',
    ],
    constraints: [
      'A quote is shown only when it comes from the uploaded document word for word.',
      'Review and approval are two different people, and each step keeps a name and a date.',
      'It is a B2B product, so subscriptions and billing had to work on day one.',
    ],
    myRole: [
      'I am the technical co-founder. I work across the whole product: the data model, the AI workflows, the reports and billing.',
      'I designed the pipelines that do the gap analysis, draft SOPs and fill the risk register.',
    ],
    approach: [
      'Upload the procedure and the records behind it. Certava takes PDF, DOCX, XLSX, CSV or TXT as they are today.',
      'It shows what those documents prove and what is missing. Each gap names its clause and quotes the document word for word.',
      'Each gap goes to its owner, with the record that would close it.',
      'A reviewer and a different approver sign off. Each step is recorded with a name and a date.',
    ],
    architecture: [
      { label: 'Browser', detail: 'Next.js 15, React 19, Radix UI' },
      { label: 'App and API routes', detail: 'TypeScript, auth, workflow steps' },
      { label: 'Document parsing', detail: 'Uploaded policies and evidence' },
      { label: 'LLM calls', detail: 'Gemini and OpenAI: read records against the clauses' },
      { label: 'MongoDB', detail: 'Organisations, assessments, risks' },
      { label: 'Output', detail: 'Gaps, evidence and approvals in the workspace. Stripe billing' },
    ],
    // TODO(owner): confirm these read as your actual reasoning.
    decisions: [
      {
        choice: 'Two model providers, Gemini and OpenAI, instead of one.',
        tradeoff: 'More prompts and integrations to maintain, but no lock-in to a single vendor.',
      },
      {
        choice: 'Real PDF and DOCX files instead of only screens in the app.',
        tradeoff: 'Formatting takes extra work, but the output fits how ISO teams already share documents.',
      },
      {
        choice: 'MongoDB for assessments and generated content.',
        tradeoff: 'Flexible for different standards and AI output. Cross-assessment reporting needs more care.',
      },
    ],
    // Cradle Fund figure is approved for public use. Do not add the "65% less time" marketing number.
    // TODO(owner): other results (customers, reports generated) are still unknown.
    impact: 'Secured about RM100k in Cradle Fund funding.',
    results: [{ value: 'About RM100k', label: 'Cradle Fund funding' }],
    // TODO(owner): add what is next for Certava.
    next: [],
    screenshot: {
      src: '/work/certava.webp',
      alt: 'Certava landing page. The headline reads "Your tracker says complete, but your auditor may not." An Evidence Locker shows a supplier certificate and a gap: the certificate does not cover the parts you buy.',
      caption: 'certava.ai, December 2026.',
      focus: 'center',
    },
    audience: 'Quality, compliance and risk teams',
    language: 'en',
  },
  {
    slug: 'kirabaki',
    name: 'Kirabaki',
    url: 'https://kirabaki.my',
    tagline: 'Bookkeeping bot on WhatsApp, in Malay',
    outcome:
      'Small sellers record their sales and expenses by sending Kirabaki a WhatsApp message in Malay, like “masuk 120 kopi”. It saves the record and works out the day’s profit.',
    summary:
      'Kirabaki is a WhatsApp bot that does simple bookkeeping in Malay for small sellers in Malaysia. Sellers type a message, snap a receipt or send a voice note, and an LLM turns it into a sale or expense record. It is in a pilot with KatalogKu sellers.',
    role: 'Solo builder',
    // Owner, 13 Dec 2026: solo build over about two months, no paying users yet.
    // TODO(owner): add which LLM/provider does the parsing and where records are stored.
    timeline: '2026 to now',
    status: 'Pilot with KatalogKu sellers, no paying users yet',
    category: 'WhatsApp bot',
    appCategory: 'FinanceApplication',
    stack: ['WhatsApp', 'LLM'],
    problem: [
      'Plenty of small sellers in Malaysia run the whole business from WhatsApp. Sales get written in a notebook, or not at all, so they don’t know their profit for the day.',
      'Accounting apps mean installing something new, filling in forms, and usually reading English.',
    ],
    constraints: [
      'It has to work inside WhatsApp, where sellers already spend the day.',
      'It has to understand everyday Malay, not form fields.',
      'Sellers should not need to install an app or create an account somewhere else.',
    ],
    myRole: ['I built Kirabaki on my own, over about two months.'],
    approach: [
      'A seller sends Kirabaki a message such as “masuk 120 kopi”.',
      'An LLM reads the message and works out the item and amount. Kirabaki saves it as a sale and confirms with a tick in the chat.',
      'Receipt photos and voice notes go through the same parsing. Sellers can ask for the day’s profit at any time.',
    ],
    architecture: [
      { label: 'Seller on WhatsApp', detail: 'Text, receipt photo or voice note, in Malay' },
      { label: 'LLM parsing', detail: 'Turns the message, photo or voice note into a record' },
      { label: 'Kirabaki bot', detail: 'Saves the sale or expense' },
      { label: 'Reply in WhatsApp', detail: 'Confirmation and today’s profit' },
    ],
    decisions: [
      {
        choice: 'WhatsApp is the only interface. There is no separate app.',
        tradeoff:
          'Nothing new for sellers to learn, but the product has to live within WhatsApp’s rules and message formats.',
      },
      {
        choice: 'Malay first.',
        tradeoff: 'It fits the people it is for. The market is smaller than an English-first product.',
      },
    ],
    // No verified user or usage counts yet. Do not invent them. The pilot is with KatalogKu sellers.
    impact: 'In a pilot with KatalogKu sellers.',
    results: [],
    // TODO(owner): add roadmap.
    next: [],
    screenshot: {
      src: '/work/kirabaki.jpg',
      alt: 'Kirabaki landing page in Malay. A WhatsApp chat shows a seller sending “masuk 120 kopi” and a card recording a RM120 sale.',
      caption: 'kirabaki.my, November 2026.',
    },
    audience: 'Small sellers in Malaysia',
    language: 'ms',
  },
  {
    slug: 'katalogku',
    name: 'KatalogKu',
    url: 'https://katalogku.my',
    tagline: 'Free online catalog with WhatsApp ordering',
    outcome:
      'Sellers put their products on one free link, like katalogku.my/kedai-anda. Customers pick items and send the order straight to the seller on WhatsApp.',
    summary:
      'KatalogKu is a free product catalog for small sellers in Malaysia. Each seller gets a shareable link for WhatsApp, Instagram and Facebook. Customers browse products and prices, then order over WhatsApp. Used by 162 Malaysian sellers with 1,500+ products; 726 orders and RM18k+ in sales so far (Nov 2026).',
    role: 'Solo builder',
    timeline: '2025 to now',
    status: 'Live',
    category: 'Online catalog',
    appCategory: 'BusinessApplication',
    stack: ['Next.js 16', 'TypeScript', 'MongoDB', 'Tailwind CSS', 'Framer Motion', 'Cloudflare R2', 'Vercel'],
    problem: [
      'Small sellers post product photos and price lists across WhatsApp, Instagram and Facebook.',
      'Customers have to ask for prices one by one, and orders get lost in long chats.',
    ],
    constraints: [
      'It is free for sellers: no monthly fee and no commission, so running costs have to stay low.',
      'Orders go to WhatsApp, because that is where sellers already close sales.',
      'Most sellers and buyers are on their phones.',
    ],
    myRole: [
      'I built KatalogKu on my own. It is my longest-running product with real users.',
      'That covers the seller dashboard, the public catalog pages, the cart and WhatsApp ordering, image uploads and the daily email reports.',
    ],
    approach: [
      'Every seller gets a catalog at katalogku.my/<shop> and a QR code for printing or sharing offline.',
      'Customers add items to a cart and send the order to the seller on WhatsApp. They don’t need an account.',
      'Sellers log in to a dashboard (JWT auth) to manage products. Photos go to Cloudflare R2, and sellers get a daily email report.',
      'It runs on Next.js 16 on Vercel, with MongoDB for data.',
    ],
    architecture: [
      { label: 'Customer', detail: 'Opens katalogku.my/<shop> or scans the QR code' },
      { label: 'Next.js 16 on Vercel', detail: 'Catalog pages, cart, seller dashboard' },
      { label: 'MongoDB', detail: 'Shops, products, orders' },
      { label: 'Cloudflare R2', detail: 'Product photos' },
      { label: 'WhatsApp', detail: 'Order message to the seller' },
      { label: 'Email', detail: 'Daily report to the seller' },
    ],
    decisions: [
      {
        choice: 'Send the order to WhatsApp instead of building a checkout.',
        tradeoff:
          'Matches how sellers already close sales and keeps it free. There is no payment or order tracking on the platform.',
      },
      {
        choice: 'Cloudflare R2 for product photos.',
        tradeoff:
          'Cheap storage and egress for an image-heavy free product, at the cost of one more provider next to Vercel.',
      },
      {
        choice: 'One public link per seller, plus a QR code.',
        tradeoff: 'Easy to share anywhere, but sellers have to promote their own link.',
      },
    ],
    // Counts from the live KatalogKu homepage database, 13 Nov 2026. "RM18k+" is completed sales.
    // TODO(owner): add a roadmap.
    impact: 'Used by 162 Malaysian sellers with 1,500+ products; 726 orders and RM18k+ in sales so far (Nov 2026).',
    results: [
      { value: '162', label: 'Registered sellers' },
      { value: '1,500+', label: 'Products listed' },
      { value: '726', label: 'Orders placed' },
      { value: 'RM18k+', label: 'Completed sales, Nov 2026' },
    ],
    next: [],
    screenshot: {
      src: '/work/katalogku.jpg',
      alt: 'KatalogKu landing page in Malay: “Semua produk. Satu link. Pesan terus ke WhatsApp.” next to an illustrated market street and a sample shop catalog.',
      caption: 'katalogku.my, November 2026.',
    },
    audience: 'Small sellers in Malaysia',
    language: 'ms',
  },
  {
    // Employer work. Every fact comes from the Dec 2026 resume. No internal names, screens or customer data.
    // Kept last so the home page's [certava, kirabaki, katalogku] order is unchanged.
    slug: 'vorto',
    name: 'Vorto',
    tagline: 'Go backend and MCP tools for a logistics platform',
    outcome:
      'I worked on the Go and PostgreSQL backend of a US trucking and logistics platform, and built the MCP tools that let LLM agents look up and update its data.',
    summary:
      'Backend and AI work at Vorto, a Denver-based logistics company, from June 2024 to December 2026: a scheduled auto-dispatch job, the carrier KPI service, 31 tools on a Go MCP server for LLM agents, fraud checks and security hardening.',
    role: 'Software Engineer',
    timeline: 'Jun 2024 to Dec 2026',
    status: 'Employer work, shown as patterns',
    category: 'Logistics platform',
    appCategory: 'BusinessApplication',
    stack: ['Go', 'PostgreSQL', 'Model Context Protocol (MCP)', 'Angular', 'Java', 'NetSuite'],
    problem: [
      'Dispatchers placed preload orders with drivers by hand before each shift.',
      'The platform serves drivers, dispatchers, carriers, operations and billing teams, and LLM agents needed a safe way to work on its real data: loads, stops, facilities, driver shifts and invoicing.',
    ],
    constraints: [
      'Dispatch has hard rules, such as hours of service, trailer type, driver experience and hitch region. A wrong assignment reaches a real driver.',
      'An agent that can update data must not be able to send a malformed or out-of-scope change.',
    ],
    myRole: [
      'Software engineer on a remote team, working US hours from Malaysia. We reviewed each other’s code as peers.',
      'I built the auto-dispatch job, 19 of the 20 public metrics in the carrier KPI service, 31 tools on the Go MCP server and 3 fraud checks in the load-audit service. From October to December 2026 I worked on about 80 access-control and hardening tickets across 9 services, with 60+ merged.',
    ],
    approach: [
      'Auto-dispatch is a scheduled job that runs every few minutes across all regions. It checks 10 rules for each order: the driver is not paused or banned, has a shift tomorrow, matches the hitch region, has hours of service left, can cover mine travel time plus a buffer, and has the right trailer type and experience, and the site has storage room and an available PO. Orders that cannot be placed are cancelled automatically, with history and ban tables behind it.',
      'Each MCP tool has a validated JSON schema, so an LLM agent can look up and update loads, stops, facilities, driver shifts and invoicing. The 31 tools cover logistics, dispatch, TMS, maintenance, NetSuite, auto-dispatch and utilities.',
      'The carrier KPI service reports revenue, missed revenue, on-time performance, turn rate and rejected loads to the carrier dashboard.',
      'The fraud checks flag duplicate site-visit timestamps, loads with no OCR result on the bill-of-lading image, and drivers with too many recent completed loads.',
    ],
    architecture: [
      { label: 'LLM agent', detail: 'Asks to look up or update data' },
      { label: 'Go MCP server', detail: '31 tools, each with a validated JSON schema' },
      { label: 'Go backend services', detail: 'Dispatch, KPI, load audit, invoicing' },
      { label: 'PostgreSQL', detail: 'Loads, stops, shifts, history' },
    ],
    // TODO(owner): confirm these read as your actual reasoning.
    decisions: [
      {
        choice: 'A validated JSON schema on every MCP tool.',
        tradeoff: 'More work per tool, but a malformed agent call is rejected before it reaches the data.',
      },
      {
        choice: 'Auto-dispatch runs every few minutes behind a Redis lock, so only one instance starts a run.',
        tradeoff: 'An order can wait a few minutes for the next run, but instances do not start competing runs.',
      },
      {
        choice: 'Orders that cannot be placed are cancelled automatically and recorded.',
        tradeoff: 'Some orders go back to a dispatcher, but each decision has a history row behind it.',
      },
    ],
    impact: 'Dispatchers no longer place preload orders by hand.',
    results: [
      { value: '31', label: 'MCP tools for LLM agents' },
      { value: '10', label: 'Rules checked per dispatch' },
      { value: '19 of 20', label: 'Carrier KPI metrics built' },
      { value: '60+', label: 'Hardening tickets merged' },
    ],
    next: [],
    audience: 'Drivers, dispatchers, carriers, operations and billing teams',
    language: 'en',
  },
];

/** Own products: the case studies that have a public site. */
export const products = caseStudies.filter((c): c is CaseStudy & { url: string } => c.url !== undefined);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
