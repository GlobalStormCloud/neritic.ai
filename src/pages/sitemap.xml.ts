import { copy } from '../data/site';

// One page per language. lastmod is the build date, written at build time.
export const GET = () => {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = Object.values(copy).map((c) => `  <url>
    <loc>${c.url}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
