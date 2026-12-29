/* eslint-disable @next/next/no-img-element */
'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import api from './api';

const fields = [
  ['title', 'Title'],
  ['slug', 'Slug (empty = made from title)'],
  ['category', 'Category'],
  ['author', 'Author'],
  ['summary', 'Summary', 3],
  ['content', 'Article (HTML: <h2>, <p>, <ul>, <a>)', 16],
  ['image_alt', 'Image description'],
  ['faq', 'FAQ, one per line: Question | Answer', 4],
  ['meta_title', 'Meta title'],
  ['meta_description', 'Meta description', 2],
  ['keyword', 'Focus keyword'],
  ['canonical', 'Canonical address'],
  ['robots', 'Robots (empty = index, follow)'],
];
const blank = { status: 'draft', image: '', ...Object.fromEntries(fields.map(([k]) => [k, ''])) };

export default function PostEditor({ id }) {
  const isNew = id === 'new';
  const [post, setPost] = useState(isNew ? blank : null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (isNew) return;
    api(`/api/admin/posts/${id}`).then(
      (p) => setPost(Object.fromEntries(Object.keys(blank).map((k) => [k, k === 'faq' ? (p.faq || []).map((q) => q.join(' | ')).join('\n') : (p[k] ?? '')]))),
      (e) => setMessage(e.message),
    );
  }, [id, isNew]);

  if (!post) return <p className="box">{message || 'Loading...'}</p>;
  const set = (key) => (e) => setPost({ ...post, [key]: e.target.value });

  const upload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const { url } = await api('/api/admin/upload', 'POST', file);
      setPost((p) => ({ ...p, image: url }));
    } catch (err) {
      setMessage(err.message);
    }
  };

  const save = async (e) => {
    e.preventDefault();
    const faq = post.faq.split('\n').filter((l) => l.includes('|')).map((l) => [l.slice(0, l.indexOf('|')).trim(), l.slice(l.indexOf('|') + 1).trim()]);
    try {
      await api(isNew ? '/api/admin/posts' : `/api/admin/posts/${id}`, isNew ? 'POST' : 'PUT', { ...post, faq });
      window.location.assign('/admin/posts');
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <form className="box wide" onSubmit={save}>
      <Link href="/admin/posts">Back to posts</Link>
      <h1>{isNew ? 'New post' : 'Edit post'}</h1>
      {fields.map(([key, label, rows]) => (
        <label className="fld" key={key}>
          {label}
          {rows ? <textarea rows={rows} value={post[key]} onChange={set(key)} /> : <input value={post[key]} onChange={set(key)} />}
        </label>
      ))}
      <label className="fld">Image (JPG, PNG or WebP, up to 2 MB)<input type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} /></label>
      {post.image && <img src={post.image} alt="" width={240} />}
      <label className="fld">
        Status
        <select value={post.status} onChange={set('status')}>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
      </label>
      <div className="err" role="alert">{message}</div>
      <button className="btn">Save post</button>
    </form>
  );
}
