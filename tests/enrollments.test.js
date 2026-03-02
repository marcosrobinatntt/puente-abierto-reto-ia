const request = require('supertest');
const app = require('../src/app');
const pool = require('../src/config/database');

describe('ENROLLMENTS: /api/enrollments/me', () => {
  test('GET sin token devuelve 401', async () => {
    const res = await request(app)
      .get('/api/enrollments/me');
    expect(res.status).toBe(401);
    expect(res.body.message).toMatch(/token/i);
  });

  test('GET con token válido devuelve 200', async () => {
    // Obtener token de login antes
    const login = await request(app)
      .post('/api/auth/login')
      .send({ email: 'user1@puente.com', password: '123456' });
    const token = login.body.token;
    const res = await request(app)
      .get('/api/enrollments/me')
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});

afterAll(async () => {
  await pool.end();
});
