import { Pool } from 'pg';


const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const query = async (text: string, params?: any[]) => {
  if (!process.env.DATABASE_URL) {
    throw new Error(' Error Fatal: DATABASE_URL no está definida.');
  }

  return pool.query(text, params);
};