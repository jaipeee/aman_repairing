const rateLimit = require('express-rate-limit');
const { z } = require('zod');

const phone = z
  .string({ error: 'Enter your mobile number.' })
  .transform((v) => v.replace(/[\s-]/g, '').replace(/^(\+91|91(?=\d{10}$)|0)/, ''))
  .pipe(z.string().regex(/^[6-9]\d{9}$/, 'Enter a 10-digit mobile number.'));

const limiter = () =>
  rateLimit({ windowMs: 10 * 60 * 1000, limit: 10, message: { error: 'Too many requests. Please call us instead.' } });

// Bots fill the hidden "website" field. Answer as if it worked and save nothing.
const honeypot = (req, res, next) => (req.body?.website ? res.status(201).json({ ok: true }) : next());

module.exports = { phone, limiter, honeypot };
