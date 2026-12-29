'use client';

import { useSite } from '@/shared/config/SiteProvider';
import { ContactPageForm } from '@/features/leads';
import Link from 'next/link';
import '@/shared/styles/pages.css';

export default function ContactPage() {
  const site = useSite();
  return (
    <main>
<section className="pbanner"><div className="wrap"><nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><i className="fa-solid fa-chevron-right" /><span>Contact Us</span></nav><h1>We’re Here To Help You</h1><p>Have a question or need an appliance fixed? Send us a message or call us and our team will get back to you quickly.</p></div></section>
<section className="cwrap-sec"><div className="wrap">
<div className="cwrap">
<aside className="cinfo-card">
<h2>Contact Information</h2>
<p>Reach out to us any time during working hours. We repair appliances at your doorstep across Delhi NCR.</p>
<ul className="ci-list">
<li><span className="ic"><i className="fa-solid fa-phone" /></span><div><small>Phone</small><a href={site.phoneHref}>{site.phone}</a></div></li>
<li><span className="ic"><i className="fa-solid fa-envelope" /></span><div><small>Email</small><a href={`mailto:${site.email}`}>{site.email}</a></div></li>
<li><span className="ic"><i className="fa-solid fa-location-dot" /></span><div><small>Address</small><b>{site.address}</b></div></li>
<li><span className="ic"><i className="fa-regular fa-clock" /></span><div><small>Working Hours</small><b>{site.hours}</b></div></li>
</ul>
<div className="ci-btns"><a className="btn" href={site.phoneHref}><i className="fa-solid fa-phone" />Call Now</a><a className="btn wa" href={`${site.whatsappHref}?text=Hi%2C%20I%20need%20an%20appliance%20repair%20service.`} target="_blank" rel="['noopener']"><i className="fa-brands fa-whatsapp" />WhatsApp Now</a></div>
<div className="ci-soc"><a href="#" aria-label="Facebook"><i className="fa-brands fa-facebook-f" /></a><a href="#" aria-label="YouTube"><i className="fa-brands fa-youtube" /></a><a href="#" aria-label="Instagram"><i className="fa-brands fa-instagram" /></a><a href="#" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in" /></a></div>
</aside>
<div className="cform-card">
<span className="tag">— Get In Touch</span>
<h2>Send Us a Message</h2>
<p>Fill in the form and we will call you back shortly.</p>
<ContactPageForm />
</div>
</div>
</div></section>
<section className="sec"><div className="wrap">
<div className="head" style={{"marginBottom": "26px"}}><span className="tag">Our Location</span><h2>Find Us On <span>Map</span></h2><p>We serve Delhi, Ghaziabad, Gurugram and Noida.</p></div>
<div className="cmap"><iframe title="Aman Repairing location" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Delhi+NCR&output=embed" /></div>
</div></section>
</main>
  );
}
