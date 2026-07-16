const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../src/app');

test('POST /api/registro acepta nombre y correo validos', async () => {
  const response = await request(app)
    .post('/api/registro')
    .send({ nombre: 'Daniel', correo: 'daniel@example.com' });

  assert.equal(response.status, 201);
  assert.equal(response.body.usuario.nombre, 'Daniel');
  assert.equal(response.body.usuario.correo, 'daniel@example.com');
});

test('POST /api/registro rechaza correo invalido y nombre vacio', async () => {
  const response = await request(app)
    .post('/api/registro')
    .send({ nombre: '', correo: 'correo-invalido' });

  assert.equal(response.status, 400);
  assert.equal(response.body.errores.length, 2);
});

test('POST /api/login valida correo y longitud de password', async () => {
  const response = await request(app)
    .post('/api/login')
    .send({ correo: 'mal', password: '123' });

  assert.equal(response.status, 400);
  assert.equal(response.body.errores.length, 2);
});
