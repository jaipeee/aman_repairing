import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '@/shared/styles/base.css';
import '@/shared/layout/layout.css';
import SiteProvider from '@/shared/config/SiteProvider';
import { site } from '@/shared/config/site';

// Settings come from the database, so pages are rendered on each request.
export const dynamic = 'force-dynamic';

export function generateMetadata() {
  return {
    metadataBase: new URL(process.env.SITE_URL || 'http://localhost:3000'),
    title: 'Aman Repairing | Home Appliance Repair in Delhi NCR',
    description: 'Doorstep repair for AC, TV, fridge, washing machine, microwave and geyser across Delhi NCR.',
    alternates: { canonical: './' },
    openGraph: { siteName: 'Aman Repairing', type: 'website', images: ['/images/hero.jpg'] },
  };
}

export default async function RootLayout({ children }) {
  // Defaults are used if the database is not reachable.
  const settings = (await globalThis.settings?.().catch(() => null)) || {};
  const business = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Aman Repairing',
    url: process.env.SITE_URL,
    telephone: settings.phone || site.phone,
    email: settings.email || site.email,
    areaServed: site.cities,
  };
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, '\\u003c') }} />
        <SiteProvider settings={settings}>{children}</SiteProvider>
      </body>
    </html>
  );
}
