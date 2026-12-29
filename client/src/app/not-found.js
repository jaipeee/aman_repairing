import Link from 'next/link';
import SiteShell from './_components/SiteShell';

export default function NotFound() {
  return (
    <SiteShell>
      <main className="wrap" style={{ paddingTop: 48, paddingBottom: 48, minHeight: '60vh' }}>
        <h1>Page not found</h1>
        <p>
          <Link href="/">Go to the home page</Link>
        </p>
      </main>
    </SiteShell>
  );
}
