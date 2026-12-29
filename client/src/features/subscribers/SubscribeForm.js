'use client';

import Honeypot from '@/shared/api/Honeypot';
import useFormSubmit from '@/shared/api/useFormSubmit';

export default function SubscribeForm() {
  const { busy, error, success, onSubmit } = useFormSubmit('/api/subscribers', 'Subscribed! Thank you.');

  return (
    <form className="subf" noValidate onSubmit={onSubmit}>
      <Honeypot />
      <input name="email" type="email" aria-label="Email address" autoComplete="email" placeholder="Enter Your Email Address" />
      <input name="phone" type="tel" aria-label="Mobile number" autoComplete="tel" placeholder="+91 Enter Mobile Number" />
      <button type="submit" className="btn" disabled={busy}>
        Subscribe <i className="fa-solid fa-arrow-right" />
      </button>
      <p className="err serr" role="alert">{error}</p>
      <p role="status" style={{ color: '#7ee2a0', width: '100%' }}>{success}</p>
    </form>
  );
}
