/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';

export default function About() {
  return (
    <section className="sec about" id="about"><div className="wrap">
<div className="about-img"><img src="/images/about.jpg" alt="Technician repairing a washing machine" loading="lazy" /></div>
<div>
<span className="tag">— About Aman Repairing</span>
<h2>Your Trusted Home Appliance Repair Expert</h2>
<p>At Aman Repairing, we provide reliable and affordable repair services for all major home appliances in Delhi. Our certified technicians ensure quick, efficient and long-lasting solutions with genuine parts and warranty.</p>
<ul><li><i className="fa-solid fa-check" />Experienced & Certified Technicians</li><li><i className="fa-solid fa-check" />Genuine Spare Parts</li><li><i className="fa-solid fa-check" />Transparent Pricing</li><li><i className="fa-solid fa-check" />Doorstep Service in Delhi NCR</li></ul>
<div className="about-foot"><Link href="/about" className="btn">Know More <i className="fa-solid fa-arrow-right" /></Link><div className="w12"><i className="fa-solid fa-shield-halved" /><span>12 Months<br />Warranty</span></div></div>
</div>
</div></section>
  );
}
