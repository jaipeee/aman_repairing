const router = require('express').Router();
const { z } = require('zod');
const pool = require('../../shared/db/pool');
const validate = require('../../shared/middleware/validate');
const { requireAdmin } = require('../auth');

const link = z.union([z.literal(''), z.url({ protocol: /^https?$/, error: 'Social links must start with https://' })]);
const number = z.string().trim().regex(/^(\+?[\d\s-]{10,18})?$/, 'Check the phone and WhatsApp numbers.');
const schema = z.object({
  phone: number,
  whatsapp: number,
  email: z.union([z.literal(''), z.email('Check the email address.')]),
  address: z.string().trim().max(300),
  hours: z.string().trim().max(100),
  facebook: link,
  youtube: link,
  instagram: link,
  linkedin: link,
});

async function getSettings() {
  const [rows] = await pool.query('SELECT name, value FROM settings');
  return Object.fromEntries(rows.filter((r) => r.value).map((r) => [r.name, r.value]));
}

router.use(requireAdmin);
router.get('/', async (req, res) => res.json(await getSettings()));
router.put('/', validate(schema), async (req, res) => {
  await pool.query('REPLACE INTO settings (name, value) VALUES ?', [Object.entries(req.body)]);
  res.json({ ok: true });
});
module.exports = { settingsRoutes: router, getSettings };
