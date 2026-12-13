import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'Amirul Ikmal, full-stack and AI engineer in Malaysia';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    eyebrow: 'Full-stack and AI engineer',
    title: 'I build Go backends and the AI agents that run on them.',
    subtitle: '31 MCP tools at Vorto. Technical Co-Founder of Certava. Builder of Kirabaki and KatalogKu.',
  });
}
