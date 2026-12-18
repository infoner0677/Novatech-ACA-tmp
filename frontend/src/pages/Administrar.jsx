// Vista 4 - Administrar: CRUD completo de productos y categorias contra la API
import { useEffect, useState } from 'react';
import {
  obtenerProductos,
  obtenerCategorias,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
  crearCategoria,
  eliminarCategoria,
} from '../services/api.js';
import { formatoPrecio } from '../services/formato.js';
import FormularioProducto from '../components/FormularioProducto.jsx';
import Mensaje from '../components/Mensaje.jsx';

export default function Administrar() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [productoEditado, setProductoEditado] = useState(null);
  const [nuevaCategoria, setNuevaCategoria] = useState('');
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState(null);

  async function recargar() {
    try {
      const [listaProductos, listaCategorias] = await Promise.all([obtenerProductos(), obtenerCategorias()]);
      setProductos(listaProductos);
      setCategorias(listaCategorias);
    } catch (error) {
      mostrarError(error);
    }
  }

  useEffect(() => {
    recargar();
  }, []);

  function mostrarError(error) {
    setMensaje({ tipo: 'error', texto: error.message, detalles: error.detalles || [] });
  }

  async function guardarProducto(datos) {
    setGuardando(true);
    try {
      if (productoEditado) {
        await actualizarProducto(productoEditado.id, datos);
        setMensaje({ tipo: 'exito', texto: `Producto "${datos.nombre}" actualizado` });
        setProductoEditado(null);
      } else {
        await crearProducto(datos);
        setMensaje({ tipo: 'exito', texto: `Producto "${datos.nombre}" creado` });
      }
      await recargar();
      return true;
    } catch (error) {
      mostrarError(error);
      return false;
    } finally {
      setGuardando(false);
    }
  }

  async function borrarProducto(producto) {
    if (!window.confirm(`¿Eliminar "${producto.nombre}"?`)) return;
    try {
      await eliminarProducto(producto.id);
      if (productoEditado?.id === producto.id) setProductoEditado(null);
      setMensaje({ tipo: 'exito', texto: `Producto "${producto.nombre}" eliminado` });
      await recargar();
    } catch (error) {
      mostrarError(error);
    }
  }

  async function agregarCategoria(evento) {
    evento.preventDefault();
    if (!nuevaCategoria.trim()) {
      setMensaje({ tipo: 'error', texto: 'Escriba el nombre de la categoría' });
      return;
    }
    try {
      await crearCategoria({ nombre: nuevaCategoria.trim() });
      setMensaje({ tipo: 'exito', texto: `Categoría "${nuevaCategoria.trim()}" creada` });
      setNuevaCategoria('');
      await recargar();
    } catch (error) {
      mostrarError(error);
    }
  }

  async function borrarCategoria(categoria) {
    if (!window.confirm(`¿Eliminar la categoría "${categoria.nombre}"?`)) return;
    try {
      await eliminarCategoria(categoria.id);
      setMensaje({ tipo: 'exito', texto: `Categoría "${categoria.nombre}" eliminada` });
      await recargar();
    } catch (error) {
      // Si tiene productos, la API responde 409 y aqui se muestra su explicacion
      mostrarError(error);
    }
  }

  return (
    <>
      <h2>Administrar</h2>
      {mensaje && (
        <Mensaje
          tipo={mensaje.tipo}
          texto={mensaje.texto}
          detalles={mensaje.detalles}
          alCerrar={() => setMensaje(null)}
        />
      )}

      <div className="admin-grid">
        <FormularioProducto
          categorias={categorias}
          productoEditado={productoEditado}
          alGuardar={guardarProducto}
          alCancelar={() => setProductoEditado(null)}
          guardando={guardando}
        />

        <section className="panel">
          <h3>Categorías</h3>
          <form className="fila-campos" onSubmit={agregarCategoria}>
            <input
              value={nuevaCategoria}
              onChange={(evento) => setNuevaCategoria(evento.target.value)}
              placeholder="Nueva categoría"
              maxLength={60}
              aria-label="Nombre de la nueva categoría"
            />
            <button type="submit" className="btn-principal">
              Agregar
            </button>
          </form>
          <ul className="lista-categorias">
            {categorias.map((categoria) => (
              <li key={categoria.id}>
                <span>
                  {categoria.nombre} <small>({categoria.total_productos})</small>
                </span>
                <button type="button" className="btn-texto btn-peligro" onClick={() => borrarCategoria(categoria)}>
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="panel">
        <h3>Productos ({productos.length})</h3>
        <div className="tabla-contenedor">
          <table className="tabla">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((producto) => (
                <tr key={producto.id} className={productoEditado?.id === producto.id ? 'fila-activa' : ''}>
                  <td>{producto.nombre}</td>
                  <td>{producto.categoria}</td>
                  <td>{formatoPrecio(producto.precio)}</td>
                  <td>{producto.stock}</td>
                  <td>
                    <div className="acciones-tabla">
                      <button
                        type="button"
                        className="btn-texto"
                        onClick={() => {
                          setProductoEditado(producto);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      >
                        Editar
                      </button>
                      <button type="button" className="btn-texto btn-peligro" onClick={() => borrarProducto(producto)}>
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
