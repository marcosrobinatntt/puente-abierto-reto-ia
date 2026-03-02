const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const loggerMiddleware = require('./middlewares/logger.middleware');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

// Logger simple propio
app.use(loggerMiddleware);

// Rate limiting: 100 req por 15 min por IP
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Demasiadas peticiones, intenta más tarde.' }
  })
);

// Rutas
const authRoutes = require('./modules/auth/auth.routes');
const coursesRoutes = require('./modules/courses/courses.routes');
const enrollmentsRoutes = require('./modules/enrollments/enrollments.routes');
const paymentsRoutes = require('./modules/payments/payments.routes');
const dashboardRoutes = require('./modules/dashboard/dashboard.routes');

app.use('/api/auth', authRoutes);
app.use('/api/courses', coursesRoutes);
app.use('/api/enrollments', enrollmentsRoutes);
app.use('/api/payments', paymentsRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'API Puente Abierto funcionando ✅' });
});

// Middleware global de manejo de errores al final de las rutas
const errorHandler = require('./middlewares/error.middleware');
app.use(errorHandler);

module.exports = app;
