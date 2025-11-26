import dotenv from 'dotenv';
dotenv.config();

export const {
  NODE_ENV = 'development',
  PORT = 3000,
  DB_USER,
  DB_HOST,
  DB_NAME,
  DB_PASSWORD,
  DB_PORT = 5432,
  JWT_SECRET,
  JWT_EXPIRES_IN = '24h',
  COOKIE_MAX_AGE = 86400000
} = process.env;

export const IS_PRODUCTION = NODE_ENV === 'production';