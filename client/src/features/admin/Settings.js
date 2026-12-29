'use client';

import { useEffect, useState } from 'react';
import api from './api';

const names = ['phone', 'whatsapp', 'email', 'address', 'hours', 'facebook', 'youtube', 'instagram', 'linkedin'];

export default function Settings() {
  const [values, setValues] = useState(null);
  const [message, setMessage] = useState('');
  useEffect(() => {
    api('/api/admin/settings').then((s) => setValues(Object.fromEntries(names.map((n) => [n, s[n] || '']))), (e) => setMessage(e.message));
  }, []);
  const save = (e) => {
    e.preventDefault();
    api('/api/admin/settings', 'PUT', values).then(() => setMessage('Saved'), (err) => setMessage(err.message));
  };
  return (
    <form className="box" onSubmit={save}>
      <h1>Settings</h1>
      <p>An empty field keeps the built-in default.</p>
      {values && names.map((n) => (
        <label className="fld" key={n}>
          {n[0].toUpperCase() + n.slice(1)}
          <input value={values[n]} onChange={(e) => setValues({ ...values, [n]: e.target.value })} />
        </label>
      ))}
      <div role="status">{message}</div>
      <button className="btn" disabled={!values}>Save settings</button>
    </form>
  );
}
