/**
 * Contract work offers on /services. Prices are set in MYR; USD is derived from `usdRate`.
 * Anchor: about RM250 an hour, RM2,000 a day, from a RM26k/month remote salary target with a ~1.5x
 * contract markup. Change the numbers here and every price on the page follows.
 */

export type Currency = 'MYR' | 'USD';

export interface Offer {
  title: string;
  description: string;
  /** Starting price in MYR. */
  fromMyr: number;
  /** Shown after the price, e.g. "per month". */
  unit: string;
  /** How long it usually takes. */
  term: string;
  /** Where the experience comes from. Must match lib/portfolioData.ts and lib/work.ts. */
  proof: string;
}

// open.er-api.com, updated 13 Dec 2026 08:02 MYT. Update both fields together.
export const usdRate = { myrPerUsd: 4.168, asOf: '13 Dec 2026' } as const;

export const offers: Offer[] = [
  {
    title: 'AI agent and MCP integration',
    description:
      'Connect LLM agents to your own system through MCP tools with validated JSON schemas and access checks, so they can look up and update real data.',
    fromMyr: 20_000,
    unit: 'fixed scope',
    term: '2 to 4 weeks',
    proof: '31 MCP tools on a Go MCP server at Vorto',
  },
  {
    title: 'Backend and security review',
    description:
      'A review of your API and services for access control, secret handling, logging and concurrency, ending in a written report with fixes in priority order.',
    fromMyr: 8_000,
    unit: 'fixed scope',
    term: '1 to 2 weeks',
    proof: 'About 80 access-control and hardening tickets across 9 services at Vorto',
  },
  {
    title: 'Fractional backend or AI lead',
    description: 'Two days a week on your team: architecture, code review, hands-on Go or Node work, and help hiring.',
    fromMyr: 14_000,
    unit: 'per month',
    term: 'Monthly, 2 days a week',
    proof: '9 years in production, Technical Co-Founder of Certava',
  },
  {
    title: 'MVP or product build',
    description:
      'From idea to a working product on Next.js with a Go or Node backend: data model, auth, billing, deployment and handover.',
    fromMyr: 35_000,
    unit: 'fixed scope',
    term: '6 to 10 weeks',
    proof: 'Built Certava, KatalogKu and Kirabaki',
  },
];

export const hourly = { fromMyr: 250, label: 'Short questions and ad-hoc help' } as const;

/** Formats a MYR amount in the chosen currency. USD is rounded to $5 under 1,000 and to $100 above. */
export function formatPrice(myr: number, currency: Currency): string {
  if (currency === 'MYR') return `RM ${myr.toLocaleString('en-US')}`;
  const usd = myr / usdRate.myrPerUsd;
  const step = usd < 1000 ? 5 : 100;
  return `USD ${(Math.round(usd / step) * step).toLocaleString('en-US')}`;
}
