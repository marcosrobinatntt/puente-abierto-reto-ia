const express = require('express');
const router = express.Router();

const authMiddleware = require('../../middlewares/auth.middleware');
const roleMiddleware = require('../../middlewares/role.middleware');

const dashboardController = require('./dashboard.controller');

// GET /api/dashboard/metrics (solo admin)
router.get(
  '/metrics',
  authMiddleware,
  roleMiddleware('admin'),
  dashboardController.getMetrics
);

module.exports = router;
