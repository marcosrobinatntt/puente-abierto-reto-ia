const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/env');
const logger = require('../utils/logger');

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: 'Token no proporcionado' });
    }

    const token = authHeader.split(' ')[1];

    jwt.verify(token, jwtSecret, (err, decoded) => {
      if (err) {
        if (err.name === 'TokenExpiredError') {
          return res.status(401).json({ message: 'Token expirado. Por favor inicia sesión de nuevo.' });
        } else {
          logger.error('Error de autenticación JWT:', err.message);
          return res.status(403).json({ message: 'Token inválido' });
        }
      }
      req.user = decoded;
      next();
    });

  } catch (error) {
    logger.error('Error inesperado de autenticación:', error);
    return res.status(401).json({ message: 'Token inválido o expirado' });
  }
};

module.exports = authMiddleware;
