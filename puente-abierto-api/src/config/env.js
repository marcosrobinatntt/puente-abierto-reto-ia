const REQUIRED_VARS = [
  'PORT',
  'DB_HOST',
  'DB_PORT',
  'DB_USER',
  'DB_PASSWORD',
  'DB_NAME',
  'ACCESS_TOKEN_SECRET',
  'NODE_ENV'
];

function getEnvVar(key) {
  const val = process.env[key];
  if (val === undefined || val === null || val === '') {
    throw new Error(`[Config] Falta variable de entorno obligatoria: ${key}`);
  }
  return val;
}

// Lanzar error instantáneo si falta alguna requerida
for (const key of REQUIRED_VARS) {
  getEnvVar(key);
}

const env = {
  port: Number(getEnvVar('PORT')),
  nodeEnv: getEnvVar('NODE_ENV'),
  db: {
    host: getEnvVar('DB_HOST'),
    port: Number(getEnvVar('DB_PORT')),
    user: getEnvVar('DB_USER'),
    password: String(getEnvVar('DB_PASSWORD')),
    database: getEnvVar('DB_NAME')
  },
  jwtSecret: getEnvVar('ACCESS_TOKEN_SECRET')
};

module.exports = env;
