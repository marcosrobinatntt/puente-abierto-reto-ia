const pool = require('../../config/database');

// GET /api/dashboard/metrics
exports.getMetrics = async (req, res) => {
  try {
    const [{ rows: users }, { rows: courses }, { rows: enrollments }, { rows: payments }] = await Promise.all([
      pool.query('SELECT COUNT(*) AS total FROM users'),
      pool.query('SELECT COUNT(*) AS total FROM courses'),
      pool.query('SELECT COUNT(*) AS total FROM enrollments'),
      pool.query('SELECT COUNT(*) AS total FROM payments')
    ]);
    res.json({
      totalUsers: parseInt(users[0].total, 10),
      totalCourses: parseInt(courses[0].total, 10),
      totalEnrollments: parseInt(enrollments[0].total, 10),
      totalPayments: parseInt(payments[0].total, 10)
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error obteniendo métricas del dashboard' });
  }
};
