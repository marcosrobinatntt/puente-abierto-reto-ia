const express = require('express');
const router = express.Router();
const authController = require('./auth.controller');
const validate = require('../../middlewares/validate.middleware');

router.post(
  '/register',
  validate([
    { field: 'name', required: true },
    { field: 'email', type: 'email', required: true },
    { field: 'password', type: 'password', required: true, minLength: 6 }
  ]),
  authController.register
);

router.post(
  '/login',
  validate([
    { field: 'email', type: 'email', required: true },
    { field: 'password', type: 'password', required: true, minLength: 6 }
  ]),
  authController.login
);

module.exports = router;
