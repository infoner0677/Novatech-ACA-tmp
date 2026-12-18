// Muestra un numero como precio en pesos colombianos: 2899000 -> $ 2.899.000
export function formatoPrecio(valor) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(valor);
}

// Imagen que se muestra cuando un producto no tiene una
export const IMAGEN_POR_DEFECTO = '/imagenes/sin-imagen.svg';
