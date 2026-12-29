'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [['/admin', 'Dashboard'], ['/admin/leads', 'Enquiries'], ['/admin/posts', 'Posts'], ['/admin/subscribers', 'Subscribers'], ['/admin/settings', 'Settings']];

export default function Nav() {
  if (usePathname() === '/admin/login') return null;
  return (
    <nav className="row adminnav">
      {links.map(([href, label]) => (
        <Link key={href} href={href}>{label}</Link>
      ))}
    </nav>
  );
}
