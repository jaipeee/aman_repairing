const pool = require('../../shared/db/pool');

const SELECT = `SELECT p.*, c.name AS category, c.slug AS category_slug FROM posts p LEFT JOIN categories c ON c.id = p.category_id`;

async function listPublished({ q = '', category = '', page = 1, size = 9 } = {}) {
  const where = [`p.status = 'published'`];
  const args = [];
  if (q) {
    where.push('(p.title LIKE ? OR p.summary LIKE ?)');
    args.push(`%${q}%`, `%${q}%`);
  }
  if (category) {
    where.push('c.slug = ?');
    args.push(category);
  }
  const offset = (Math.max(1, Math.floor(page) || 1) - 1) * size;
  // One extra row tells us whether there is another page.
  const [rows] = await pool.query(`${SELECT} WHERE ${where.join(' AND ')} ORDER BY p.published_at DESC, p.id DESC LIMIT ? OFFSET ?`, [...args, size + 1, offset]);
  return { posts: rows.slice(0, size), more: rows.length > size };
}

async function getPublished(slug) {
  const [[post]] = await pool.execute(`${SELECT} WHERE p.slug = ? AND p.status = 'published'`, [slug]);
  if (post && typeof post.faq === 'string') post.faq = JSON.parse(post.faq);
  return post || null;
}

async function listCategories() {
  const [rows] = await pool.query(`SELECT DISTINCT c.name, c.slug FROM categories c JOIN posts p ON p.category_id = c.id AND p.status = 'published' ORDER BY c.name`);
  return rows;
}

module.exports = { SELECT, listPublished, getPublished, listCategories };
