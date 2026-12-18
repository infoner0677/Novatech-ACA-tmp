// Vista 1 - Inicio: presentacion de la tienda, categorias y productos destacados
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { obtenerCategorias, obtenerProductos } from '../services/api.js';
import TarjetaProducto from '../components/TarjetaProducto.jsx';
import Mensaje from '../components/Mensaje.jsx';

export default function Inicio() {
  const [categorias, setCategorias] = useState([]);
  const [destacados, setDestacados] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([obtenerCategorias(), obtenerProductos()])
      .then(([listaCategorias, productos]) => {
        setCategorias(listaCategorias);
        // Destacados: los 4 productos de mayor precio
        setDestacados([...productos].sort((a, b) => b.precio - a.precio).slice(0, 4));
      })
      .catch(setError);
  }, []);

  return (
    <>
      <section className="hero">
        <h1>Tecnología para estudiar, trabajar y jugar</h1>
        <p className="descripcion-tienda">
          Novatech es una tienda virtual de tecnología con computadores, teclados, monitores y audífonos de
          buena calidad a precios competitivos. Compra de forma fácil, rápida y segura desde cualquier lugar.
        </p>
        <Link to="/productos" className="btn-principal">
          Ver catálogo
        </Link>
      </section>

      <Mensaje tipo="error" texto={error?.message} />

      <h2>Categorías</h2>
      <div className="grid-categorias">
        {categorias.map((categoria) => (
          <Link key={categoria.id} to={`/productos?categoria=${categoria.id}`} className="tarjeta-categoria">
            <h3>{categoria.nombre}</h3>
            <p>{categoria.descripcion}</p>
            <span>{categoria.total_productos} productos</span>
          </Link>
        ))}
      </div>

      <h2>Destacados</h2>
      <section className="catalogo-grid">
        {destacados.map((producto) => (
          <TarjetaProducto key={producto.id} producto={producto} />
        ))}
      </section>
    </>
  );
}
