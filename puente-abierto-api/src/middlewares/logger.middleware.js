function loggerMiddleware(req, res, next) {
  const start = Date.now();
  res.on('finish', () => {
    const elapsed = Date.now() - start;
    const log = `[${req.method}] ${req.originalUrl} - ${res.statusCode} (${elapsed}ms)`;
    // eslint-disable-next-line no-console
    console.log(log);
  });
  next();
}

module.exports = loggerMiddleware;
