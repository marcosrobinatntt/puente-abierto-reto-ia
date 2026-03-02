const express = require('express');
const router = express.Router();

const authMiddleware = require('../../middlewares/auth.middleware');
const roleMiddleware = require('../../middlewares/role.middleware');

const {
  createPayment,
  getPaymentsByEnrollment
} = require('./payments.controller');

// Registrar pago (solo admin)
router.post(
  '/',
  authMiddleware,
  roleMiddleware(['admin']),
  createPayment
);

// Ver pagos de una inscripción (solo admin)
router.get(
  '/:enrollmentId',
  authMiddleware,
  roleMiddleware(['admin']),
  getPaymentsByEnrollment
);

module.exports = router;
