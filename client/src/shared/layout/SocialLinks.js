'use client';

import { useSite } from '@/shared/config/SiteProvider';

export default function SocialLinks({ className }) {
  const site = useSite();
  return (
    <div className={className}>
      {site.socials.map((social) => (
        <a key={social.label} href={social.href} aria-label={social.label}>
          <i className={`fa-brands ${social.icon}`} />
        </a>
      ))}
    </div>
  );
}
