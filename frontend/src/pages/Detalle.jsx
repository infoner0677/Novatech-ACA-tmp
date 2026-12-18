// Vista 3 - Detalle: toda la informacion de un producto
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { obtenerProducto } from '../services/api.js';
import { useCarrito } from '../context/CarritoContext.jsx';
import { formatoPrecio, IMAGEN_POR_DEFECTO } from '../services/formato.js';
import Mensaje from '../components/Mensaje.jsx';

export default function Detalle() {
  const { id } = useParams();
  const { agregar } = useCarrito();
  const [producto, setProducto] = useState(null);
  const [error, setError] = useState(null);
  const [aviso, setAviso] = useState('');

  useEffect(() => {
    setProducto(null);
    setError(null);
    obtenerProducto(id).then(setProducto).catch(setError);
  }, [id]);

  if (error) {
    return (
      <section className="detalle-vacio">
        <Mensaje tipo="error" texto={error.estado === 404 ? 'Este producto no existe o fue eliminado' : error.message} />
        <Link to="/productos" className="btn-secundario">
          ← Volver al catálogo
        </Link>
      </section>
    );
  }

  if (!producto) return <p className="cargando">Cargando producto…</p>;

  function manejarAgregar() {
    agregar(producto);
    setAviso(`${producto.nombre} fue agregado al carrito`);
  }

  return (
    <>
      <Link to="/productos" className="volver">
        ← Volver al catálogo
      </Link>
      <article className="detalle">
        <img src={producto.imagen_url || IMAGEN_POR_DEFECTO} alt={producto.nombre} className="detalle-img" />
        <div className="detalle-info">
          <Link to={`/productos?categoria=${producto.categoria_id}`} className="etiqueta">
            {producto.categoria}
          </Link>
          <h1>{producto.nombre}</h1>
          <p className="precio">{formatoPrecio(producto.precio)}</p>
          <p className="descripcion">{producto.descripcion || 'Sin descripción.'}</p>
          <p className={producto.stock > 0 ? 'stock' : 'stock agotado'}>
            {producto.stock > 0 ? `${producto.stock} unidades disponibles` : 'Agotado'}
          </p>
          <button type="button" className="btn-agregar" onClick={manejarAgregar} disabled={producto.stock === 0}>
            Agregar al carrito
          </button>
          <Mensaje texto={aviso} alCerrar={() => setAviso('')} />
        </div>
      </article>
    </>
  );
}
