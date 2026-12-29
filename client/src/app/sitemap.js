import { services } from '@/shared/config/site';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const base = process.env.SITE_URL || 'http://localhost:3000';
  const posts = await globalThis.blog?.listPublished({ size: 1000 }).then((r) => r.posts, () => []);
  const pages = ['', '/about', '/services', '/blog', '/contact', '/privacy-policy', '/terms-and-conditions', '/refund-policy'];
  return [
    ...pages.map((p) => ({ url: base + p })),
    ...services.map((s) => ({ url: `${base}/services/${s.slug}` })),
    ...(posts || []).map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.updated_at })),
  ];
}
