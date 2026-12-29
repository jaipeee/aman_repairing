'use client';

import { useSite } from '@/shared/config/SiteProvider';
import { useState } from 'react';

// Posts a form as JSON. `success` is only set once the server has saved it.
export default function useFormSubmit(url, successText, extra) {
  const site = useSite();
  const [state, setState] = useState({ busy: false, error: '', success: '' });
  const done = (error, success = '') => setState({ busy: false, error, success });

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const body = { ...Object.fromEntries(new FormData(form)), ...extra };
    setState({ busy: true, error: '', success: '' });
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        const message = data.fields?.[0]?.message || (res.status === 429 && data.error);
        if (!message) throw new Error('Request failed');
        return done(message);
      }
      form.reset();
      done('', successText);
    } catch {
      done(`Could not send. Please call ${site.phone}.`);
    }
  };

  return { ...state, onSubmit };
}
