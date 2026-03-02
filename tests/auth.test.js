const request = require('supertest');
const app = require('../src/app');
const pool = require('../src/config/database');

describe('AUTH: /api/auth/login', () => {
  test('Login correcto devuelve 200 y token', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'user1@puente.com', password: '123456' });
    expect(res.status).toBe(200);
    expect(typeof res.body.token).toBe('string');
  });

  test('Login incorrecto devuelve 401', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'user1@puente.com', password: 'wrongpass' });
    expect(res.status).toBe(401);
    expect(res.body.message).toBeDefined();
  });
});

afterAll(async () => {
  await pool.end();
});
