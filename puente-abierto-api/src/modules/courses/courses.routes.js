const express = require('express');
const router = express.Router();

const authMiddleware = require('../../middlewares/auth.middleware');
const roleMiddleware = require('../../middlewares/role.middleware');

const coursesController = require('./courses.controller');

// ✅ Ruta pública
router.get(
  '/',
  coursesController.getCourses
);

// ✅ Solo admin
router.post(
  '/',
  authMiddleware,
  roleMiddleware('admin'),
  coursesController.createCourse
);

router.put(
  '/:id',
  authMiddleware,
  roleMiddleware('admin'),
  coursesController.updateCourse
);

router.delete(
  '/:id',
  authMiddleware,
  roleMiddleware('admin'),
  coursesController.deleteCourse
);

module.exports = router;
