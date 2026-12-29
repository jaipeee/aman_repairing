const router = require('express').Router();
const { z } = require('zod');
const pool = require('../../shared/db/pool');
const validate = require('../../shared/middleware/validate');
const { requireAdmin } = require('../auth');

router.use(requireAdmin);
router.get('/', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM leads ORDER BY created_at DESC, id DESC LIMIT 500');
  res.json(rows);
});
const schema = z.object({ status: z.enum(['new', 'contacted', 'closed']), notes: z.string().max(2000) });
router.patch('/:id', validate(schema), async (req, res) => {
  await pool.execute('UPDATE leads SET status = ?, notes = ? WHERE id = ?', [req.body.status, req.body.notes, req.params.id]);
  res.json({ ok: true });
});
module.exports = router;
