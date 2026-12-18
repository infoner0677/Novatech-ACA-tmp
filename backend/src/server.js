// Punto de entrada: conecta la base de datos y enciende el servidor
require('dotenv').config();
const app = require('./app');
const db = require('./db');

const PUERTO = process.env.PORT || 3000;
const usarMemoria = process.argv.includes('--memoria') || !process.env.DATABASE_URL;

if (usarMemoria) {
  db.conectarMemoria();
  console.log('Base de datos: EN MEMORIA (datos de database.sql; se reinicia al apagar)');
} else {
  db.conectarPostgres(process.env.DATABASE_URL);
  console.log('Base de datos: PostgreSQL (DATABASE_URL)');
}

app.listen(PUERTO, () => {
  console.log(`API Novatech escuchando en http://localhost:${PUERTO}/api`);
});
