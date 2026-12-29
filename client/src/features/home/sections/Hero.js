/* eslint-disable @next/next/no-img-element */
import HeroCity from './HeroCity';

export default function Hero() {
  return (
    <section className="hero" id="home">
<img className="hero-photo" src="/images/hero.jpg" alt="Aman Repairing technician repairing an LED TV" width="1251" height="774" fetchPriority="high" />
<div className="wrap"><div className="hero-text">
<span className="pill">Trusted • Professional • Affordable</span>
<h1>Trusted Home Appliance Repair <HeroCity /></h1>
<p>Expert repair services for all major home appliances with genuine parts and warranty.</p>
<div className="checks"><span><i className="fa-solid fa-check" />Doorstep Service</span><span><i className="fa-solid fa-check" />Skilled Technicians</span><span><i className="fa-solid fa-check" />Affordable Pricing</span></div>
<div className="hero-btns"><a href="#contact" className="btn">Book a Service <i className="fa-solid fa-arrow-right" /></a></div>
</div></div>
</section>
  );
}
