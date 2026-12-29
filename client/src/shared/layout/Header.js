'use client';

import { useSite } from '@/shared/config/SiteProvider';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { services } from '@/shared/config/site';

export default function Header() {
  const site = useSite();
  const pathname = usePathname();
  const ref = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const close = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  useEffect(() => {
    // Two limits stop the header flickering at the boundary.
    const onScroll = () => setScrolled((was) => (was ? window.scrollY >= 20 : window.scrollY > 60));
    const onOutside = (e) => !ref.current.contains(e.target) && close();
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      close();
      if (ref.current.contains(document.activeElement)) document.activeElement.blur();
    };
    const onResize = () => window.innerWidth > 900 && close();

    const measure = () => {
      const height = (document.querySelector('.topbar')?.offsetHeight || 0) + ref.current.offsetHeight;
      document.documentElement.style.setProperty('--hdr', `${height}px`);
    };

    measure();
    window.addEventListener('resize', measure);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    document.addEventListener('click', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('click', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  // On touch screens the first tap opens the services list.
  const onServicesClick = (e) => {
    if (window.matchMedia('(max-width:900px), (hover:none)').matches) {
      e.preventDefault();
      setDropdownOpen((open) => !open);
    } else {
      e.currentTarget.blur();
    }
  };

  const link = (href, label, index) => {
    const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
    return (
      <Link
        href={href}
        className={active ? 'ml on' : 'ml'}
        aria-current={active ? 'page' : undefined}
        style={{ '--i': index }}
        onClick={close}
      >
        {label}
      </Link>
    );
  };

  const onItemClick = (e) => {
    close();
    e.currentTarget.blur();
  };

  return (
    <header ref={ref} className={scrolled ? 'scrolled' : undefined}>
      <div className="wrap" style={{ position: 'relative' }}>
        <div className="nav">
          <Link href="/" className="logo" aria-label="Aman Repairing home" onClick={close}>
            <Image src="/images/logo.png" alt="Aman Repairing" width={150} height={54} priority />
          </Link>
          <nav id="menu" className={menuOpen ? 'menu open' : 'menu'} aria-label="Main">
            {link('/', 'Home', 0)}
            {link('/about', 'About Us', 1)}
            <div className={dropdownOpen ? 'has-dd open' : 'has-dd'} style={{ '--i': 2 }}>
              <Link
                href="/services"
                className={pathname.startsWith('/services') ? 'ml dd-top on' : 'ml dd-top'}
                aria-haspopup="true"
                aria-expanded={dropdownOpen}
                onClick={onServicesClick}
              >
                Services
                <i className="fa-solid fa-chevron-down" />
              </Link>
              <div className="dd">
                <Link href="/services" style={{ '--i': 0 }} onClick={onItemClick}>
                  <span className="ddi">
                    <i className="fa-solid fa-table-cells-large" />
                  </span>
                  <span>
                    All Services<small>View all repair services</small>
                  </span>
                </Link>
                {services.map((service, i) => (
                  <Link key={service.slug} href={`/services/${service.slug}`} style={{ '--i': i + 1 }} onClick={onItemClick}>
                    <Image src={`/images/services/${service.image}.jpg`} alt="" width={44} height={44} />
                    <span>
                      {service.name}
                      <small>{service.note}</small>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
            {link('/blog', 'Blog', 3)}
            {link('/contact', 'Contact', 4)}
          </nav>
          <div className="nav-r">
            <a className="btn sm" href={site.phoneHref}>
              <i className="fa-solid fa-phone-volume" />
              <span className="t-full">{site.phone}</span>
              <span className="t-short">Call Us</span>
            </a>
            <Link className="btn sm book" href="/contact">
              Book Service
            </Link>
            <button
              type="button"
              className="burger"
              aria-controls="menu"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => {
                setMenuOpen(!menuOpen);
                setDropdownOpen(false);
              }}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
