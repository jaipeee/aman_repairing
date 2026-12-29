'use client';

import { useEffect, useState } from 'react';
import api from './api';

function Lead({ lead }) {
  const [status, setStatus] = useState(lead.status);
  const [notes, setNotes] = useState(lead.notes || '');
  const [message, setMessage] = useState('');
  const save = () => api(`/api/admin/leads/${lead.id}`, 'PATCH', { status, notes }).then(() => setMessage('Saved'), (e) => setMessage(e.message));
  return (
    <article className="card">
      <b>{lead.name}</b> <a href={`tel:+91${lead.phone}`}>{lead.phone}</a>
      <p>{[lead.type, lead.city, lead.service, lead.preferred_time, lead.email, new Date(lead.created_at).toLocaleString('en-IN')].filter(Boolean).join(', ')}</p>
      {lead.message && <p>{lead.message}</p>}
      <div className="row">
        <select aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value)}>
          {['new', 'contacted', 'closed'].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <input aria-label="Notes" placeholder="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
        <button type="button" onClick={save}>Save</button>
        <span role="status">{message}</span>
      </div>
    </article>
  );
}

export default function Leads() {
  const [leads, setLeads] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    api('/api/admin/leads').then(setLeads, (e) => setError(e.message));
  }, []);
  return (
    <div className="box wide">
      <h1>Enquiries</h1>
      <div className="err" role="alert">{error}</div>
      {leads?.length === 0 && <p>No enquiries yet.</p>}
      {leads?.map((lead) => (
        <Lead key={lead.id} lead={lead} />
      ))}
    </div>
  );
}
