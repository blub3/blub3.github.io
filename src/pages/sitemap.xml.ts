import type { APIRoute } from 'astro';
import { publishedProjects } from '../lib/projects';

export const GET: APIRoute = async ({ site }) => {
  const projects = await publishedProjects();
  const paths = ['/', '/projects/', ...projects.map(({ data }) => `/projects/${data.slug}/`), '/about/', '/privacy/'];
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
