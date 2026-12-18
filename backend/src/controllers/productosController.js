// Logica de negocio de los productos (CRUD)
const db = require('../db');
const { validarProducto, leerId } = require('../validaciones');
const { responderError } = require('../errores');

// Consulta base: cada producto trae el nombre de su categoria (JOIN)
const SELECT_PRODUCTOS = `
  SELECT p.id, p.nombre, p.descripcion, p.precio, p.stock, p.imagen_url,
         p.categoria_id, c.nombre AS categoria
  FROM productos p
  JOIN categorias c ON c.id = p.categoria_id`;

async function buscarPorId(id) {
  const resultado = await db.query(`${SELECT_PRODUCTOS} WHERE p.id = $1`, [id]);
  return resultado.rows[0] || null;
}

async function categoriaExiste(id) {
  const resultado = await db.query('SELECT id FROM categorias WHERE id = $1', [id]);
  return resultado.rows.length > 0;
}

// GET /api/productos  y  GET /api/productos?categoria=2
async function listar(req, res) {
  if (req.query.categoria !== undefined) {
    const categoriaId = leerId(req.query.categoria);
    if (!categoriaId) {
      return responderError(res, 400, 'Filtro inválido', ['categoria debe ser un número entero positivo']);
    }
    const resultado = await db.query(`${SELECT_PRODUCTOS} WHERE p.categoria_id = $1 ORDER BY p.id`, [categoriaId]);
    return res.status(200).json(resultado.rows);
  }
  const resultado = await db.query(`${SELECT_PRODUCTOS} ORDER BY p.id`);
  res.status(200).json(resultado.rows);
}

// GET /api/productos/:id
async function obtener(req, res) {
  const id = leerId(req.params.id);
  if (!id) return responderError(res, 400, 'Id inválido', ['El id debe ser un número entero positivo']);

  const producto = await buscarPorId(id);
  if (!producto) return responderError(res, 404, 'Producto no encontrado');
  res.status(200).json(producto);
}

// Toma solo los campos permitidos del cuerpo de la peticion
function leerDatos(body) {
  return {
    nombre: body.nombre.trim(),
    descripcion: body.descripcion || null,
    precio: body.precio,
    stock: body.stock === undefined ? 0 : body.stock,
    imagen_url: body.imagen_url || null,
    categoria_id: body.categoria_id,
  };
}

// POST /api/productos
async function crear(req, res) {
  const errores = validarProducto(req.body);
  if (errores.length) return responderError(res, 400, 'Datos inválidos', errores);

  const datos = leerDatos(req.body);
  if (!(await categoriaExiste(datos.categoria_id))) {
    return responderError(res, 400, 'Datos inválidos', ['La categoría indicada no existe']);
  }

  const resultado = await db.query(
    `INSERT INTO productos (nombre, descripcion, precio, stock, imagen_url, categoria_id)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
    [datos.nombre, datos.descripcion, datos.precio, datos.stock, datos.imagen_url, datos.categoria_id]
  );
  res.status(201).json(await buscarPorId(resultado.rows[0].id));
}

// PUT /api/productos/:id
async function actualizar(req, res) {
  const id = leerId(req.params.id);
  if (!id) return responderError(res, 400, 'Id inválido', ['El id debe ser un número entero positivo']);

  const errores = validarProducto(req.body);
  if (errores.length) return responderError(res, 400, 'Datos inválidos', errores);

  if (!(await buscarPorId(id))) return responderError(res, 404, 'Producto no encontrado');

  const datos = leerDatos(req.body);
  if (!(await categoriaExiste(datos.categoria_id))) {
    return responderError(res, 400, 'Datos inválidos', ['La categoría indicada no existe']);
  }

  await db.query(
    `UPDATE productos
     SET nombre = $1, descripcion = $2, precio = $3, stock = $4, imagen_url = $5, categoria_id = $6
     WHERE id = $7`,
    [datos.nombre, datos.descripcion, datos.precio, datos.stock, datos.imagen_url, datos.categoria_id, id]
  );
  res.status(200).json(await buscarPorId(id));
}

// DELETE /api/productos/:id
async function eliminar(req, res) {
  const id = leerId(req.params.id);
  if (!id) return responderError(res, 400, 'Id inválido', ['El id debe ser un número entero positivo']);

  if (!(await buscarPorId(id))) return responderError(res, 404, 'Producto no encontrado');

  await db.query('DELETE FROM productos WHERE id = $1', [id]);
  res.status(200).json({ mensaje: 'Producto eliminado', id });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
