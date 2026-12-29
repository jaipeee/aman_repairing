const router = require('express').Router();
const { z } = require('zod');
const pool = require('../../shared/db/pool');
const validate = require('../../shared/middleware/validate');
const { phone, limiter, honeypot } = require('../../shared/middleware/formGuard');

const schema = z.object({ email: z.email('Enter a valid email address.').max(190), phone });

router.post('/', limiter(), honeypot, validate(schema), async (req, res) => {
  // A repeat sign-up keeps the first record.
  await pool.execute('INSERT INTO subscribers (email, phone) VALUES (?, ?) ON DUPLICATE KEY UPDATE id = id', [
    req.body.email.toLowerCase(),
    req.body.phone,
  ]);
  res.status(201).json({ ok: true });
});

module.exports = { subscriberRoutes: router };
