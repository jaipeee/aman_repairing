const path = require('node:path');

const rootDir = path.resolve(__dirname, '../../../..');
require('dotenv').config({ path: path.join(rootDir, '.env'), quiet: true });

module.exports = {
  rootDir,
  uploadsDir: path.join(rootDir, 'server/uploads'),
  isDev: process.env.NODE_ENV !== 'production',
  port: process.env.PORT || 3000,
  trustProxy: Number(process.env.TRUST_PROXY ?? (process.env.NODE_ENV === 'production' ? 1 : 0)),
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  },
};
