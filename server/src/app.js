// Express only: no Next.js here, so it can run on its own on a VPS later.
const express = require('express');
const helmet = require('helmet');
const env = require('./shared/config/env');
const { healthRoutes } = require('./features/health');
const { leadRoutes } = require('./features/leads');
const { subscriberRoutes } = require('./features/subscribers');
const { authRoutes } = require('./features/auth');
const { postRoutes, upload } = require('./features/blog');
const leadAdmin = require('./features/leads/admin');
const subscriberAdmin = require('./features/subscribers/admin');
const { settingsRoutes } = require('./features/settings');
const { apiNotFound, errorHandler } = require('./shared/middleware/errors');

module.exports = function createApp() {
  const app = express();
  app.disable('x-powered-by');
  // Needed so rate limits see the visitor's IP behind the host's proxy.
  app.set('trust proxy', env.trustProxy);
  // Inline scripts are allowed because Next.js needs them; other sites' scripts are blocked.
  app.use(
    helmet({
      contentSecurityPolicy: {
        useDefaults: false,
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'", "'unsafe-inline'", ...(env.isDev ? ["'unsafe-eval'"] : [])],
          styleSrc: ["'self'", "'unsafe-inline'"],
          imgSrc: ["'self'", 'data:', 'https:'],
          fontSrc: ["'self'", 'data:'],
          connectSrc: ["'self'", ...(env.isDev ? ['ws:'] : [])],
          frameSrc: ['https://www.google.com'],
          objectSrc: ["'none'"],
          baseUri: ["'self'"],
          formAction: ["'self'"],
          frameAncestors: ["'self'"],
        },
      },
      // Do not force HTTPS on other subdomains of the owner's domain.
      strictTransportSecurity: { includeSubDomains: false },
      referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    }),
  );

  app.use('/api', express.json({ limit: '1mb' }));
  app.use('/api/health', healthRoutes);
  app.use('/api/leads', leadRoutes);
  app.use('/api/subscribers', subscriberRoutes);
  app.use('/api/auth', authRoutes);
  app.use('/api/admin/posts', postRoutes);
  app.post('/api/admin/upload', upload);
  app.use('/api/admin/leads', leadAdmin);
  app.use('/api/admin/subscribers', subscriberAdmin);
  app.use('/api/admin/settings', settingsRoutes);
  app.use('/api', apiNotFound);

  app.use('/uploads', express.static(env.uploadsDir, { fallthrough: false }));
  app.use(errorHandler);
  return app;
};
