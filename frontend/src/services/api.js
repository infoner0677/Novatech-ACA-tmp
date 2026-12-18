// Servicio de datos: TODAS las llamadas a la API pasan por este archivo.
// Si la direccion de la API cambia (por ejemplo al desplegar), solo se cambia VITE_API_URL.
const BASE_URL = `${import.meta.env.VITE_API_URL || ''}/api`;

// Error con el codigo HTTP y los detalles que devuelve la API
export class ErrorApi extends Error {
  constructor(estado, mensaje, detalles = []) {
    super(mensaje);
    this.estado = estado;
    this.detalles = detalles;
  }
}

async function peticion(ruta, opciones = {}) {
  let respuesta;
  try {
    respuesta = await fetch(`${BASE_URL}${ruta}`, {
      headers: { 'Content-Type': 'application/json' },
      ...opciones,
    });
  } catch {
    throw new ErrorApi(0, 'No se pudo conectar con la API. ¿Está encendido el backend?');
  }

  const datos = await respuesta.json().catch(() => null);
  if (!respuesta.ok) {
    throw new ErrorApi(respuesta.status, datos?.error || 'Error inesperado', datos?.detalles || []);
  }
  return datos;
}

// ----- Productos -----
export function obtenerProductos(categoriaId) {
  const filtro = categoriaId ? `?categoria=${categoriaId}` : '';
  return peticion(`/productos${filtro}`);
}

export function obtenerProducto(id) {
  return peticion(`/productos/${id}`);
}

export function crearProducto(producto) {
  return peticion('/productos', { method: 'POST', body: JSON.stringify(producto) });
}

export function actualizarProducto(id, producto) {
  return peticion(`/productos/${id}`, { method: 'PUT', body: JSON.stringify(producto) });
}

export function eliminarProducto(id) {
  return peticion(`/productos/${id}`, { method: 'DELETE' });
}

// ----- Categorias -----
export function obtenerCategorias() {
  return peticion('/categorias');
}

export function crearCategoria(categoria) {
  return peticion('/categorias', { method: 'POST', body: JSON.stringify(categoria) });
}

export function actualizarCategoria(id, categoria) {
  return peticion(`/categorias/${id}`, { method: 'PUT', body: JSON.stringify(categoria) });
}

export function eliminarCategoria(id) {
  return peticion(`/categorias/${id}`, { method: 'DELETE' });
}
