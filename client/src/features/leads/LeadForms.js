'use client';

import Honeypot from '@/shared/api/Honeypot';
import useFormSubmit from '@/shared/api/useFormSubmit';
import useCity from '@/shared/city/useCity';
import { services, site } from '@/shared/config/site';

const THANKS = 'Thank you! We will call you shortly.';
const times = ['Call me as soon as possible', 'Morning (9 AM - 12 PM)', 'Afternoon (12 PM - 4 PM)', 'Evening (4 PM - 8 PM)'];

export function CallbackForm() {
  const [city] = useCity();
  const { busy, error, success, onSubmit } = useFormSubmit('/api/leads', THANKS, { type: 'callback', city });

  return (
    <form className="qcall-form" noValidate onSubmit={onSubmit}>
      <Honeypot />
      <input name="name" aria-label="Your name" autoComplete="name" placeholder="Your Name" />
      <input name="phone" type="tel" aria-label="Mobile number" autoComplete="tel" placeholder="+91 Mobile Number" />
      <select name="preferredTime" className="full" aria-label="Preferred call time">
        {times.map((time) => (
          <option key={time}>{time}</option>
        ))}
      </select>
      <div className="err full" role="alert">{error}</div>
      <div className="ok full" role="status">{success}</div>
      <button type="submit" className="btn full" disabled={busy}>
        Get A Quick Call <i className="fa-solid fa-arrow-right" />
      </button>
    </form>
  );
}

export function ContactForm() {
  const [city] = useCity();
  const { busy, error, success, onSubmit } = useFormSubmit('/api/leads', THANKS, { type: 'contact', city });

  return (
    <form noValidate onSubmit={onSubmit}>
      <Honeypot />
      <input name="name" aria-label="Your name" placeholder="Your Name *" />
      <input name="phone" type="tel" aria-label="Phone number" placeholder="Phone Number *" />
      <select name="service" aria-label="Select service">
        <option value="">Select Service</option>
        {services.map((service) => (
          <option key={service.slug}>{service.name}</option>
        ))}
      </select>
      <textarea name="message" aria-label="Your message" placeholder="Your Message *" />
      <div className="err" role="alert">{error}</div>
      <div className="ok" role="status">{success}</div>
      <button type="submit" className="btn" disabled={busy}>
        Send Message <i className="fa-solid fa-arrow-right" />
      </button>
    </form>
  );
}

export function ContactPageForm() {
  const [city] = useCity();
  const { busy, error, success, onSubmit } = useFormSubmit('/api/leads', THANKS, { type: 'contact' });

  return (
    <form noValidate onSubmit={onSubmit}>
      <Honeypot />
      <div className="row2">
        <label className="fld">
          Your Name *<input name="name" autoComplete="name" placeholder="Enter your name" />
        </label>
        <label className="fld">
          Phone Number *<input name="phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" />
        </label>
      </div>
      <div className="row2">
        <label className="fld">
          Email Address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" />
        </label>
        <label className="fld">
          Select Service
          <select name="service">
            <option value="">Choose a service</option>
            {services.map((service) => (
              <option key={service.slug}>{service.name}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="fld">
        Your City
        <select name="city" key={city} defaultValue={city}>
          {site.cities.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      <label className="fld">
        Your Message *<textarea name="message" placeholder="Tell us about the problem with your appliance" />
      </label>
      <div className="err" role="alert">{error}</div>
      <div className="ok" role="status">{success}</div>
      <button type="submit" className="btn" disabled={busy}>
        Send Message <i className="fa-solid fa-arrow-right" />
      </button>
    </form>
  );
}
