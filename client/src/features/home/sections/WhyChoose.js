/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';

export default function WhyChoose() {
  return (
    <section className="sec whyc" id="why-choose"><div className="wrap">
<div className="head"><span className="tag">Why Choose Us</span><h2>Why Customers <span>Trust Us</span></h2><p>Six reasons homes across Delhi NCR choose Aman Repairing</p></div>
<div className="wcards">
<article className="wcard rvx"><div className="wi"><img src="/images/why/technicians.jpg" alt="Skilled & Verified Technicians" loading="lazy" width="800" height="600" /><span className="wn">01</span></div><div className="wb"><h3>Skilled & Verified Technicians</h3><p>Background-verified, certified technicians with years of hands-on experience across all major brands.</p><Link href="/contact" className="btn">Book Now <i className="fa-solid fa-arrow-right" /></Link></div></article>
<article className="wcard rvx"><div className="wi"><img src="/images/why/doorstep-service.jpg" alt="Quick Doorstep Service" loading="lazy" width="800" height="600" /><span className="wn">02</span></div><div className="wb"><h3>Quick Doorstep Service</h3><p>Book by call or online and our technician reaches your home at a time that suits you.</p><Link href="/contact" className="btn">Book Now <i className="fa-solid fa-arrow-right" /></Link></div></article>
<article className="wcard rvx"><div className="wi"><img src="/images/why/genuine-parts.jpg" alt="Genuine Parts Only" loading="lazy" width="800" height="600" /><span className="wn">03</span></div><div className="wb"><h3>Genuine Parts Only</h3><p>Quality-checked genuine spare parts, so every repair lasts longer and performs like new.</p><Link href="/contact" className="btn">Book Now <i className="fa-solid fa-arrow-right" /></Link></div></article>
<article className="wcard rvx"><div className="wi"><img src="/images/why/affordable-pricing.jpg" alt="Affordable Pricing" loading="lazy" width="800" height="600" /><span className="wn">04</span></div><div className="wb"><h3>Affordable Pricing</h3><p>Fair, upfront quotes before the work begins, with no hidden charges and no surprise bills.</p><Link href="/contact" className="btn">Book Now <i className="fa-solid fa-arrow-right" /></Link></div></article>
<article className="wcard rvx"><div className="wi"><img src="/images/why/warranty.jpg" alt="Service Warranty" loading="lazy" width="800" height="600" /><span className="wn">05</span></div><div className="wb"><h3>Service Warranty</h3><p>Every repair is backed by our service warranty, giving you complete peace of mind.</p><Link href="/contact" className="btn">Book Now <i className="fa-solid fa-arrow-right" /></Link></div></article>
<article className="wcard rvx"><div className="wi"><img src="/images/why/support-247.jpg" alt="24/7 Support" loading="lazy" width="800" height="600" /><span className="wn">06</span></div><div className="wb"><h3>24/7 Support</h3><p>Our team is always ready to take your call and help you book a service whenever you need it.</p><Link href="/contact" className="btn">Book Now <i className="fa-solid fa-arrow-right" /></Link></div></article>
</div>
</div></section>
  );
}
