# Launch on shared hosting (cPanel)

1. Create a MySQL database and user in cPanel. Import `server/src/shared/db/schema.sql` in phpMyAdmin.
2. On your computer run `npm run build`.
3. Upload the project, including `client/.next` and `client/public`, without `node_modules` and `.env`.
4. In "Setup Node.js App": Node 22 or 24, mode Production, startup file `server.js`.
5. Add the variables from `.env.example` with real values. `SITE_URL` is your `https://` address. Use a new `SESSION_SECRET`.
6. Run "NPM Install", create the admin (`npm run admin:create -- email "password"`), then start the app.
7. Turn on SSL (AutoSSL) and "Force HTTPS".

## Check after launch
- Send each form once and find it in Admin.
- Log in, publish a test post with an image, then delete it.
- Open `/sitemap.xml`, `/robots.txt` and an old address such as `/about.html`.
- If all visitors seem to share the form limit, set `TRUST_PROXY=2`.

## Backups
Schedule a daily database backup and also copy `server/uploads`. Test a restore once.
Never delete `server/uploads` when uploading a new version.
