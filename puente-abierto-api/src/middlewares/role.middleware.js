const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      const userRole = req.user.role;

      if (!allowedRoles.includes(userRole)) {
        return res.status(403).json({
          message: 'Acceso denegado: permisos insuficientes'
        });
      }

      next();
    } catch (error) {
      return res.status(500).json({
        message: 'Error verificando permisos'
      });
    }
  };
};

module.exports = roleMiddleware;