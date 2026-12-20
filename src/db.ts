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
    const [info] = await conn.query("SELECT DATABASE() AS db, @@hostname AS host, @@port AS port, @@version AS version");
    console.log("Connected to:", info);
    conn.release();
  } catch (err) {
    console.error('Database connection failed:', (err as Error).message);
  }
}


// import mysql from 'mysql2/promise';

// export const pool = mysql.createPool({
//   host: '172.24.160.1',
//   //  host:'127.0.0.1',
//   user: 'nodeuser',
//   password: 'mypassword',
//   database: 'schooldb',
//   waitForConnections: true,
//   connectionLimit: 10,
//   allowPublicKeyRetrieval: true,
// });

// export async function testConnection(): Promise<void> {
//   try {
//     const conn = await pool.getConnection();
//     console.log('Database connected');
//     const [info] = await conn.query("SELECT DATABASE() AS db, @@hostname AS host, @@port AS port, @@version AS version");
//     console.log("Connected to:", info);
//     conn.release();
//   } catch (err) {
//     console.error('Database connection failed:', (err as Error).message);
//   }
// }
