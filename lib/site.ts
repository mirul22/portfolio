export const siteConfig = {
  // The live deployment currently redirects the apex domain to www; set NEXT_PUBLIC_SITE_URL to
  // whichever host Vercel treats as primary so canonical URLs match the final URL.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://amirulikmal.com').replace(/\/$/, ''),
  name: 'Amirul Ikmal',
  legalName: 'Muhammad Amirul Ikmal Bin Mohd Ridzwan',
  title: 'Amirul Ikmal, full-stack and AI engineer in Malaysia',
  description:
    'I am Amirul Ikmal, a full-stack and AI engineer in Malaysia. I build Go backends and the AI agents that run on them: 31 MCP tools at Vorto, Certava (which I co-founded), Kirabaki and KatalogKu. Open to senior and lead roles in Malaysia, remote, or overseas.',
  locale: 'en',
  country: 'Malaysia',
  email: 'amirulikmal.biz@gmail.com',
  // The old event https://calendly.com/amirulikmal-biz/30min returns Calendly's 404.
  // This is the live 30-minute intro call, which shows open times.
  bookingUrl: 'https://calendly.com/mirul22/introwithme',
  // Generated from /resume by `npm run resume:pdf`; regenerate after changing resume content.
  resumePdf: { href: '/amirul-ikmal-resume.pdf', filename: 'Amirul-Ikmal-Resume.pdf' },
  sourceUrl: 'https://github.com/mirul22/portfolio',
  socials: [
    { label: 'GitHub', href: 'https://github.com/mirul22', handle: 'mirul22' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/amirulikmal/', handle: 'amirulikmal' },
  ],
} as const;

export function absoluteUrl(path = '/'): string {
  return `${siteConfig.url}${path === '/' ? '' : path}`;
}
