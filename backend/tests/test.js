const request = require('supertest');
const app = require('../server');

describe('API Tests', () => {

  test('GET /api/test', async () => {
    const res = await request(app).get('/api/test');
    expect(res.statusCode).toBe(200);
  });

  test('POST /api/data', async () => {
    const res = await request(app)
      .post('/api/data')
      .send({ name: "Aditya" });

    expect(res.body.data.name).toBe("Aditya");
  });

  test('DELETE /api/delete/:id', async () => {
    const res = await request(app).delete('/api/delete/123');
    expect(res.body.id).toBe("123");
  });

});