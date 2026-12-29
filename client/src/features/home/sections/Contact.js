'use client';

import { useSite } from '@/shared/config/SiteProvider';
import { ContactForm } from '@/features/leads';

export default function Contact() {
  const site = useSite();
  return (
    <section className="sec contact" id="contact" style={{"paddingTop": "0"}}><div className="wrap">
<div><span className="tag">— Get In Touch</span><h2>Contact Us</h2><p>We’re here to help you. Reach out to us for any query or service request.</p>
<ul className="cinfo"><li><i className="fa-solid fa-phone" />{site.phone}</li><li><i className="fa-solid fa-envelope" />{site.email}</li><li><i className="fa-solid fa-location-dot" />{site.address}</li></ul></div>
<ContactForm />
<div className="map"><iframe title="Aman Repairing location" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Delhi+NCR&output=embed" /></div>
</div></section>
  );
}
