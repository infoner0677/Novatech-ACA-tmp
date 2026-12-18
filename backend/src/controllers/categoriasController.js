// Logica de negocio de las categorias (CRUD)
const db = require('../db');
const { validarCategoria, leerId } = require('../validaciones');
const { responderError } = require('../errores');

// GET /api/categorias
async function listar(req, res) {
  const resultado = await db.query(
    `SELECT c.id, c.nombre, c.descripcion, COUNT(p.id) AS total_productos
     FROM categorias c
     LEFT JOIN productos p ON p.categoria_id = c.id
     GROUP BY c.id, c.nombre, c.descripcion
     ORDER BY c.id`
  );
  const categorias = resultado.rows.map((c) => ({ ...c, total_productos: Number(c.total_productos) }));
  res.status(200).json(categorias);
}

// GET /api/categorias/:id
async function obtener(req, res) {
  const id = leerId(req.params.id);
  if (!id) return responderError(res, 400, 'Id inválido', ['El id debe ser un número entero positivo']);

  const resultado = await db.query('SELECT id, nombre, descripcion FROM categorias WHERE id = $1', [id]);
  if (resultado.rows.length === 0) return responderError(res, 404, 'Categoría no encontrada');
  res.status(200).json(resultado.rows[0]);
}

async function nombreRepetido(nombre, idExcluido = 0) {
  const resultado = await db.query(
    'SELECT id FROM categorias WHERE LOWER(nombre) = LOWER($1) AND id <> $2',
    [nombre, idExcluido]
  );
  return resultado.rows.length > 0;
}

// POST /api/categorias
async function crear(req, res) {
  const errores = validarCategoria(req.body);
  if (errores.length) return responderError(res, 400, 'Datos inválidos', errores);

  const nombre = req.body.nombre.trim();
  if (await nombreRepetido(nombre)) {
    return responderError(res, 400, 'Datos inválidos', ['Ya existe una categoría con ese nombre']);
  }

  const resultado = await db.query(
    'INSERT INTO categorias (nombre, descripcion) VALUES ($1, $2) RETURNING id, nombre, descripcion',
    [nombre, req.body.descripcion || null]
  );
  res.status(201).json(resultado.rows[0]);
}

// PUT /api/categorias/:id
async function actualizar(req, res) {
  const id = leerId(req.params.id);
  if (!id) return responderError(res, 400, 'Id inválido', ['El id debe ser un número entero positivo']);

  const errores = validarCategoria(req.body);
  if (errores.length) return responderError(res, 400, 'Datos inválidos', errores);

  const existe = await db.query('SELECT id FROM categorias WHERE id = $1', [id]);
  if (existe.rows.length === 0) return responderError(res, 404, 'Categoría no encontrada');

  const nombre = req.body.nombre.trim();
  if (await nombreRepetido(nombre, id)) {
    return responderError(res, 400, 'Datos inválidos', ['Ya existe una categoría con ese nombre']);
  }

  const resultado = await db.query(
    'UPDATE categorias SET nombre = $1, descripcion = $2 WHERE id = $3 RETURNING id, nombre, descripcion',
    [nombre, req.body.descripcion || null, id]
  );
  res.status(200).json(resultado.rows[0]);
}

// DELETE /api/categorias/:id
async function eliminar(req, res) {
  const id = leerId(req.params.id);
  if (!id) return responderError(res, 400, 'Id inválido', ['El id debe ser un número entero positivo']);

  const existe = await db.query('SELECT id FROM categorias WHERE id = $1', [id]);
  if (existe.rows.length === 0) return responderError(res, 404, 'Categoría no encontrada');

  // Regla de negocio (RF-08): no se borra una categoria que todavia tiene productos
  const productos = await db.query('SELECT COUNT(*) AS total FROM productos WHERE categoria_id = $1', [id]);
  const total = Number(productos.rows[0].total);
  if (total > 0) {
    return responderError(res, 409, 'La categoría tiene productos', [
      `Primero elimine o mueva los ${total} productos de esta categoría`,
    ]);
  }

  await db.query('DELETE FROM categorias WHERE id = $1', [id]);
  res.status(200).json({ mensaje: 'Categoría eliminada', id });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
