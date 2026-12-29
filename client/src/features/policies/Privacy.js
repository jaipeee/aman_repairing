'use client';

import { useSite } from '@/shared/config/SiteProvider';
import Link from 'next/link';
import '@/shared/styles/pages.css';
import './policies.css';

export default function Privacy() {
  const site = useSite();
  return (
    <main>
<section className="pbanner"><div className="wrap"><nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><i className="fa-solid fa-chevron-right" /><span>Privacy Policy</span></nav><h1>Privacy Policy</h1><p>How we collect, use and protect your information.</p></div></section>
<section className="polsec"><div className="wrap"><div className="polwrap">
<aside><div className="toc-card"><h4>On this page</h4><ol><li><a href="#s1">Introduction</a></li><li><a href="#s2">Information We Collect</a></li><li><a href="#s3">How We Use Your Information</a></li><li><a href="#s4">Sharing of Information</a></li><li><a href="#s5">Cookies and Local Storage</a></li><li><a href="#s6">Data Retention</a></li><li><a href="#s7">Data Security</a></li><li><a href="#s8">Your Choices and Rights</a></li><li><a href="#s9">Third-Party Links and Children</a></li><li><a href="#s10">Changes to This Policy</a></li><li><a href="#s11">Contact Us</a></li></ol><div className="toc-rel"><Link href="/terms-and-conditions">Terms & Conditions</Link><Link href="/refund-policy">Refund Policy</Link></div></div></aside>
<article className="pol-body">
<span className="pol-meta"><i className="fa-regular fa-calendar" />Last updated: 29 November 2026</span>
<p className="pol-intro">Your privacy matters to us. Please read how we handle your information.</p>
<section className="pol-sec first" id="s1"><h2><span>1</span>Introduction</h2><p>Aman Repairing (“we”, “us”, “our”) provides home appliance repair services in Delhi NCR. This Privacy Policy explains what information we collect when you use our website or book a service, how we use it and how we protect it.</p><p>By using our website or sharing your details with us, you agree to the practices described here.</p></section>
<section className="pol-sec" id="s2"><h2><span>2</span>Information We Collect</h2><p>We collect only the information needed to serve you:</p><ul><li><b>Contact details:</b> your name, phone number and email address.</li><li><b>Service details:</b> your address or area, city, appliance type, brand and a description of the problem.</li><li><b>Call-back requests:</b> your name, number and preferred call time submitted through our forms.</li><li><b>Communication records:</b> calls, WhatsApp messages and emails exchanged with our team.</li><li><b>Technical data:</b> browser, device and pages visited, collected through cookies or similar tools.</li></ul></section>
<section className="pol-sec" id="s3"><h2><span>3</span>How We Use Your Information</h2><ul><li>To book, schedule and carry out your repair service.</li><li>To call, message or email you about your request, quotes, invoices and warranty details.</li><li>To send offers and appliance care tips if you subscribe, which you can stop at any time.</li><li>To improve our website, services and customer support.</li><li>To meet accounting, tax and legal requirements.</li></ul></section>
<section className="pol-sec" id="s4"><h2><span>4</span>Sharing of Information</h2><p>We do not sell your personal information. We share it only when needed:</p><ul><li>With the technician assigned to your service request.</li><li>With service providers that help us operate, such as payment and messaging providers.</li><li>With government or legal authorities when the law requires it.</li></ul></section>
<section className="pol-sec" id="s5"><h2><span>5</span>Cookies and Local Storage</h2><p>Our website may use cookies or similar technologies to remember preferences, such as your selected city, and to understand how the site is used. You can block or delete cookies in your browser settings, but some features may not work properly.</p></section>
<section className="pol-sec" id="s6"><h2><span>6</span>Data Retention</h2><p>We keep your information for as long as it is needed to provide the service, honour warranty claims and meet legal obligations. After that, we delete or anonymise it.</p></section>
<section className="pol-sec" id="s7"><h2><span>7</span>Data Security</h2><p>We take reasonable steps to protect your information from loss, misuse and unauthorised access. However, no method of transmission or storage is completely secure, so we cannot guarantee absolute security.</p></section>
<section className="pol-sec" id="s8"><h2><span>8</span>Your Choices and Rights</h2><p>You may ask us to access, correct or delete your personal information, or to stop sending you marketing messages. To make a request, contact us using the details below and we will respond within a reasonable time.</p></section>
<section className="pol-sec" id="s9"><h2><span>9</span>Third-Party Links and Children</h2><p>Our website may link to third-party sites such as maps and social media. We are not responsible for their privacy practices. Our services are meant for adults, and we do not knowingly collect information from children.</p></section>
<section className="pol-sec" id="s10"><h2><span>10</span>Changes to This Policy</h2><p>We may update this policy from time to time. The latest version will always be available on this page with the updated date at the top.</p></section>
<section className="pol-sec" id="s11"><h2><span>11</span>Contact Us</h2><p>If you have questions about this Privacy Policy, please contact us:</p><p>Aman Repairing, {site.address}<br />Phone: <a href={site.phoneHref}>{site.phone}</a><br />Email: <a href={`mailto:${site.email}`}>{site.email}</a></p></section>
<div className="pol-help"><div><h3>Questions about this policy?</h3><p>Our team is happy to help. Call or write to us any time during working hours.</p></div><div className="btns"><a className="btn" href={site.phoneHref}><i className="fa-solid fa-phone" />Call Now</a><Link className="btn white" href="/contact">Contact Us</Link></div></div>
</article>
</div></div></section>
<div style={{"height": "70px"}} />
</main>
  );
}
