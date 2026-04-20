import type { APIRoute } from 'astro';
import servicesData from '../content/services.json';

export const GET: APIRoute = () => {
  const site = 'https://anderlandsror.no';

  const staticPages = [
    { url: '/', priority: '1.0' },
    { url: '/om-oss', priority: '0.8' },
    { url: '/kontakt', priority: '0.9' },
    { url: '/akutt', priority: '0.9' },
    { url: '/tjenester', priority: '0.8' },
  ];

  const servicePages = servicesData.services.map((service) => ({
    url: `/tjenester/${service.slug}`,
    priority: '0.7',
  }));

  const allPages = [...staticPages, ...servicePages];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map(
    (page) => `  <url>
    <loc>${site}${page.url}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
