const fs = require('node:fs/promises');
const path = require('node:path');
const mysql = require('mysql2/promise');
const env = require('../shared/config/env');

async function main() {
  const sql = await fs.readFile(path.join(__dirname, '../shared/db/schema.sql'), 'utf8');
  const connection = await mysql.createConnection({ ...env.db, multipleStatements: true });
  try {
    await connection.query(sql);
    // Columns added after the first release. "Already exists" is fine.
    await connection.query('ALTER TABLE leads ADD COLUMN email VARCHAR(190) AFTER phone').catch((error) => {
      if (error.code !== 'ER_DUP_FIELDNAME') throw error;
    });
    const [rows] = await connection.query('SHOW TABLES');
    console.log('Tables ready:', rows.map((row) => Object.values(row)[0]).join(', '));
  } finally {
    await connection.end();
  }
}

main().catch((error) => {
  console.error('Database setup failed:', error.code || '', error.message);
  process.exit(1);
});
