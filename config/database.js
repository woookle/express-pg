import pg from 'pg';
import { DB_USER, DB_HOST, DB_NAME, DB_PASSWORD, DB_PORT } from './constants.js';

const { Pool } = pg;

const pool = new Pool({
  user: DB_USER,
  host: DB_HOST,
  database: DB_NAME,
  password: DB_PASSWORD,
  port: DB_PORT,
});

pool.on('connect', () => {
  console.log('Подключение postgresql успешно установлено!');
});

pool.on('error', (err) => {
  console.error('Ошибка подключения:', err);
});


const testConnection = async () => {
  try {
    const result = await pool.query('SELECT NOW()');
    console.log('PostgreSQL подключен:', result.rows[0].now);
  } catch (error) {
    console.error('PostgreSQL ошибка подключения:', error.message);
  }
};

testConnection();

export const query = (text, params) => pool.query(text, params);
export const getClient = () => pool.connect();

export default pool;