const router = require('express').Router();
const express = require('express');
const crypto = require('node:crypto');
const fs = require('node:fs/promises');
const path = require('node:path');
const sanitize = require('sanitize-html');
const { z } = require('zod');
const pool = require('../../shared/db/pool');
const env = require('../../shared/config/env');
const validate = require('../../shared/middleware/validate');
const { requireAdmin } = require('../auth');
const service = require('./service');

const text = (max) => z.string().trim().max(max).default('');
const slugify = (v) => v.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 120);
const schema = z.object({
  title: z.string().trim().min(3, 'Enter a title.').max(300),
  slug: text(160),
  category: text(100),
  summary: text(1000),
  content: z.string().min(1, 'Write the article.').max(500000),
  image: text(500),
  image_alt: text(300),
  author: text(100),
  status: z.enum(['draft', 'published']),
  meta_title: text(300),
  meta_description: text(500),
  keyword: text(200),
  canonical: z.union([z.literal(''), z.url('Canonical must be a full address.')]).default(''),
  robots: text(200),
  faq: z.array(z.tuple([z.string().max(300), z.string().max(2000)])).max(30).default([]),
});

router.use(requireAdmin);

router.get('/', async (req, res) => {
  const [rows] = await pool.query('SELECT id, title, slug, status, updated_at FROM posts ORDER BY updated_at DESC');
  res.json(rows);
});
router.get('/:id', async (req, res) => {
  const [[post]] = await pool.execute(`${service.SELECT} WHERE p.id = ?`, [req.params.id]);
  if (!post) return res.status(404).json({ error: 'Not found' });
  if (typeof post.faq === 'string') post.faq = JSON.parse(post.faq);
  res.json(post);
});

async function save(req, res) {
  const d = req.body;
  const slug = slugify(d.slug || d.title);
  if (!slug) return res.status(400).json({ fields: [{ message: 'Enter a slug using English letters.' }] });
  let categoryId = null;
  if (d.category) {
    const [r] = await pool.execute('INSERT INTO categories (name, slug) VALUES (?, ?) ON DUPLICATE KEY UPDATE id = LAST_INSERT_ID(id)', [d.category, slugify(d.category) || crypto.randomUUID()]);
    categoryId = r.insertId;
  }
  const content = sanitize(d.content, {
    allowedTags: sanitize.defaults.allowedTags.concat('img'),
    allowedAttributes: { a: ['href', 'target', 'rel'], img: ['src', 'alt', 'width', 'height'] },
  });
  const row = {
    ...d,
    slug,
    content,
    category_id: categoryId,
    faq: JSON.stringify(d.faq),
    read_mins: Math.max(1, Math.round(sanitize(content, { allowedTags: [] }).split(/\s+/).length / 200)),
  };
  delete row.category;
  const columns = Object.keys(row);
  const values = Object.values(row);
  // The first publish sets the date; later edits keep it.
  const published = d.status === 'published' ? 'COALESCE(published_at, NOW())' : 'published_at';
  try {
    if (req.params.id) {
      await pool.execute(`UPDATE posts SET ${columns.map((c) => `${c} = ?`).join(', ')}, published_at = ${published} WHERE id = ?`, [...values, req.params.id]);
    } else {
      await pool.execute(
        `INSERT INTO posts (${columns.join(', ')}, published_at) VALUES (${columns.map(() => '?').join(', ')}, ${d.status === 'published' ? 'NOW()' : 'NULL'})`,
        values,
      );
    }
  } catch (error) {
    if (error.code !== 'ER_DUP_ENTRY') throw error;
    return res.status(400).json({ fields: [{ message: 'Another post already uses this slug.' }] });
  }
  res.json({ ok: true });
}
router.post('/', validate(schema), save);
router.put('/:id', validate(schema), save);
router.delete('/:id', async (req, res) => {
  await pool.execute('DELETE FROM posts WHERE id = ?', [req.params.id]);
  res.json({ ok: true });
});

// The file type is read from its first bytes, not trusted from the browser.
const upload = [
  requireAdmin,
  express.raw({ type: 'image/*', limit: '2mb' }),
  async (req, res) => {
    const b = req.body;
    const type =
      !Buffer.isBuffer(b) ? null
      : b.subarray(0, 3).toString('hex') === 'ffd8ff' ? 'jpg'
      : b.subarray(0, 4).toString('hex') === '89504e47' ? 'png'
      : b.subarray(8, 12).toString() === 'WEBP' ? 'webp'
      : null;
    if (!type) return res.status(400).json({ error: 'Use a JPG, PNG or WebP image.' });
    const name = `${crypto.randomUUID()}.${type}`;
    await fs.writeFile(path.join(env.uploadsDir, name), b);
    res.json({ url: `/uploads/${name}` });
  },
];

module.exports = { postRoutes: router, upload, blogService: service };
