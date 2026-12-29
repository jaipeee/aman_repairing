const next = require('next');
const path = require('node:path');
const env = require('./shared/config/env');
const { getSettings } = require('./features/settings');
const createApp = require('./app');
const { blogService } = require('./features/blog');

// Next.js pages run in this process and read the blog through this.
globalThis.blog = blogService;
globalThis.settings = getSettings;

async function start() {
  const web = next({ dev: env.isDev, dir: path.join(env.rootDir, 'client') });
  await web.prepare();

  const app = createApp();
  // Anything Express did not handle is a Next.js page or asset.
  const handle = web.getRequestHandler();
  app.use((req, res) => handle(req, res));

  const server = app.listen(env.port, (error) => {
    if (error) throw error;
    console.log(`Ready on http://localhost:${env.port}`);
  });
  // Lets Next.js hot reload work in development.
  if (env.isDev) server.on('upgrade', web.getUpgradeHandler());
}

start().catch((error) => {
  console.error(error);
  process.exit(1);
});
