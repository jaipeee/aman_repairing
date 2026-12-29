'use client';

import { useSite } from '@/shared/config/SiteProvider';
/* eslint-disable @next/next/no-img-element */
import FaqList from './FaqList';

export default function Faq() {
  const site = useSite();
  return (
    <section className="faqcta" style={{"paddingBottom": "70px"}}><div className="wrap">
<div className="faqs">
<span className="tag" style={{"fontSize": "12px"}}>FAQs</span><h2>Frequently Asked Questions</h2>

<FaqList />
</div>
<div className="cta"><div><h3>Need Help?<small>Book Your Service Today!</small></h3><p>Get your appliance fixed quickly with Aman Repairing.</p><a href={site.phoneHref} className="btn white"><i className="fa-solid fa-phone" />Call Now {site.phone}</a></div><img src="/images/cta.jpg" alt="Happy customer" loading="lazy" /></div>
</div></section>
  );
}
