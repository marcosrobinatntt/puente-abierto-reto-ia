function errorMiddleware(err, req, res, next) {
  const nodeEnv = process.env.NODE_ENV || 'development';
  const response = {
    message:
      nodeEnv === 'production'
        ? 'Ha ocurrido un error inesperado. Por favor, contacte al administrador.'
        : err.message || 'Error interno del servidor'
  };
  // Solo en desarrollo adjunta error completo
  if (nodeEnv !== 'production' && err.stack) {
    response.error = err.stack;
  }
  res.status(err.status || err.statusCode || 500).json(response);
}

module.exports = errorMiddleware;
