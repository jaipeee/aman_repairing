# Aman Repairing

Next.js + Express in one Node.js app. Needs Node.js 22 or 24.

## Run on your computer
1. `npm install`
2. Copy `.env.example` to `.env`
3. Create the database and a user (in phpMyAdmin or the MySQL shell):
   ```sql
   CREATE DATABASE aman_repairing CHARACTER SET utf8mb4;
   CREATE USER 'aman'@'localhost' IDENTIFIED BY 'choose-a-password';
   GRANT ALL PRIVILEGES ON aman_repairing.* TO 'aman'@'localhost';
   ```
4. Put the same details in `.env`
5. `npm run db:setup`
6. `npm run dev`
7. Open http://localhost:3000. To check the database, open http://localhost:3000/api/health

## Production
`npm run build`, then `npm start`.

On cPanel: set the startup file to `server.js`, the application mode to Production,
upload the project including `client/.next` and `client/public` (not `node_modules`), then run "NPM Install".

## Structure
- `client/src/app` routes only
- `client/src/features` one folder per feature
- `server/src/features` one folder per feature
- `server/src/shared` config and middleware
- `client/src/shared` will be added when two features share something

## Admin
Set `SESSION_SECRET` in `.env`, then `npm run admin:create -- you@example.com "long password"`. Log in at `/admin/login`.
Back up `server/uploads` and keep it when you upload a new version.
