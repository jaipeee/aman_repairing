'use client';

import { useSite } from '@/shared/config/SiteProvider';
/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import '@/shared/styles/pages.css';

export default function AboutPage() {
  const site = useSite();
  return (
    <main>
<section className="pbanner"><div className="wrap"><nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><i className="fa-solid fa-chevron-right" /><span>About Us</span></nav><h1>Your Trusted Home Appliance Repair Expert</h1><p>Reliable, affordable and doorstep appliance repair for homes across Delhi NCR, backed by genuine parts and warranty.</p></div></section>
<section className="sec" style={{"paddingTop": "0"}}><div className="wrap">
<div className="ab-grid" style={{"marginTop": "-70px", "position": "relative", "zIndex": "3", "paddingTop": "0"}}>
<div className="ab-media">
<div className="ab-main"><img src="/images/about.jpg" alt="Aman Repairing technician repairing a washing machine" width="912" height="624" /></div>
<div className="ab-small"><img src="/images/hero.jpg" alt="Technician repairing an LED TV" width="400" height="400" loading="lazy" /></div>
<div className="ab-badge"><b>10+</b><span>Years Experience</span></div>
</div>
<div className="ab-text ab-pad">
<span className="tag">— About Aman Repairing</span>
<h2>Fixing Home Appliances Right, Since 2015</h2>
<p>At Aman Repairing, we provide reliable and affordable repair services for all major home appliances in Delhi NCR. Our certified technicians ensure quick, efficient and long-lasting solutions with genuine parts and warranty.</p>
<p>From AC and refrigerator to washing machine, LED TV, microwave oven and water geyser, our team reaches your doorstep, finds the exact fault and explains the cost before starting any work.</p>
<ul className="ab-points"><li><i className="fa-solid fa-check" />Experienced & Certified Technicians</li><li><i className="fa-solid fa-check" />Genuine Spare Parts</li><li><i className="fa-solid fa-check" />Transparent Pricing</li><li><i className="fa-solid fa-check" />Doorstep Service in Delhi NCR</li></ul>
<div className="ab-btns"><Link href="/contact" className="btn">Book a Service <i className="fa-solid fa-arrow-right" /></Link><a href={site.phoneHref} className="btn" style={{"background": "var(--navy)"}}><i className="fa-solid fa-phone" />{site.phone}</a></div>
</div>
</div>
</div></section>
<section style={{"paddingBottom": "70px"}}><div className="wrap"><ul className="stats-band">
<li><div className="ic"><i className="fa-solid fa-award" /></div><b>10+</b><span>Years Experience</span></li>
<li><div className="ic"><i className="fa-solid fa-users" /></div><b>25+</b><span>Employees</span></li>
<li><div className="ic"><i className="fa-solid fa-gears" /></div><b>100%</b><span>Genuine Parts</span></li>
<li><div className="ic"><i className="fa-solid fa-shield-halved" /></div><b>90+</b><span>Days Warranty</span></li>
</ul></div></section>
<section className="sec services" style={{"margin": "0"}}><div className="wrap">
<div className="head"><span className="tag">What Drives Us</span><h2>Our Mission, Vision & <span>Values</span></h2><p>The principles behind every repair we do</p></div>
<div className="mvv">
<div className="mcard"><div className="ic"><i className="fa-solid fa-bullseye" /></div><h3>Our Mission</h3><p>To make appliance repair simple, honest and affordable with fast doorstep service, genuine parts and clear pricing.</p></div>
<div className="mcard"><div className="ic"><i className="fa-solid fa-eye" /></div><h3>Our Vision</h3><p>To be the most trusted home appliance repair brand in Delhi NCR, known for quality work and caring service.</p></div>
<div className="mcard"><div className="ic"><i className="fa-solid fa-handshake" /></div><h3>Our Values</h3><p>Honesty, quality and respect for your time. Every repair is backed by genuine parts and a service warranty.</p></div>
</div>
</div></section>
<section className="sec"><div className="wrap">
<div className="head"><span className="tag">How It Works</span><h2>Simple Steps To Get Your <span>Appliance Fixed</span></h2><p>From booking to warranty in four easy steps</p></div>
<div className="steps">
<div className="step"><div className="n">1</div><h3>Book Your Service</h3><p>Call, WhatsApp or fill the form and tell us what’s wrong.</p></div>
<div className="step"><div className="n">2</div><h3>Technician Visits</h3><p>A skilled technician reaches your doorstep at the agreed time.</p></div>
<div className="step"><div className="n">3</div><h3>Diagnose & Quote</h3><p>We find the fault and share clear pricing before any work starts.</p></div>
<div className="step"><div className="n">4</div><h3>Repair & Warranty</h3><p>Repair with genuine parts, backed by our service warranty.</p></div>
</div>
</div></section>
<section className="sec services" style={{"margin": "0"}}><div className="wrap">
<div className="head"><span className="tag">Our Services</span><h2>Appliances We <span>Repair</span></h2><p>Fast, reliable and professional repair for your home appliances</p></div>
<div className="stiles"><Link className="stile" href="/services/led-tv-repair"><img src="/images/services/led-tv-repair.jpg" alt="LED TV Repair" loading="lazy" /><span>LED TV Repair</span></Link><Link className="stile" href="/services/ac-repair"><img src="/images/services/ac-repair.jpg" alt="AC Repair" loading="lazy" /><span>AC Repair</span></Link><Link className="stile" href="/services/refrigerator-repair"><img src="/images/services/refrigerator-repair.jpg" alt="Refrigerator Repair" loading="lazy" /><span>Refrigerator Repair</span></Link><Link className="stile" href="/services/washing-machine-repair"><img src="/images/services/washing-machine-repair.jpg" alt="Washing Machine Repair" loading="lazy" /><span>Washing Machine Repair</span></Link><Link className="stile" href="/services/microwave-oven-repair"><img src="/images/services/microwave-repair.jpg" alt="Microwave Oven Repair" loading="lazy" /><span>Microwave Oven Repair</span></Link><Link className="stile" href="/services/water-geyser-repair"><img src="/images/services/geyser-repair.jpg" alt="Water Geyser Repair" loading="lazy" /><span>Water Geyser Repair</span></Link></div>
</div></section>
<section className="brands" style={{"padding": "60px 0 40px"}} aria-label="Brands we repair"><div className="wrap"><ul><li><img src="/images/brands/whirlpool.png" alt="Whirlpool" loading="lazy" /></li><li><img src="/images/brands/haier.png" alt="Haier" loading="lazy" /></li><li><img src="/images/brands/lg.png" alt="Lg" loading="lazy" /></li><li><img src="/images/brands/samsung.png" alt="Samsung" loading="lazy" /></li><li><img src="/images/brands/sony.png" alt="Sony" loading="lazy" /></li><li><img src="/images/brands/hitachi.png" alt="Hitachi" loading="lazy" /></li></ul></div></section>
<section style={{"padding": "20px 0 70px"}}><div className="wrap"><div className="cta"><div><h3>Need Help?<small>Book Your Service Today!</small></h3><p>Get your appliance fixed quickly with Aman Repairing.</p><a href={site.phoneHref} className="btn white"><i className="fa-solid fa-phone" />Call Now {site.phone}</a></div><img src="/images/cta.jpg" alt="Happy customer" loading="lazy" /></div></div></section>
</main>
  );
}
