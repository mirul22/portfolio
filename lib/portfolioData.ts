/**
 * Single source of truth for Amirul Ikmal's portfolio content (originally sourced from LinkedIn).
 * Keep every entry factual. Anything not yet confirmed is marked `TODO(owner)`.
 */

export interface ExperienceItem {
  title: string;
  company: string;
  companyUrl?: string;
  place?: string;
  date: string;
  type?: string;
  bullets?: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  date: string;
  grade?: string;
  activities?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Service {
  title: string;
  description: string;
}

export interface SideProject {
  title: string;
  description: string;
  technologies: string[];
  href: string;
  year?: string;
}

export const about = {
  name: 'Amirul Ikmal',
  location: 'Malaysia',
  availability: 'Open to new opportunities',
  // Shown with availability on the home page, contact page, resume and call-to-action.
  seeking:
    'Senior full-stack, backend or applied AI engineering roles. Remote, Malaysia, or relocating to Singapore, the Netherlands, Germany, the UK or Ireland with visa sponsorship. Available immediately (last day at Vorto: 7 December 2026).',
  // Answers the "will he leave to run his company?" question up front. Confirmed by owner, 13 Dec 2026.
  founderNote:
    'Certava is a part-time role, 8 to 12 hours a week outside work hours. I am looking for a full-time team to build with.',
  bio: [
    "Full-stack and AI engineer in Malaysia with 9 years of shipping production systems, now focused on Go backends and the AI agents that run on them. At Vorto, until 7 December 2026, I worked on the Go backend of a trucking and logistics platform and built 31 MCP tools that let LLM agents act on it. I co-founded Certava, an AI tool that shows companies how close they are to ISO 9001, 14001 and 45001, backed by about RM100k from Cradle Fund. On my own I built KatalogKu, a WhatsApp ordering catalog used by 162 sellers with RM18k+ in sales, and Kirabaki, a Malay WhatsApp bot that turns texts, receipt photos and voice notes into bookkeeping. Before that I spent years on government and enterprise systems, from SKMM's online exams to a passport and visa system used at 7 Myanmar embassies, and I have led a team of 3 to 6 developers and reviewed code for 2 to 4 more. Available immediately.",
    "Today I am Technical Co-Founder of Certava, an ISO intelligence platform. At Vorto, from June 2024 to December 2026, I built a scheduled auto-dispatch job, the carrier KPI service and 31 tools on the company's Go MCP server, and worked on about 80 access-control and hardening tickets across 9 services, with 60+ merged. My role was affected by a restructuring in December 2026.",
    'Outside of that I build two products for small sellers in Malaysia who already do business on WhatsApp. Kirabaki is a WhatsApp bot in a pilot with KatalogKu sellers. An LLM turns Malay messages, receipt photos and voice notes into sales entries. KatalogKu is a free product catalog used by 162 Malaysian sellers, with 1,500+ products, 726 orders and RM18k+ in completed sales so far (Nov 2026).',
    'Most of my work is in Go, TypeScript and PHP. The AI work is the MCP tools at Vorto, the Certava clause mapping and gap reports, and Kirabaki parsing sales from WhatsApp. I care about reliability and getting the data right.',
  ],
};

// Vorto employer work, described as patterns only. Every number comes from the Dec 2026 resume.
export const vortoHighlights: Service[] = [
  {
    title: 'MCP tools for LLM agents',
    description:
      "Built 31 tools on the company's Go MCP server, each with a validated JSON schema, so LLM agents can look up and update loads, stops, facilities, driver shifts and invoicing.",
  },
  {
    title: 'Auto-dispatch that replaced manual work',
    description:
      'A scheduled job that runs every few minutes across all regions, with a Redis lock so only one instance starts a run. It checks 10 rules, from hours of service to trailer type, and assigns preload orders to drivers before their next shift.',
  },
  {
    title: 'Carrier KPI service',
    description:
      'Built 19 of its 20 public metrics, such as revenue, missed revenue, on-time performance and turn rate, plus the endpoints behind the carrier dashboard.',
  },
  {
    title: 'Security hardening across 9 services',
    description:
      'Worked on about 80 access-control and hardening tickets from October to December 2026, with 60+ merged: ownership checks on routes, secret handling, log redaction, request limits and concurrency fixes.',
  },
];

export const services: Service[] = [
  {
    title: 'Go backends and APIs',
    description:
      'Services, scheduled jobs, webhooks and integrations in Go, Node.js or PHP and Laravel, on PostgreSQL. Built for real operations: dispatch, billing and reporting.',
  },
  {
    title: 'AI agents and MCP tools',
    description:
      'MCP tools with validated schemas that let LLM agents look up and update real business data, not just chat about it.',
  },
  {
    title: 'LLM products',
    description:
      'Certava uses Gemini and OpenAI to map uploaded policies to ISO clauses and write gap reports. Kirabaki uses an LLM to turn Malay WhatsApp messages, receipt photos and voice notes into sales entries.',
  },
  {
    title: 'Full-stack product engineering',
    description:
      'Next.js and React on the front, Go or Node on the back. I own the parts around it too: auth, Stripe billing, email reports and deployment.',
  },
];

/** Older or niche offerings, shown on /about rather than the home page. */
export const otherServices: Service[] = [
  {
    title: 'Custom websites & web apps',
    description: 'Landing pages and full web apps in React, Next.js and Go.',
  },
  {
    title: 'Scripting & automation',
    description: 'Scripts, integrations, data pipelines and CLI tools for repetitive work.',
  },
];

export const experience: ExperienceItem[] = [
  {
    title: 'Technical Co-Founder',
    company: 'Certava',
    companyUrl: 'https://certava.ai',
    // Confirmed by owner on 13 Dec 2026 (first Certava commits are from Aug 2025).
    date: '2025 – Present',
    type: 'Part-time',
    bullets: [
      'Co-founded an ISO compliance and gap analysis platform. I handle the engineering. Secured about RM100k in Cradle Fund funding. Early stage and in go-to-market; I work on it 8 to 12 hours a week.',
      'Built Gemini and OpenAI workflows that map uploaded policies to ISO clauses, draft SOPs and risk register entries, and export PDF and DOCX reports. Stripe handles billing.',
    ],
  },
  {
    // Left on 7 December 2026. Owner's wording (13 Dec 2026): "My role was affected by a restructuring." Use only that.
    title: 'Software Engineer',
    company: 'Vorto',
    place: 'Denver, Colorado, United States · Remote',
    date: 'Jun 2024 – Dec 2026',
    type: 'Full-time',
    bullets: [
      'Worked on the Go and PostgreSQL backend of a trucking and logistics platform used by drivers, dispatchers, carriers, operations and billing teams.',
      "Built Vorto's auto-dispatch job (Go, PostgreSQL, Redis): every few minutes it checks 10 assignment rules in each region and assigns preload orders to drivers before their next shift. A Redis lock lets only one instance start a run.",
      "Created 31 tools on the company's Go MCP server, each with a validated JSON schema, so LLM agents can look up and update loads, stops, facilities, driver shifts and invoicing.",
      'Built the carrier KPI service (19 of its 20 public metrics) and the endpoints behind the carrier dashboard.',
      'Worked on about 80 access-control and hardening tickets across 9 services, with 60+ merged (October to December 2026).',
      'Worked US hours from Malaysia on a remote team that reviewed each other’s code as peers.',
    ],
  },
  {
    // TODO(owner): soskod.com currently answers 403 / redirect loop to crawlers; add companyUrl back once it serves a page.
    title: 'Business Owner',
    company: 'Soskod Solution',
    place: 'Kuala Lumpur, Malaysia',
    date: 'Jan 2022 – Present',
    type: 'Part-time',
    bullets: ['Part-time consulting business. I build web and mobile apps for clients in Go, React and Node.js.'],
  },
  {
    title: 'Senior Software Developer',
    company: 'C Speed Network Technology Sdn Bhd',
    place: 'Kuala Lumpur, Malaysia · Hybrid',
    date: 'Jan 2023 – May 2024',
    type: 'Full-time',
    // From the Dec 2026 resume.
    bullets: [
      'Developed a procurement system for Majlis Perbandaran Sepang (MP Sepang), a Malaysian local authority.',
      'Built and maintained a point-of-sale system integrated with a mobile app and POS APIs, plus a digital e-menu.',
      'Built a health-assessment system that evaluates user risk and keeps statistical records, with third-party API integrations.',
      'Reviewed code for and guided 2 to 4 developers on the team.',
    ],
  },
  {
    title: 'Programmer',
    company: 'Akal Aspirasi Sdn Bhd',
    place: 'Greater Kuala Lumpur',
    date: 'Aug 2019 – Jan 2023',
    type: 'Full-time',
    bullets: [
      'Built Portal Kempen Tabung Pahlawan 2019, a campaign portal with online payment through MPAY and a CMS (ASP.NET, C#).',
      'Built the veteran information update portal (Portal Pengemaskinian Maklumat Veteran), with user and role-scoped access (ASP.NET, C#).',
      'Built Usahawan JHEV, an e-marketplace portal plus Android and iOS apps (PHP Laravel, Java, Swift).',
      'Led a team of 3 to 6 building MyCraftShoppe, an e-marketplace portal and mobile app (PHP Laravel, React Native).',
      'Worked on the VIBES 2.0 rebuild at JHEV, a web portal and mobile app (C#, ASP.NET).',
    ],
  },
  {
    title: 'Software Engineer',
    company: 'Dharihaz Technologies Sdn Bhd',
    place: 'Shah Alam, Selangor',
    date: 'Dec 2018 – Jul 2019',
    type: 'Full-time',
    // No project-level detail in the repo for this role. Leave the bullets off rather than write a generic line.
  },
  {
    title: 'Analyst Programmer',
    company: 'EQ Soft Sdn. Bhd',
    place: 'Petaling Jaya',
    date: 'Jun 2018 – Nov 2018',
    type: 'Full-time',
    // No project-level detail in the repo for this role. Leave the bullets off rather than write a generic line.
  },
  {
    title: 'System Programmer',
    company: 'NRM Technology Sdn Bhd',
    place: 'Shah Alam',
    date: 'May 2017 – May 2018',
    type: 'Full-time',
    bullets: ['Application and hardware maintenance with JHEV for the Veteran Integrated Benefits (VIBES) system.'],
  },
];

export const sideProjects: SideProject[] = [
  {
    // TODO(owner): confirm your role on FounderWorkflow and update the description to match the live site.
    title: 'FounderWorkflow',
    description: 'A workflow tool for founders and small teams to organise tasks, roles and processes.',
    technologies: ['Next.js', 'React', 'TypeScript'],
    href: 'https://founderworkflow.com',
  },
  {
    title: 'amirulikmal.com',
    description: 'This site. Static Next.js App Router pages, generated OG images, JSON-LD and llms.txt.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'MDX'],
    href: 'https://github.com/mirul22/portfolio',
    year: '2026',
  },
];

export const education: EducationItem[] = [
  {
    school: 'Asia e University',
    degree: 'Bachelor of Information & Communication Technology (Hons) in Software Engineering',
    date: 'Oct 2019 – Oct 2022',
    grade: '3.65',
  },
  {
    school: 'Universiti Teknologi MARA',
    degree: 'Diploma in Computer Science',
    date: '2014 – 2017',
    activities: 'Represented the Department of Computer Science in a football tournament (Unikop 2015).',
  },
];

export const certifications: CertificationItem[] = [
  {
    title: 'Build Wireframes and Low-Fidelity Prototypes',
    issuer: 'Google',
    date: 'Dec 2021',
    credentialId: 'ZC8E8WUQRLHF',
  },
  {
    title: 'Start the UX Design Process: Empathize, Define, and Ideate',
    issuer: 'Google',
    date: 'Dec 2021',
    credentialId: 'QFWF4M2Z28RZ',
  },
  {
    title: 'Foundations of User Experience (UX) Design',
    issuer: 'Google',
    date: 'Nov 2021',
    credentialId: '8B8FTHR5MVYK',
  },
  { title: 'Mastering React', issuer: 'Code With Mosh', date: 'Feb 2019', credentialId: 'cert_bzq60519' },
];

// Ordered by what I lead with. Only list things I have used in real work (see lib/work.ts and content/client-work.ts).
export const skillGroups: SkillGroup[] = [
  {
    title: 'AI and LLM products',
    items: [
      'Gemini and OpenAI clause mapping and gap reports (Certava)',
      'LLM parsing of Malay WhatsApp messages, receipt photos and voice notes into sales entries (Kirabaki)',
      '31 MCP tools for LLM agents on a Go MCP server (Vorto)',
      // From the strata-ops-copilot repo: pgvector retrieval, cited answers, 25-question eval set.
      'RAG with pgvector, cited answers and a 25-question eval set (Strata Ops Copilot, personal project)',
    ],
  },
  {
    title: 'Product engineering',
    items: [
      'Go',
      'TypeScript',
      'Node.js',
      'Next.js and React',
      'PHP and Laravel',
      'C# and ASP.NET',
      'Java',
      // Owner, 18 Dec 2026: Python for scripts and tools only, no production Python.
      'Python (scripting and tooling)',
      'Mobile: React Native, Swift, Java (Android)',
    ],
  },
  {
    title: 'Platform and data',
    items: ['Cloudflare R2', 'Vercel', 'PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB', 'Stripe', 'CI/CD'],
  },
];
