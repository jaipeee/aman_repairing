'use client';

import { useEffect, useRef, useState } from 'react';
import Honeypot from '@/shared/api/Honeypot';
import useFormSubmit from '@/shared/api/useFormSubmit';
import useCity from '@/shared/city/useCity';
import './quickCall.css';

export default function QuickCallPanel() {
  const [open, setOpen] = useState(false);
  const [city] = useCity();
  const { busy, error, success, onSubmit } = useFormSubmit('/api/leads', 'Thank you! We will call you shortly.', {
    type: 'callback',
    city,
  });
  const tabRef = useRef(null);
  const nameRef = useRef(null);

  const close = () => {
    setOpen(false);
    tabRef.current.focus();
  };

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => nameRef.current.focus(), 380);
    const onKey = (e) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className={open ? 'qc open' : 'qc'}>
      <button ref={tabRef} type="button" className="qc-tab" aria-controls="qcPanel" aria-expanded={open} onClick={() => setOpen(true)}>
        <i className="fa-solid fa-phone-volume" />
        <span>Quick Call</span>
      </button>
      <div className="qc-overlay" onClick={close} />
      <aside id="qcPanel" className="qc-panel" role="dialog" aria-modal="true" aria-labelledby="qcTitle" inert={!open}>
        <button type="button" className="qc-x" aria-label="Close quick call form" onClick={close}>
          ×
        </button>
        <span className="tag">Quick Call</span>
        <h3 id="qcTitle">Request a Call Back</h3>
        <p>Leave your name and number and our team will call you shortly.</p>
        <form noValidate onSubmit={onSubmit}>
          <Honeypot />
          <label className="fld">
            Your Name *
            <input ref={nameRef} name="name" type="text" autoComplete="name" placeholder="Enter your name" />
          </label>
          <label className="fld">
            Phone Number *
            <input name="phone" type="tel" inputMode="numeric" autoComplete="tel" placeholder="+91 98765 43210" />
          </label>
          <div className="err" role="alert">{error}</div>
          <div className="ok" role="status">{success}</div>
          <button type="submit" className="btn" disabled={busy}>
            Call Me Back <i className="fa-solid fa-arrow-right" />
          </button>
        </form>
      </aside>
    </div>
  );
}
