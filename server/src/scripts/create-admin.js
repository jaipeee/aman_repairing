// npm run admin:create -- you@example.com "a long password"   (also resets a password)
const bcrypt = require('bcryptjs');
const pool = require('../shared/db/pool');

async function main() {
  const [email, password] = process.argv.slice(2);
  if (!email?.includes('@') || !password || password.length < 10) throw new Error('Give an email and a password of 10+ characters');
  await pool.execute(
    'INSERT INTO admins (name, email, password_hash) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash)',
    ['Admin', email, await bcrypt.hash(password, 12)],
  );
  console.log('Admin saved:', email);
}

main()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
