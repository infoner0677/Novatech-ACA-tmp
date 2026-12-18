// Vista 2 - Catalogo: todos los productos con filtro por categoria.
// El filtro queda en la URL (?categoria=2) para poder compartir el enlace.
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { obtenerCategorias, obtenerProductos } from '../services/api.js';
import TarjetaProducto from '../components/TarjetaProducto.jsx';
import FiltroCategorias from '../components/FiltroCategorias.jsx';
import Mensaje from '../components/Mensaje.jsx';

export default function Catalogo() {
  const [parametros, setParametros] = useSearchParams();
  const categoriaSeleccionada = parametros.get('categoria') ? Number(parametros.get('categoria')) : null;

  const [categorias, setCategorias] = useState([]);
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [aviso, setAviso] = useState('');

  useEffect(() => {
    obtenerCategorias().then(setCategorias).catch(setError);
  }, []);

  useEffect(() => {
    setCargando(true);
    obtenerProductos(categoriaSeleccionada)
      .then((lista) => {
        setProductos(lista);
        setError(null);
      })
      .catch(setError)
      .finally(() => setCargando(false));
  }, [categoriaSeleccionada]);

  function cambiarCategoria(id) {
    setParametros(id ? { categoria: String(id) } : {});
  }

  return (
    <>
      <h2>Productos</h2>
      <FiltroCategorias categorias={categorias} seleccionada={categoriaSeleccionada} alCambiar={cambiarCategoria} />

      <Mensaje tipo="error" texto={error?.message} />
      <Mensaje texto={aviso} alCerrar={() => setAviso('')} />

      {cargando ? (
        <p className="cargando">Cargando productos…</p>
      ) : productos.length === 0 ? (
        <p className="vacio">No hay productos en esta categoría.</p>
      ) : (
        <section className="catalogo-grid">
          {productos.map((producto) => (
            <TarjetaProducto
              key={producto.id}
              producto={producto}
              alAgregar={(p) => setAviso(`${p.nombre} fue agregado al carrito`)}
            />
          ))}
        </section>
      )}
    </>
  );
}
