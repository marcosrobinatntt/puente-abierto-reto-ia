const express = require('express');
const router = express.Router();

const authMiddleware = require('../../middlewares/auth.middleware');
const validate = require('../../middlewares/validate.middleware');
const { enroll, getMyEnrollments } = require('./enrollments.controller');

// Solo usuarios autenticados pueden inscribirse
router.post(
  '/',
  authMiddleware,
  validate([{ field: 'courseId', type: 'uuid', required: true }]),
  enroll
);

// Ver mis cursos inscritos
router.get('/me', authMiddleware, getMyEnrollments);
module.exports = router;
