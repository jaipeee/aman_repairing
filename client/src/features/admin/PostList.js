'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import api from './api';

export default function PostList() {
  const [posts, setPosts] = useState(null);
  const [confirm, setConfirm] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/api/admin/posts').then(setPosts, (e) => setError(e.message));
  }, []);

  const remove = async (id) => {
    await api(`/api/admin/posts/${id}`, 'DELETE').then(() => setPosts((all) => all.filter((p) => p.id !== id)), (e) => setError(e.message));
  };
  const logout = () => api('/api/auth/logout', 'POST').then(() => window.location.assign('/admin/login'));

  return (
    <div className="box wide">
      <h1>Posts</h1>
      <p className="row">
        <Link className="btn" href="/admin/posts/new">New post</Link>
        <button type="button" onClick={logout}>Log out</button>
      </p>
      <div className="err" role="alert">{error}</div>
      {posts?.length === 0 && <p>No posts yet. Add your first one.</p>}
      {posts?.map((p) => (
        <p className="row" key={p.id}>
          <b>{p.title}</b>
          <span>{p.status}</span>
          <Link href={`/admin/posts/${p.id}`}>Edit</Link>
          <button type="button" onClick={() => (confirm === p.id ? remove(p.id) : setConfirm(p.id))}>
            {confirm === p.id ? 'Click again to delete' : 'Delete'}
          </button>
        </p>
      ))}
    </div>
  );
}
