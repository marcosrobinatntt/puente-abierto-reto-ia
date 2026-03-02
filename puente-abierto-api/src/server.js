require('dotenv').config();
const app = require('./app');
const pool = require('./config/database');
const { port, nodeEnv } = require('./config/env');
const logger = require('./utils/logger');

async function startServer() {
  try {
    await pool.query('SELECT 1');
    logger.info('✅ Base de datos operativa');

    if (nodeEnv === 'development') {
      logger.info('🌱 Ejecutando seed profesional...');
      await require('./database/seed')();
    }

    app.listen(port, () => {
      logger.info(`🚀 Servidor ejecutándose en puerto ${port}`);
    });

  } catch (error) {
    logger.error('❌ No se pudo conectar a la base de datos o seed falló.', error);
    process.exit(1);
  }
}

startServer();
