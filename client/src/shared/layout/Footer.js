'use client';

import { useSite } from '@/shared/config/SiteProvider';
import Image from 'next/image';
import Link from 'next/link';
import { services } from '@/shared/config/site';
import SocialLinks from './SocialLinks';

const quickLinks = [
  ['/', 'Home'],
  ['/about', 'About Us'],
  ['/services', 'Services'],
  ['/blog', 'Blog'],
  ['/contact', 'Contact Us'],
];

function Contact({ icon, label, children }) {
  return (
    <li>
      <span className="ic">
        <i className={icon} />
      </span>
      <div>
        <small>{label}</small>
        {children}
      </div>
    </li>
  );
}

export default function Footer() {
  const site = useSite();
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-panel">
          <div className="ft-grid">
            <div className="ft-brand">
              <Link href="/" className="logo" aria-label="Aman Repairing home">
                <Image src="/images/logo-light.png" alt="Aman Repairing" width={170} height={55} />
              </Link>
              <p className="ft-tag">Repair Today. Smile Tomorrow.</p>
              <p className="ft-about">
                Reliable and affordable home appliance repair at your doorstep across Delhi NCR, with genuine parts and
                warranty.
              </p>
              <SocialLinks className="ci-soc" />
              <Image className="ft-seal" src="/images/trust-seal.svg" alt="Trusted Service Since 2015" width={92} height={101} />
            </div>
            <div>
              <h4>Quick Links</h4>
              <ul className="fl">
                {quickLinks.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Our Services</h4>
              <ul className="fl">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link href={`/services/${service.slug}`}>{service.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="ft-contact">
              <h4>Contact Information</h4>
              <ul className="ci-list">
                <Contact icon="fa-solid fa-phone" label="Phone">
                  <a href={site.phoneHref}>{site.phone}</a>
                </Contact>
                <Contact icon="fa-solid fa-envelope" label="Email">
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </Contact>
                <Contact icon="fa-solid fa-location-dot" label="Address">
                  <b>{site.address}</b>
                </Contact>
                <Contact icon="fa-regular fa-clock" label="Working Hours">
                  <b>{site.hours}</b>
                </Contact>
              </ul>
              <div className="ci-btns">
                <Link className="btn" href="/contact">
                  <i className="fa-solid fa-calendar-check" />
                  Book Service
                </Link>
                <a className="btn wa" href={site.whatsappHref} target="_blank" rel="noopener">
                  <i className="fa-brands fa-whatsapp" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
          <div className="copy">
            <span>© {new Date().getFullYear()} Aman Repairing. All Rights Reserved.</span>
            <nav>
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
              <Link href="/refund-policy">Refund Policy</Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
