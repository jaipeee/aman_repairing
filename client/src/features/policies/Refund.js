'use client';

import { useSite } from '@/shared/config/SiteProvider';
import Link from 'next/link';
import '@/shared/styles/pages.css';
import './policies.css';

export default function Refund() {
  const site = useSite();
  return (
    <main>
<section className="pbanner"><div className="wrap"><nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><i className="fa-solid fa-chevron-right" /><span>Refund Policy</span></nav><h1>Refund Policy</h1><p>Cancellations, refunds and how long they take.</p></div></section>
<section className="polsec"><div className="wrap"><div className="polwrap">
<aside><div className="toc-card"><h4>On this page</h4><ol><li><a href="#s1">Overview</a></li><li><a href="#s2">Cancelling a Service</a></li><li><a href="#s3">Advance Payments</a></li><li><a href="#s4">Visit and Inspection Charges</a></li><li><a href="#s5">Completed Repairs and Warranty</a></li><li><a href="#s6">When You Are Eligible for a Refund</a></li><li><a href="#s7">How to Request a Refund</a></li><li><a href="#s8">Refund Timeline and Mode</a></li><li><a href="#s9">Non-Refundable Items</a></li><li><a href="#s10">Contact Us</a></li></ol><div className="toc-rel"><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms-and-conditions">Terms & Conditions</Link></div></div></aside>
<article className="pol-body">
<span className="pol-meta"><i className="fa-regular fa-calendar" />Last updated: 29 November 2026</span>
<p className="pol-intro">Here is how cancellations and refunds work at Aman Repairing.</p>
<section className="pol-sec first" id="s1"><h2><span>1</span>Overview</h2><p>We want you to be happy with our service. This Refund Policy explains when you can cancel a booking, when a refund applies and how long it takes. It should be read together with our <Link href="/terms-and-conditions">Terms & Conditions</Link>.</p></section>
<section className="pol-sec" id="s2"><h2><span>2</span>Cancelling a Service</h2><ul><li>You can cancel a booking free of charge before a technician is dispatched.</li><li>If the technician has already been dispatched or has reached your location, a visit or inspection charge may apply.</li></ul></section>
<section className="pol-sec" id="s3"><h2><span>3</span>Advance Payments</h2><p>If you paid in advance and cancel before dispatch, you will receive a full refund. If a spare part was specially ordered for your appliance, the cost of that part may not be refundable once it has been ordered.</p></section>
<section className="pol-sec" id="s4"><h2><span>4</span>Visit and Inspection Charges</h2><p>Visit or inspection charges are not refundable once the technician has visited and diagnosed the appliance, even if you decide not to go ahead with the repair.</p></section>
<section className="pol-sec" id="s5"><h2><span>5</span>Completed Repairs and Warranty</h2><p>Payments for completed and tested repairs are not refundable. If the same fault comes back during the warranty period, we will re-repair the appliance or replace the faulty part at no extra labour charge, as per our warranty terms.</p></section>
<section className="pol-sec" id="s6"><h2><span>6</span>When You Are Eligible for a Refund</h2><ul><li>You were charged twice for the same service.</li><li>You paid but the service was not carried out.</li><li>You were charged more than the quote you approved.</li></ul></section>
<section className="pol-sec" id="s7"><h2><span>7</span>How to Request a Refund</h2><p>Contact us within 7 days of the payment or service date by phone or email. Please share your name, phone number, service date and a copy of the payment receipt so we can look into it quickly.</p></section>
<section className="pol-sec" id="s8"><h2><span>8</span>Refund Timeline and Mode</h2><p>Approved refunds are processed to the original payment method within 5 to 7 business days. For cash payments, we will refund by bank transfer or UPI.</p></section>
<section className="pol-sec" id="s9"><h2><span>9</span>Non-Refundable Items</h2><ul><li>Visit or inspection charges after the technician has visited.</li><li>Parts that were specially ordered and installed on your request.</li><li>Services completed to your approval.</li></ul></section>
<section className="pol-sec" id="s10"><h2><span>10</span>Contact Us</h2><p>To request a refund or ask a question about this policy, please contact us:</p><p>Aman Repairing, {site.address}<br />Phone: <a href={site.phoneHref}>{site.phone}</a><br />Email: <a href={`mailto:${site.email}`}>{site.email}</a></p></section>
<div className="pol-help"><div><h3>Questions about this policy?</h3><p>Our team is happy to help. Call or write to us any time during working hours.</p></div><div className="btns"><a className="btn" href={site.phoneHref}><i className="fa-solid fa-phone" />Call Now</a><Link className="btn white" href="/contact">Contact Us</Link></div></div>
</article>
</div></div></section>
<div style={{"height": "70px"}} />
</main>
  );
}
