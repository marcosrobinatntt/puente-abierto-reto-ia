const request = require('supertest');
const app = require('../src/app');
const pool = require('../src/config/database');

describe('COURSES: /api/courses', () => {
  test('GET /api/courses devuelve 200', async () => {
    const res = await request(app)
      .get('/api/courses')
      .expect(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('GET /api/courses devuelve array de cursos', async () => {
    const res = await request(app)
      .get('/api/courses');
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(1);
  });
});

afterAll(async () => {
  await pool.end();
});
