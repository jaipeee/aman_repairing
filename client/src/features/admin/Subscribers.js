'use client';

import { useEffect, useState } from 'react';
import api from './api';

export default function Subscribers() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    api('/api/admin/subscribers').then(setRows, (e) => setError(e.message));
  }, []);
  return (
    <div className="box wide">
      <h1>Subscribers</h1>
      <p><a className="btn" href="/api/admin/subscribers/export.csv">Download CSV</a></p>
      <div className="err" role="alert">{error}</div>
      {rows?.length === 0 && <p>No subscribers yet.</p>}
      {rows?.map((r) => (
        <p className="row" key={r.id}><b>{r.email}</b><span>{r.phone}</span></p>
      ))}
    </div>
  );
}
