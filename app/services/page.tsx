import { Calendar, Mail } from '@/components/icons';
import { Pricing } from '@/components/pricing';
import { ButtonLink, Container, PageHeader } from '@/components/ui';
import { pageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Contract work',
  description:
    'Contract and fractional work with Amirul Ikmal: AI agent and MCP integration, backend and security reviews, fractional backend lead, and MVP builds. Starting prices in MYR and USD.',
  path: '/services',
  // Kept out of search and the sitemap while the main goal is a full-time role. Revisit in January 2027.
  noindex: true,
});

const terms = [
  'Prices are starting points. After a 30-minute call I send a fixed quote and scope in writing.',
  'Fixed-scope work is split into milestones, and you pay per milestone.',
  'I work remotely from Malaysia and can overlap with US, Europe or Asia hours.',
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contract work"
        title="Work with me on a contract"
        description="I take on fixed-scope projects and fractional work alongside full-time roles. Four things I do well, each backed by work I have shipped."
      />
      <Container className="py-16 sm:py-20">
        <Pricing />

        <h2 className="mt-16 text-2xl font-semibold tracking-tight">How it works</h2>
        <ul className="mt-4 grid max-w-3xl list-disc gap-2 pl-5 text-muted">
          {terms.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={siteConfig.bookingUrl} external>
            <Calendar className="size-4" />
            Book a call
            <span className="sr-only"> (opens Calendly in a new tab)</span>
          </ButtonLink>
          <ButtonLink href={`mailto:${siteConfig.email}`} variant="secondary">
            <Mail className="size-4" />
            Email me
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}
