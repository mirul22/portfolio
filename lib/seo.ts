import type { Metadata } from 'next';

import { publishedPosts } from '@/content/writing/posts';

import { absoluteUrl, siteConfig } from './site';
import type { CaseStudy } from './work';

export const rssAlternate =
  publishedPosts.length > 0
    ? { 'application/rss+xml': [{ url: '/writing/rss.xml', title: `${siteConfig.name}: writing` }] }
    : undefined;

export function pageMetadata({
  title,
  description,
  path,
  type = 'website',
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article' | 'profile';
  noindex?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path, types: rssAlternate },
    openGraph: {
      type,
      url: path,
      title,
      description,
      siteName: siteConfig.name,
      locale: 'en_MY',
    },
    twitter: { card: 'summary_large_image', title, description },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

const personId = `${siteConfig.url}/#person`;
const websiteId = `${siteConfig.url}/#website`;
const certavaId = 'https://certava.ai/#organization';

export function personJsonLd() {
  return {
    '@type': 'Person',
    '@id': personId,
    name: siteConfig.name,
    alternateName: siteConfig.legalName,
    url: siteConfig.url,
    image: absoluteUrl('/images/me.jpg'),
    email: `mailto:${siteConfig.email}`,
    jobTitle: ['Senior Full-Stack and AI Engineer', 'Technical Co-Founder'],
    description:
      'Full-stack and AI engineer in Malaysia who builds Go backends and the AI agents that run on them. Technical Co-Founder of Certava, an ISO intelligence platform (about RM100k in Cradle Fund funding). Builds Kirabaki, a WhatsApp bookkeeping bot in a pilot with KatalogKu sellers, and KatalogKu, used by 162 Malaysian sellers as of Nov 2026. At Vorto (June 2024 to December 2026), worked on the Go backend of a logistics platform and built 31 MCP tools for LLM agents. Before that, systems for SKMM, JHEV, MARA, Kraftangan and the Myanmar passport and visa system. Open to senior and lead engineering roles.',
    address: { '@type': 'PostalAddress', addressCountry: 'MY' },
    worksFor: [{ '@type': 'Organization', '@id': certavaId, name: 'Certava', url: 'https://certava.ai' }],
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Asia e University' },
      { '@type': 'CollegeOrUniversity', name: 'Universiti Teknologi MARA' },
    ],
    // Only things backed by work on this site or in public repos.
    knowsAbout: [
      'Go (Golang)',
      'Model Context Protocol (MCP)',
      'AI agents',
      'LLM integration (Gemini, OpenAI)',
      'Retrieval-augmented generation (RAG) with pgvector',
      'LLM evaluation sets',
      'Backend engineering',
      'Full-stack engineering',
      'PostgreSQL',
      'Node.js',
      'TypeScript',
      'React',
      'Next.js',
      'PHP and Laravel',
      'WhatsApp bots',
      'C#',
      'Java',
    ],
    knowsLanguage: ['ms', 'en'],
    sameAs: siteConfig.socials.map((s) => s.href),
  };
}

export function websiteJsonLd() {
  return {
    '@type': 'WebSite',
    '@id': websiteId,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: 'en',
    author: { '@id': personId },
    publisher: { '@id': personId },
  };
}

export function softwareApplicationJsonLd(c: CaseStudy & { url: string }) {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${c.url}/#software`,
    name: c.name,
    url: c.url,
    description: c.summary,
    applicationCategory: c.appCategory,
    operatingSystem: 'Web',
    inLanguage: c.language,
    audience: { '@type': 'Audience', audienceType: c.audience },
    creator: { '@id': personId },
    ...(c.slug === 'certava' ? { publisher: { '@id': certavaId } } : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
