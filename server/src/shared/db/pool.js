const mysql = require('mysql2/promise');
const env = require('../config/env');

// Connects on first use. Kept small because shared hosting limits connections.
const pool = mysql.createPool({ ...env.db, charset: 'utf8mb4', connectionLimit: 5 });

module.exports = pool;
