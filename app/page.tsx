import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { FinalCta } from '@/components/cta';
import { ClientWorkCompact } from '@/components/client-work';
import { ExperienceTimeline } from '@/components/experience-timeline';
import { ArrowRight, Calendar, FileText } from '@/components/icons';
import { PostList } from '@/components/post-list';
import { Testimonials } from '@/components/testimonials';
import { ButtonLink, Card, Container, Section } from '@/components/ui';
import { WorkCard } from '@/components/work-card';
import { publishedPosts } from '@/content/writing/posts';
import { about, experience, services, vortoHighlights } from '@/lib/portfolioData';
import { rssAlternate } from '@/lib/seo';
import { siteConfig } from '@/lib/site';
import { caseStudies } from '@/lib/work';

export const metadata: Metadata = {
  title: { absolute: siteConfig.title },
  alternates: { canonical: '/', types: rssAlternate },
};

// Only numbers that can be traced to lib/portfolioData.ts (vortoHighlights, about) and lib/work.ts.
const proof = [
  { value: '31', label: 'MCP tools for LLM agents', detail: "On Vorto's Go MCP server, each with a validated schema" },
  {
    value: '60+',
    label: 'Security fixes merged',
    detail: 'Access-control and hardening work at Vorto (Oct to Dec 2026)',
  },
  { value: '162', label: 'Sellers on KatalogKu', detail: '726 orders and RM18k+ in completed sales (Nov 2026)' },
  { value: 'RM100k', label: 'Cradle Fund backing', detail: 'For Certava, where I lead engineering' },
];

export default function HomePage() {
  const [certava, kirabaki, katalogku] = caseStudies;
  return (
    <>
      <section aria-labelledby="hero-title" className="border-b border-border">
        <Container className="pt-20 pb-16 sm:pt-28 sm:pb-24">
          <div className="flex flex-wrap items-center gap-4">
            <Image
              src="/images/me.jpg"
              alt="Amirul Ikmal"
              width={56}
              height={56}
              priority
              className="size-14 rounded-full border border-border object-cover"
            />
            <Link
              href="/contact"
              className="inline-flex min-h-9 items-center gap-2 rounded-full border border-border bg-surface px-3 text-sm text-muted transition-colors hover:text-fg"
            >
              <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
              Open to senior roles · remote or relocation
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
          <h1
            id="hero-title"
            className="mt-6 max-w-3xl text-[2.5rem] leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl"
          >
            I build Go backends and the AI agents that run on them.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-pretty text-muted sm:text-xl">
            I&apos;m Amirul, a senior full-stack and AI engineer in Malaysia with 9 years in production. At{' '}
            <strong className="font-medium text-fg">Vorto</strong> I built 31 MCP tools that let LLM agents work on a US
            logistics platform. I co-founded <strong className="font-medium text-fg">Certava</strong>, backed by about
            RM100k from Cradle Fund, and built <strong className="font-medium text-fg">KatalogKu</strong>, used by 162
            sellers.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/work">
              See my work
              <ArrowRight className="size-4" />
            </ButtonLink>
            <ButtonLink href={siteConfig.bookingUrl} external variant="secondary">
              <Calendar className="size-4" />
              Book a call
              <span className="sr-only"> (opens Calendly in a new tab)</span>
            </ButtonLink>
            <ButtonLink href={siteConfig.resumePdf.href} external variant="ghost">
              <FileText className="size-4" />
              Download CV (PDF)
              <span className="sr-only"> (opens in a new tab)</span>
            </ButtonLink>
          </div>
          <p className="mt-8 max-w-2xl text-sm text-pretty text-muted">
            Based in {about.location}. {about.availability}: {about.seeking}
          </p>
          <p className="mt-2 max-w-2xl text-sm text-pretty text-muted">{about.founderNote}</p>
        </Container>
      </section>

      <section aria-label="In numbers" className="border-b border-border">
        <Container className="py-10">
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {proof.map((item) => (
              <div key={item.label} className="flex flex-col bg-bg p-5 sm:p-6">
                <dt className="order-2 mt-1 text-sm font-medium">{item.label}</dt>
                <dd className="order-1 text-3xl font-semibold tracking-tight text-accent sm:text-4xl">{item.value}</dd>
                <dd className="order-3 mt-1 text-sm text-muted">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Section
        id="vorto"
        eyebrow="At Vorto"
        title="Backend and AI work for a logistics platform"
        description="Go and PostgreSQL backend for a US trucking and logistics platform, June 2024 to December 2026."
        action={
          <Link
            href="/work/vorto"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            Read the case study <ArrowRight className="size-4" />
          </Link>
        }
      >
        <ul className="grid gap-5 sm:grid-cols-2">
          {vortoHighlights.map((h) => (
            <li key={h.title} className="reveal">
              <Card className="h-full">
                <h3 className="text-xl font-semibold tracking-tight">{h.title}</h3>
                <p className="mt-2 text-pretty text-muted">{h.description}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="work"
        eyebrow="Work"
        title="What I am building"
        className="border-t border-border"
        description="Certava is the company I co-founded. Kirabaki and KatalogKu are my products for small sellers in Malaysia."
        action={
          <Link
            href="/work"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            All work <ArrowRight className="size-4" />
          </Link>
        }
      >
        {certava && kirabaki && katalogku && (
          <div className="grid gap-5 md:grid-cols-3 md:grid-rows-2">
            <WorkCard study={certava} size="lg" />
            <WorkCard study={kirabaki} />
            <WorkCard study={katalogku} />
          </div>
        )}
      </Section>

      <Section
        id="services"
        eyebrow="What I do"
        title="Where I'm strongest"
        className="border-t border-border"
        action={
          <Link
            href="/services"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            Contract work and pricing <ArrowRight className="size-4" />
          </Link>
        }
      >
        <ul className="grid gap-5 sm:grid-cols-2">
          {services.map((s) => (
            <li key={s.title} className="reveal">
              <Card className="h-full">
                <h3 className="text-xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-pretty text-muted">{s.description}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="experience"
        eyebrow="Experience"
        title="Recent roles"
        className="border-t border-border"
        action={
          <Link
            href="/about#experience"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            Full history <ArrowRight className="size-4" />
          </Link>
        }
      >
        <div className="max-w-3xl">
          <ExperienceTimeline items={experience.slice(0, 4)} showBullets={false} />
        </div>
      </Section>

      <Section
        id="client-work"
        eyebrow="Before Vorto"
        title="Earlier client work"
        description="Systems I built with previous employers for government agencies in Malaysia and Myanmar, and for a corporate travel client."
        className="border-t border-border"
        action={
          <Link
            href="/work#client-work"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            Project details <ArrowRight className="size-4" />
          </Link>
        }
      >
        <ClientWorkCompact />
      </Section>

      {publishedPosts.length > 0 && (
        <Section
          id="writing"
          eyebrow="Writing"
          title="Latest posts"
          className="border-t border-border"
          action={
            <Link
              href="/writing"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent hover:underline"
            >
              All posts <ArrowRight className="size-4" />
            </Link>
          }
        >
          <PostList posts={publishedPosts.slice(0, 3)} />
        </Section>
      )}

      <Testimonials />

      <FinalCta />
    </>
  );
}
