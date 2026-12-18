// Pruebas automatizadas de /api/productos (Jest + Supertest).
// Cada prueba arranca con una base de datos en memoria nueva, cargada desde database.sql,
// asi las pruebas no dependen unas de otras ni de tener PostgreSQL instalado.
const request = require('supertest');
const app = require('../src/app');
const db = require('../src/db');

beforeEach(() => {
  db.conectarMemoria();
});

afterEach(async () => {
  await db.cerrar();
});

describe('GET /api/productos', () => {
  test('PR-01: lista todos los productos con su categoría', async () => {
    const res = await request(app).get('/api/productos');

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body).toHaveLength(13);
    expect(res.body[0]).toHaveProperty('categoria', 'Computadores');
  });

  test('PR-09: filtra los productos por categoría', async () => {
    const res = await request(app).get('/api/productos?categoria=4');

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(4);
    res.body.forEach((producto) => expect(producto.categoria_id).toBe(4));
  });
});

describe('GET /api/productos/:id', () => {
  test('PR-02: devuelve un producto que existe', async () => {
    const res = await request(app).get('/api/productos/8');

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ id: 8, nombre: 'Monitor Hp', precio: 412000, categoria: 'Monitores' });
  });

  test('PR-03: responde 404 si el producto no existe', async () => {
    const res = await request(app).get('/api/productos/9999');

    expect(res.status).toBe(404);
    expect(res.body.error).toBe('Producto no encontrado');
  });

  test('responde 400 si el id no es un número', async () => {
    const res = await request(app).get('/api/productos/abc');

    expect(res.status).toBe(400);
  });
});

describe('POST /api/productos', () => {
  test('PR-04: crea un producto válido', async () => {
    const nuevo = { nombre: 'Mouse Logitech', precio: 59000, stock: 25, categoria_id: 2 };

    const res = await request(app).post('/api/productos').send(nuevo);

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ ...nuevo, categoria: 'Teclados' });
    expect(res.body.id).toBeGreaterThan(13);

    // Comprobamos que de verdad quedo guardado
    const consulta = await request(app).get(`/api/productos/${res.body.id}`);
    expect(consulta.status).toBe(200);
  });

  test('PR-05: rechaza un producto sin nombre y con precio 0', async () => {
    const res = await request(app).post('/api/productos').send({ nombre: '', precio: 0, categoria_id: 1 });

    expect(res.status).toBe(400);
    expect(res.body.detalles).toEqual(
      expect.arrayContaining(['El nombre es obligatorio', 'El precio debe ser un número entero mayor que 0'])
    );
  });

  test('rechaza un producto con una categoría que no existe', async () => {
    const res = await request(app).post('/api/productos').send({ nombre: 'Tablet', precio: 900000, categoria_id: 99 });

    expect(res.status).toBe(400);
    expect(res.body.detalles).toContain('La categoría indicada no existe');
  });
});

describe('PUT y DELETE /api/productos/:id', () => {
  test('PR-06: actualiza el precio de un producto', async () => {
    const actual = (await request(app).get('/api/productos/1')).body;

    const res = await request(app)
      .put('/api/productos/1')
      .send({ ...actual, precio: 2599000 });

    expect(res.status).toBe(200);
    expect(res.body.precio).toBe(2599000);
  });

  test('responde 404 al actualizar un producto que no existe', async () => {
    const res = await request(app)
      .put('/api/productos/9999')
      .send({ nombre: 'Nada', precio: 1000, categoria_id: 1 });

    expect(res.status).toBe(404);
  });

  test('PR-07: elimina un producto y luego ya no se encuentra', async () => {
    const res = await request(app).delete('/api/productos/3');
    expect(res.status).toBe(200);

    const consulta = await request(app).get('/api/productos/3');
    expect(consulta.status).toBe(404);
  });
});
