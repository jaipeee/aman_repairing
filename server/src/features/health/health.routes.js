const router = require('express').Router();
const pool = require('../../shared/db/pool');

router.get('/', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'ok' });
  } catch (error) {
    console.error('Database check failed:', error.code || error.message);
    res.status(503).json({ status: 'error', database: 'error' });
  }
});

module.exports = router;
