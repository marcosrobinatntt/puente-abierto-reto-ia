const request = require('supertest');
const app = require('../src/app');
const pool = require('../src/config/database');

describe('DASHBOARD: /api/dashboard/metrics', () => {
  test('Acceso sin token devuelve 401', async () => {
    const res = await request(app)
      .get('/api/dashboard/metrics');
    expect(res.status).toBe(401);
    expect(res.body.message).toMatch(/token/i);
  });

  test('Acceso con usuario normal devuelve 403', async () => {
    // Login con usuario normal
    const login = await request(app)
      .post('/api/auth/login')
      .send({ email: 'user1@puente.com', password: '123456' });
    const token = login.body.token;
    const res = await request(app)
      .get('/api/dashboard/metrics')
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(403);
    expect(res.body.message).toMatch(/permisos|denegado|admin/i);
  });

  test('Acceso con admin devuelve 200 y métricas', async () => {
    // Login como admin
    const login = await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@puente.com', password: 'admin123' });
    const token = login.body.token;
    const res = await request(app)
      .get('/api/dashboard/metrics')
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('totalUsers');
    expect(res.body).toHaveProperty('totalCourses');
    expect(res.body).toHaveProperty('totalEnrollments');
    expect(res.body).toHaveProperty('totalPayments');
  });
});

afterAll(async () => {
  await pool.end();
});
