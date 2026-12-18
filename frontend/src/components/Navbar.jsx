import { NavLink } from 'react-router-dom';
import { useCarrito } from '../context/CarritoContext.jsx';
import { formatoPrecio } from '../services/formato.js';

export default function Navbar() {
  const { cantidad, total, vaciar } = useCarrito();

  return (
    <header>
      <NavLink to="/" className="logo">
        Novatech
      </NavLink>
      <nav>
        <NavLink to="/" end>
          Inicio
        </NavLink>
        <NavLink to="/productos">Productos</NavLink>
        <NavLink to="/admin">Administrar</NavLink>
        <span id="carrito-contador" title="Carrito de compras">
          🛒 {cantidad} {cantidad === 1 ? 'producto' : 'productos'}
          {cantidad > 0 && <> · {formatoPrecio(total)}</>}
        </span>
        {cantidad > 0 && (
          <button type="button" className="btn-texto btn-claro" onClick={vaciar}>
            Vaciar
          </button>
        )}
      </nav>
    </header>
  );
}
