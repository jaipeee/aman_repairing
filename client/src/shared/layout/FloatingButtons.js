'use client';

import { useSite } from '@/shared/config/SiteProvider';
import { useEffect, useState } from 'react';

export default function FloatingButtons() {
  const site = useSite();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="float">
      <a className="c" href={site.phoneHref} aria-label="Call now">
        <i className="fa-solid fa-phone" />
      </a>
      <a className="w" href={site.whatsappHref} target="_blank" rel="noopener" aria-label="WhatsApp">
        <i className="fa-brands fa-whatsapp" />
      </a>
      <button
        type="button"
        className={showTop ? 'u show' : 'u'}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <i className="fa-solid fa-arrow-up" />
      </button>
    </div>
  );
}
