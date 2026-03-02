const { validate: uuidValidate } = require('uuid');

// Email regex muy robusto sin dependencias externas
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Middleware principal de validación
function validate(validations = []) {
  return (req, res, next) => {
    for (const rule of validations) {
      const { field, type, required, minLength } = rule;
      const value = req.body[field];

      if (required && (value === undefined || value === null || value === '')) {
        return res.status(400).json({ message: `El campo "${field}" es obligatorio` });
      }

      if (type === 'email' && value !== undefined && !EMAIL_REGEX.test(value)) {
        return res.status(400).json({ message: `El email no es válido` });
      }

      if (type === 'password' && value !== undefined && (typeof value !== 'string' || value.length < (minLength || 6))) {
        return res.status(400).json({ message: `La contraseña debe tener al menos ${(minLength || 6)} caracteres` });
      }

      if (type === 'uuid' && value !== undefined && !uuidValidate(value)) {
        return res.status(400).json({ message: `El campo "${field}" debe ser un UUID válido` });
      }
    }
    next();
  };
}

module.exports = validate;
