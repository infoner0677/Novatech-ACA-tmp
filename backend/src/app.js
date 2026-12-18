// Configuracion de la aplicacion Express (sin encender el servidor).
// Se separa de server.js para que las pruebas puedan usar la app sin abrir un puerto.
const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const rutasCategorias = require('./routes/categorias');
const rutasProductos = require('./routes/productos');
const { responderError } = require('./errores');

const app = express();

app.use(cors()); // permite que el frontend (otro puerto u otro dominio) llame a la API
app.use(express.json()); // convierte el cuerpo JSON de las peticiones en req.body

app.get('/api', (req, res) => {
  res.status(200).json({ nombre: 'API Novatech', estado: 'ok' });
});

app.use('/api/categorias', rutasCategorias);
app.use('/api/productos', rutasProductos);

// En la nube, el mismo servidor entrega la pagina de React ya compilada (frontend/dist).
// Asi todo queda en una sola URL. En desarrollo esta carpeta no se usa (Vite sirve el frontend).
const carpetaFrontend = path.join(__dirname, '..', '..', 'frontend', 'dist');
if (fs.existsSync(carpetaFrontend)) {
  app.use(express.static(carpetaFrontend));
  // Cualquier ruta que no sea /api (por ejemplo /productos/3) devuelve la app de React
  app.get(/^\/(?!api(\/|$)).*/, (req, res) => {
    res.sendFile(path.join(carpetaFrontend, 'index.html'));
  });
}

// Ruta que no existe -> 404
app.use((req, res) => {
  responderError(res, 404, 'Ruta no encontrada', [`${req.method} ${req.originalUrl}`]);
});

// Cualquier error no controlado -> 400 si el JSON vino mal escrito, si no 500
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return responderError(res, 400, 'JSON inválido', ['Revise el formato del cuerpo de la petición']);
  }
  console.error(err);
  responderError(res, 500, 'Error interno del servidor');
});

module.exports = app;
