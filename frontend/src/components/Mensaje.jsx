// Aviso de exito o error. Reemplaza los alert() de la version anterior.
export default function Mensaje({ tipo = 'exito', texto, detalles = [], alCerrar }) {
  if (!texto) return null;

  return (
    <div className={`mensaje mensaje-${tipo}`} role={tipo === 'error' ? 'alert' : 'status'}>
      <div>
        <strong>{texto}</strong>
        {detalles.length > 0 && (
          <ul>
            {detalles.map((detalle) => (
              <li key={detalle}>{detalle}</li>
            ))}
          </ul>
        )}
      </div>
      {alCerrar && (
        <button type="button" className="btn-texto" onClick={alCerrar} aria-label="Cerrar aviso">
          ✕
        </button>
      )}
    </div>
  );
}
