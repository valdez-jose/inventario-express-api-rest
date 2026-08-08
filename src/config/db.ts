import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

export const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME,
});

// Probar conexión inicial
pool.connect()
  .then(client => {
    console.log('✅ Conectado exitosamente a PostgreSQL');
    client.release();
  })
  .catch(err => {
    console.error('❌ Error de conexión a PostgreSQL:', err.message);
  });