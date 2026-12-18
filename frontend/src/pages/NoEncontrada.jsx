import { Link } from 'react-router-dom';

export default function NoEncontrada() {
  return (
    <section className="detalle-vacio">
      <h2>Página no encontrada</h2>
      <Link to="/" className="btn-principal">
        Ir al inicio
      </Link>
    </section>
  );
}
