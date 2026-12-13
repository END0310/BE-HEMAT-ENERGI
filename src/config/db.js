const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'hemat_energi',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  timezone: '+07:00',
    ssl:
    process.env.DB_SSL === 'true' ||
    (process.env.DB_SSL !== 'false' &&
      process.env.DB_HOST &&
      !['127.0.0.1', 'localhost'].includes(process.env.DB_HOST))
      ? { minVersion: 'TLSv1.2', rejectUnauthorized: true }
      : undefined,
});

async function testDatabaseConnection() {
  try {
    const conn = await pool.getConnection();
    await conn.ping();
    conn.release();
    console.log(`[DB] Terhubung ke MySQL (${process.env.DB_NAME || 'hemat_energi'})`);
    return true;
  } catch (err) {
    console.warn(`[DB] Peringatan: Belum terhubung ke MySQL (${err.message}).`);
    console.warn('     Pastikan MySQL (XAMPP/Laragon) sudah dinyalakan dan backend/schema.sql sudah dijalankan.');
    return false;
  }
}

module.exports = {
  pool,
  testDatabaseConnection,
};
