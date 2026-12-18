// Validaciones de entrada. Devuelven una lista de errores (vacia si todo esta bien).
// El backend SIEMPRE valida, aunque el formulario del frontend tambien lo haga,
// porque cualquiera puede llamar la API directamente (por ejemplo desde Postman).

function esEnteroValido(valor, minimo) {
  return Number.isInteger(valor) && valor >= minimo;
}

function validarCategoria(datos) {
  const errores = [];
  const nombre = typeof datos.nombre === 'string' ? datos.nombre.trim() : '';
  if (!nombre) {
    errores.push('El nombre es obligatorio');
  } else if (nombre.length > 60) {
    errores.push('El nombre no puede tener más de 60 caracteres');
  }
  if (datos.descripcion !== undefined && datos.descripcion !== null && typeof datos.descripcion !== 'string') {
    errores.push('La descripción debe ser texto');
  }
  return errores;
}

function validarProducto(datos) {
  const errores = [];
  const nombre = typeof datos.nombre === 'string' ? datos.nombre.trim() : '';
  if (!nombre) {
    errores.push('El nombre es obligatorio');
  } else if (nombre.length > 120) {
    errores.push('El nombre no puede tener más de 120 caracteres');
  }
  if (!esEnteroValido(datos.precio, 1)) {
    errores.push('El precio debe ser un número entero mayor que 0');
  }
  if (datos.stock !== undefined && !esEnteroValido(datos.stock, 0)) {
    errores.push('El stock debe ser un número entero mayor o igual a 0');
  }
  if (!esEnteroValido(datos.categoria_id, 1)) {
    errores.push('La categoría es obligatoria');
  }
  if (datos.descripcion !== undefined && datos.descripcion !== null && typeof datos.descripcion !== 'string') {
    errores.push('La descripción debe ser texto');
  }
  if (datos.imagen_url !== undefined && datos.imagen_url !== null && typeof datos.imagen_url !== 'string') {
    errores.push('La imagen debe ser una ruta de texto');
  }
  return errores;
}

// Convierte el :id de la URL a numero; devuelve null si no es un id valido
function leerId(texto) {
  const id = Number(texto);
  return Number.isInteger(id) && id > 0 ? id : null;
}

module.exports = { validarCategoria, validarProducto, leerId };
