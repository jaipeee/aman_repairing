'use client';

import { createContext, useContext } from 'react';
import { site as defaults } from './site';

const SiteContext = createContext(defaults);
export const useSite = () => useContext(SiteContext);

const digits = (v) => v.replace(/\D/g, '').replace(/^(?=\d{10}$)/, '91');

// Values saved in Admin > Settings replace the defaults in site.js.
export default function SiteProvider({ settings, children }) {
  const site = { ...defaults, ...settings };
  if (settings.phone) site.phoneHref = `tel:+${digits(settings.phone)}`;
  const whatsapp = settings.whatsapp || settings.phone;
  if (whatsapp) site.whatsappHref = `https://wa.me/${digits(whatsapp)}`;
  site.socials = defaults.socials.map((s) => ({ ...s, href: settings[s.label.toLowerCase()] || s.href }));
  return <SiteContext.Provider value={site}>{children}</SiteContext.Provider>;
}
