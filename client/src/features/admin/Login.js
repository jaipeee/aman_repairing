'use client';

import { useState } from 'react';
import api from './api';

export default function Login() {
  const [error, setError] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    try {
      await api('/api/auth/login', 'POST', Object.fromEntries(new FormData(e.target)));
      window.location.assign('/admin/posts');
    } catch (err) {
      setError(err.message);
    }
  };
  return (
    <form className="box" onSubmit={submit}>
      <h1>Admin login</h1>
      <label className="fld">Email<input name="email" type="email" required /></label>
      <label className="fld">Password<input name="password" type="password" required /></label>
      <div className="err" role="alert">{error}</div>
      <button className="btn">Log in</button>
    </form>
  );
}
