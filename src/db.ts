import 'dotenv/config';
import mysql from 'mysql2/promise';
export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: process.env.DB_SSL === 'true' ? { minVersion: 'TLSv1.2' } : undefined,
  waitForConnections: true,
  connectionLimit: 10,
});
export async function testConnection(): Promise<void> {
  try {
    const conn = await pool.getConnection();
    console.log('Database connected');
    conn.release();
  } catch (err) {
    console.error('Database connection failed:', (err as Error).message);
  }
}