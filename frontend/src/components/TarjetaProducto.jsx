// Tarjeta de un producto. Antes se repetia 13 veces en el HTML; ahora se escribe una sola vez
// y React la dibuja por cada producto que llega de la API.
import { Link } from 'react-router-dom';
import { useCarrito } from '../context/CarritoContext.jsx';
import { formatoPrecio, IMAGEN_POR_DEFECTO } from '../services/formato.js';

export default function TarjetaProducto({ producto, alAgregar }) {
  const { agregar } = useCarrito();

  function manejarAgregar() {
    agregar(producto);
    alAgregar?.(producto);
  }

  return (
    <article className="tarjeta-producto">
      <Link to={`/productos/${producto.id}`} className="tarjeta-enlace">
        <img
          src={producto.imagen_url || IMAGEN_POR_DEFECTO}
          className="producto-img"
          alt={producto.nombre}
          loading="lazy"
        />
        <span className="etiqueta">{producto.categoria}</span>
        <h3>{producto.nombre}</h3>
      </Link>
      <p className="precio">{formatoPrecio(producto.precio)}</p>
      <button type="button" className="btn-agregar" onClick={manejarAgregar} disabled={producto.stock === 0}>
        {producto.stock === 0 ? 'Agotado' : 'Agregar al carrito'}
      </button>
    </article>
  );
}
