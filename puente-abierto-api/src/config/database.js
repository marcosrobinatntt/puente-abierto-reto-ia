const { Pool } = require('pg');
const { db: dbConfig } = require('./env');
const logger = require('../utils/logger');

const pool = new Pool({
  host: dbConfig.host,
  port: dbConfig.port,
  user: dbConfig.user,
  password: String(dbConfig.password),
  database: dbConfig.database
});

pool.on('connect', () => {
  logger.info('✅ Conectado a PostgreSQL');
});

pool.on('error', (err) => {
  logger.error('❌ Error inesperado en PostgreSQL', err);
  process.exit(1);
});

module.exports = pool;
