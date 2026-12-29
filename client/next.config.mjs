import path from 'node:path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Old addresses from the previous site.
  redirects: async () => [
    { source: '/index.html', destination: '/', permanent: true },
    { source: '/blog-post.html', destination: '/blog', permanent: true },
    { source: '/:page(about|contact|blog|privacy-policy|terms-and-conditions|refund-policy).html', destination: '/:page', permanent: true },
  ],
  turbopack: { root: path.resolve(import.meta.dirname, '..') },
};

export default nextConfig;
