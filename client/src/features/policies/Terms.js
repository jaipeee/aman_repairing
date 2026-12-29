'use client';

import { useSite } from '@/shared/config/SiteProvider';
import Link from 'next/link';
import '@/shared/styles/pages.css';
import './policies.css';

export default function Terms() {
  const site = useSite();
  return (
    <main>
<section className="pbanner"><div className="wrap"><nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><i className="fa-solid fa-chevron-right" /><span>Terms & Conditions</span></nav><h1>Terms & Conditions</h1><p>The rules for using our website and booking our services.</p></div></section>
<section className="polsec"><div className="wrap"><div className="polwrap">
<aside><div className="toc-card"><h4>On this page</h4><ol><li><a href="#s1">Acceptance of Terms</a></li><li><a href="#s2">Our Services</a></li><li><a href="#s3">Booking and Scheduling</a></li><li><a href="#s4">Pricing and Payments</a></li><li><a href="#s5">Spare Parts and Warranty</a></li><li><a href="#s6">Customer Responsibilities</a></li><li><a href="#s7">Cancellations and Refunds</a></li><li><a href="#s8">Limitation of Liability</a></li><li><a href="#s9">Intellectual Property</a></li><li><a href="#s10">Governing Law</a></li><li><a href="#s11">Changes to These Terms</a></li><li><a href="#s12">Contact Us</a></li></ol><div className="toc-rel"><Link href="/privacy-policy">Privacy Policy</Link><Link href="/refund-policy">Refund Policy</Link></div></div></aside>
<article className="pol-body">
<span className="pol-meta"><i className="fa-regular fa-calendar" />Last updated: 29 November 2026</span>
<p className="pol-intro">Please read these terms carefully before using our website or booking a service.</p>
<section className="pol-sec first" id="s1"><h2><span>1</span>Acceptance of Terms</h2><p>By visiting our website or booking a service with Aman Repairing, you agree to these Terms & Conditions. If you do not agree, please do not use our website or services.</p></section>
<section className="pol-sec" id="s2"><h2><span>2</span>Our Services</h2><p>We provide doorstep repair and servicing for home appliances such as air conditioners, refrigerators, washing machines, LED TVs, microwave ovens and water geysers across Delhi NCR. Service availability may vary by area and technician schedule.</p></section>
<section className="pol-sec" id="s3"><h2><span>3</span>Booking and Scheduling</h2><ul><li>You can request a service by call, WhatsApp or through the forms on our website.</li><li>Visit times given by us are estimates and may change due to traffic, weather or earlier jobs.</li><li>Please inform us in advance if you need to reschedule or cancel.</li></ul></section>
<section className="pol-sec" id="s4"><h2><span>4</span>Pricing and Payments</h2><ul><li>We share a quote after diagnosing the fault and before starting any repair work.</li><li>Visit or inspection charges, if applicable, will be told to you when you book.</li><li>Spare parts are charged separately unless stated otherwise.</li><li>Payment is due on completion of the service, unless agreed otherwise. Accepted payment methods are shared at the time of service.</li></ul></section>
<section className="pol-sec" id="s5"><h2><span>5</span>Spare Parts and Warranty</h2><p>We use genuine spare parts. Repairs and replaced parts are covered by a service warranty for the period mentioned on your invoice or job card. The warranty does not cover:</p><ul><li>Damage caused by misuse, accidents, liquid spills or physical impact.</li><li>Faults caused by power surges, improper installation or voltage problems.</li><li>Repairs or tampering by anyone other than our technicians.</li><li>Normal wear and tear and unrelated faults in other parts of the appliance.</li></ul><p>To claim warranty, please keep your invoice or job card and contact us.</p></section>
<section className="pol-sec" id="s6"><h2><span>6</span>Customer Responsibilities</h2><ul><li>Provide accurate details about your appliance and the problem.</li><li>Give our technician safe access to the appliance and a working power or water supply.</li><li>Keep valuables and fragile items away from the work area.</li></ul></section>
<section className="pol-sec" id="s7"><h2><span>7</span>Cancellations and Refunds</h2><p>Cancellations and refunds are handled as described in our <Link href="/refund-policy">Refund Policy</Link>.</p></section>
<section className="pol-sec" id="s8"><h2><span>8</span>Limitation of Liability</h2><p>We are not liable for faults that existed before our service, indirect or consequential losses, or loss of data or stored items. Where our liability cannot be excluded, it is limited to the amount you paid for the specific service.</p></section>
<section className="pol-sec" id="s9"><h2><span>9</span>Intellectual Property</h2><p>All content on this website, including text, logos, images and design, belongs to Aman Repairing and may not be copied or reused without our written permission.</p></section>
<section className="pol-sec" id="s10"><h2><span>10</span>Governing Law</h2><p>These terms are governed by the laws of India. Any dispute will be subject to the jurisdiction of the courts in Delhi.</p></section>
<section className="pol-sec" id="s11"><h2><span>11</span>Changes to These Terms</h2><p>We may update these terms from time to time. Continued use of our website or services after changes means you accept the updated terms.</p></section>
<section className="pol-sec" id="s12"><h2><span>12</span>Contact Us</h2><p>For any questions about these Terms & Conditions, please contact us:</p><p>Aman Repairing, {site.address}<br />Phone: <a href={site.phoneHref}>{site.phone}</a><br />Email: <a href={`mailto:${site.email}`}>{site.email}</a></p></section>
<div className="pol-help"><div><h3>Questions about this policy?</h3><p>Our team is happy to help. Call or write to us any time during working hours.</p></div><div className="btns"><a className="btn" href={site.phoneHref}><i className="fa-solid fa-phone" />Call Now</a><Link className="btn white" href="/contact">Contact Us</Link></div></div>
</article>
</div></div></section>
<div style={{"height": "70px"}} />
</main>
  );
}
