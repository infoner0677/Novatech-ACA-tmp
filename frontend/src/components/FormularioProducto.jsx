// Formulario para crear o editar un producto, con validacion en el navegador.
// La API vuelve a validar todo: esta validacion solo ayuda al usuario a corregir rapido.
import { useEffect, useState } from 'react';

const VACIO = { nombre: '', descripcion: '', precio: '', stock: '0', imagen_url: '', categoria_id: '' };

const IMAGENES = [
  'pc-1', 'pc-2', 'pc-3', 'teclado-1', 'teclado-2', 'teclado-3',
  'monitor-1', 'monitor-2', 'monitor-3', 'audifono-1', 'audifono-2', 'audifono-3', 'audifono-4',
].map((nombre) => `/imagenes/${nombre}.jpeg`);

function aFormulario(producto) {
  if (!producto) return VACIO;
  return {
    nombre: producto.nombre,
    descripcion: producto.descripcion || '',
    precio: String(producto.precio),
    stock: String(producto.stock),
    imagen_url: producto.imagen_url || '',
    categoria_id: String(producto.categoria_id),
  };
}

function validar(campos) {
  const errores = {};
  if (!campos.nombre.trim()) errores.nombre = 'Escriba el nombre del producto';
  else if (campos.nombre.trim().length > 120) errores.nombre = 'Máximo 120 caracteres';

  const precio = Number(campos.precio);
  if (!campos.precio || !Number.isInteger(precio) || precio <= 0) {
    errores.precio = 'El precio debe ser un número entero mayor que 0 (sin puntos)';
  }

  const stock = Number(campos.stock);
  if (campos.stock === '' || !Number.isInteger(stock) || stock < 0) {
    errores.stock = 'El stock debe ser un número entero de 0 en adelante';
  }

  if (!campos.categoria_id) errores.categoria_id = 'Elija una categoría';
  return errores;
}

export default function FormularioProducto({ categorias, productoEditado, alGuardar, alCancelar, guardando }) {
  const [campos, setCampos] = useState(aFormulario(productoEditado));
  const [errores, setErrores] = useState({});

  // Cuando se elige otro producto para editar, se cargan sus datos en el formulario
  useEffect(() => {
    setCampos(aFormulario(productoEditado));
    setErrores({});
  }, [productoEditado]);

  function cambiar(evento) {
    const { name, value } = evento.target;
    setCampos((actuales) => ({ ...actuales, [name]: value }));
    setErrores((actuales) => ({ ...actuales, [name]: undefined }));
  }

  async function enviar(evento) {
    evento.preventDefault();
    const encontrados = validar(campos);
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return;

    const guardado = await alGuardar({
      nombre: campos.nombre.trim(),
      descripcion: campos.descripcion.trim(),
      precio: Number(campos.precio),
      stock: Number(campos.stock),
      imagen_url: campos.imagen_url.trim(),
      categoria_id: Number(campos.categoria_id),
    });
    if (guardado && !productoEditado) setCampos(VACIO);
  }

  const editando = Boolean(productoEditado);

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      <h3>{editando ? `Editar: ${productoEditado.nombre}` : 'Nuevo producto'}</h3>

      <label>
        Nombre *
        <input name="nombre" value={campos.nombre} onChange={cambiar} maxLength={120} aria-invalid={!!errores.nombre} />
        {errores.nombre && <span className="error-campo">{errores.nombre}</span>}
      </label>

      <div className="fila-campos">
        <label>
          Precio (COP) *
          <input name="precio" type="number" min="1" step="1" value={campos.precio} onChange={cambiar} aria-invalid={!!errores.precio} />
          {errores.precio && <span className="error-campo">{errores.precio}</span>}
        </label>
        <label>
          Stock *
          <input name="stock" type="number" min="0" step="1" value={campos.stock} onChange={cambiar} aria-invalid={!!errores.stock} />
          {errores.stock && <span className="error-campo">{errores.stock}</span>}
        </label>
      </div>

      <label>
        Categoría *
        <select name="categoria_id" value={campos.categoria_id} onChange={cambiar} aria-invalid={!!errores.categoria_id}>
          <option value="">Seleccione…</option>
          {categorias.map((categoria) => (
            <option key={categoria.id} value={categoria.id}>
              {categoria.nombre}
            </option>
          ))}
        </select>
        {errores.categoria_id && <span className="error-campo">{errores.categoria_id}</span>}
      </label>

      <label>
        Imagen
        <input name="imagen_url" value={campos.imagen_url} onChange={cambiar} list="imagenes-disponibles" placeholder="/imagenes/pc-1.jpeg" />
        <datalist id="imagenes-disponibles">
          {IMAGENES.map((ruta) => (
            <option key={ruta} value={ruta} />
          ))}
        </datalist>
      </label>

      <label>
        Descripción
        <textarea name="descripcion" rows="3" value={campos.descripcion} onChange={cambiar} />
      </label>

      <div className="acciones">
        <button type="submit" className="btn-principal" disabled={guardando}>
          {guardando ? 'Guardando…' : editando ? 'Guardar cambios' : 'Crear producto'}
        </button>
        {editando && (
          <button type="button" className="btn-secundario" onClick={alCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
