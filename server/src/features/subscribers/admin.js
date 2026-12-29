const router = require('express').Router();
const pool = require('../../shared/db/pool');
const { requireAdmin } = require('../auth');

const list = async () => (await pool.query('SELECT * FROM subscribers ORDER BY id DESC'))[0];
// A leading = + - @ would run as a formula when the file is opened in Excel.
const cell = (v) => `"${String(v ?? '').replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;

router.use(requireAdmin);
router.get('/', async (req, res) => res.json(await list()));
router.get('/export.csv', async (req, res) => {
  const lines = (await list()).map((r) => [r.email, r.phone, r.created_at.toISOString()].map(cell).join(','));
  res.attachment('subscribers.csv').send(['email,phone,signed_up', ...lines].join('\n'));
});
module.exports = router;
