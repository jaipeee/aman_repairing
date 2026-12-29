'use client';

import { useEffect, useState } from 'react';
import api from './api';

export default function Dashboard() {
  const [counts, setCounts] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    Promise.all(['leads', 'posts', 'subscribers'].map((n) => api(`/api/admin/${n}`))).then(
      ([leads, posts, subs]) => setCounts([['New enquiries', leads.filter((l) => l.status === 'new').length], ['Posts', posts.length], ['Subscribers', subs.length]]),
      (e) => setError(e.message),
    );
  }, []);
  return (
    <div className="box wide">
      <h1>Dashboard</h1>
      <div className="err" role="alert">{error}</div>
      {counts?.map(([label, n]) => (
        <p key={label}>{label}: <b>{n}</b></p>
      ))}
    </div>
  );
}
