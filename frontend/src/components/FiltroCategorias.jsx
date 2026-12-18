// Botones para filtrar el catalogo por categoria
export default function FiltroCategorias({ categorias, seleccionada, alCambiar }) {
  return (
    <div className="filtro-categorias" role="group" aria-label="Filtrar por categoría">
      <button
        type="button"
        className={!seleccionada ? 'chip activo' : 'chip'}
        onClick={() => alCambiar(null)}
      >
        Todas
      </button>
      {categorias.map((categoria) => (
        <button
          key={categoria.id}
          type="button"
          className={seleccionada === categoria.id ? 'chip activo' : 'chip'}
          onClick={() => alCambiar(categoria.id)}
        >
          {categoria.nombre}
        </button>
      ))}
    </div>
  );
}
