// Pruebas automatizadas de /api/categorias (Jest + Supertest)
const request = require('supertest');
const app = require('../src/app');
const db = require('../src/db');

beforeEach(() => {
  db.conectarMemoria();
});

afterEach(async () => {
  await db.cerrar();
});

test('lista las 4 categorías con su número de productos', async () => {
  const res = await request(app).get('/api/categorias');

  expect(res.status).toBe(200);
  expect(res.body).toHaveLength(4);
  expect(res.body.find((c) => c.nombre === 'Audífonos').total_productos).toBe(4);
});

test('crea, actualiza y elimina una categoría vacía', async () => {
  const creada = await request(app).post('/api/categorias').send({ nombre: 'Mouse' });
  expect(creada.status).toBe(201);

  const id = creada.body.id;
  const actualizada = await request(app).put(`/api/categorias/${id}`).send({ nombre: 'Mouse y pads' });
  expect(actualizada.status).toBe(200);
  expect(actualizada.body.nombre).toBe('Mouse y pads');

  const eliminada = await request(app).delete(`/api/categorias/${id}`);
  expect(eliminada.status).toBe(200);
});

test('rechaza una categoría con un nombre que ya existe', async () => {
  const res = await request(app).post('/api/categorias').send({ nombre: 'monitores' });

  expect(res.status).toBe(400);
  expect(res.body.detalles).toContain('Ya existe una categoría con ese nombre');
});

test('PR-08: no deja eliminar una categoría que tiene productos', async () => {
  const res = await request(app).delete('/api/categorias/1');

  expect(res.status).toBe(409);

  const sigue = await request(app).get('/api/categorias/1');
  expect(sigue.status).toBe(200);
});

test('responde 404 en una ruta que no existe', async () => {
  const res = await request(app).get('/api/clientes');

  expect(res.status).toBe(404);
});
