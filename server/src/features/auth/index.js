const router = require('express').Router();
const crypto = require('node:crypto');
const bcrypt = require('bcryptjs');
const rateLimit = require('express-rate-limit');
const pool = require('../../shared/db/pool');

const DAY = 24 * 60 * 60 * 1000;
// No default secret: without one, nobody can log in.
const sign = (text) => {
  const secret = process.env.SESSION_SECRET || '';
  if (secret.length < 32) throw new Error('Set SESSION_SECRET (32+ characters) in .env');
  return crypto.createHmac('sha256', secret).update(text).digest('base64url');
};
const cookie = (value, maxAge) =>
  `session=${value}; HttpOnly; SameSite=Strict; Path=/api; Max-Age=${maxAge / 1000}` +
  (process.env.NODE_ENV === 'production' ? '; Secure' : '');

function requireAdmin(req, res, next) {
  const [id, expires, mac] = (/(?:^|; )session=([^;]+)/.exec(req.headers.cookie || '')?.[1] || '').split('.');
  const good = mac && Buffer.from(sign(`${id}.${expires}`));
  if (good && good.length === Buffer.from(mac).length && crypto.timingSafeEqual(good, Buffer.from(mac)) && Date.now() < Number(expires)) return next();
  res.status(401).json({ error: 'Please log in' });
}

router.post('/login', rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, message: { error: 'Too many attempts. Try later.' } }), async (req, res) => {
  const { email = '', password = '' } = req.body || {};
  const [[admin]] = await pool.execute('SELECT id, password_hash FROM admins WHERE email = ?', [String(email)]);
  if (!admin || !(await bcrypt.compare(String(password), admin.password_hash))) {
    return res.status(401).json({ error: 'Wrong email or password' });
  }
  const body = `${admin.id}.${Date.now() + DAY}`;
  res.set('Set-Cookie', cookie(`${body}.${sign(body)}`, DAY)).json({ ok: true });
});
router.post('/logout', (req, res) => res.set('Set-Cookie', cookie('', 0)).json({ ok: true }));

module.exports = { authRoutes: router, requireAdmin };
