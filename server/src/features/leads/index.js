const router = require('express').Router();
const { z } = require('zod');
const pool = require('../../shared/db/pool');
const validate = require('../../shared/middleware/validate');
const { phone, limiter, honeypot } = require('../../shared/middleware/formGuard');

const name = z.string({ error: 'Enter your name.' }).trim().min(2, 'Enter your name.').max(100);
const optional = (max) => z.string().trim().max(max).optional();
const common = { name, phone, city: optional(60) };

const schema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('callback'), ...common, preferredTime: optional(60) }),
  z.object({
    type: z.literal('contact'),
    ...common,
    service: optional(100),
    email: z.union([z.literal(''), z.email('Enter a valid email address.').max(190)]).optional(),
    message: z.string({ error: 'Enter your message.' }).trim().min(1, 'Enter your message.').max(2000),
  }),
]);

router.post('/', limiter(), honeypot, validate(schema), async (req, res) => {
  const d = req.body;
  await pool.execute(
    'INSERT INTO leads (type, name, phone, email, service, city, preferred_time, message) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [d.type, d.name, d.phone, d.email || null, d.service || null, d.city || null, d.preferredTime || null, d.message || null],
  );
  res.status(201).json({ ok: true });
});

module.exports = { leadRoutes: router };
