// Ayudas para responder errores siempre con la misma forma:
// { "error": "mensaje", "detalles": ["..."] }

function responderError(res, estado, mensaje, detalles = []) {
  return res.status(estado).json({ error: mensaje, detalles });
}

// Envuelve un controlador async para que cualquier error llegue al manejador central (500)
function manejarAsync(controlador) {
  return (req, res, next) => Promise.resolve(controlador(req, res, next)).catch(next);
}

module.exports = { responderError, manejarAsync };
