// Conexion a la base de datos.
// Todo el backend usa db.query(...) y no sabe si la base es PostgreSQL real
// o la base en memoria (pg-mem) que usamos para pruebas y para desarrollo rapido.
const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');

let pool = null;

// Conecta a PostgreSQL real (local o Supabase) usando DATABASE_URL del archivo .env
function conectarPostgres(url) {
  pool = new Pool({
    connectionString: url,
    // Supabase y otros servicios en la nube exigen SSL
    ssl: url.includes('localhost') ? false : { rejectUnauthorized: false },
  });
  return pool;
}

// Crea una base PostgreSQL en memoria con las tablas y datos de database.sql.
// Se borra al apagar el servidor: sirve para pruebas y para trabajar sin instalar PostgreSQL.
function conectarMemoria() {
  const { newDb } = require('pg-mem');
  const memoria = newDb();
  const script = fs.readFileSync(path.join(__dirname, '..', 'database.sql'), 'utf8');
  memoria.public.none(script);
  const { Pool: PoolMemoria } = memoria.adapters.createPg();
  pool = new PoolMemoria();
  return pool;
}

function query(texto, parametros) {
  if (!pool) {
    throw new Error('La base de datos no esta conectada');
  }
  return pool.query(texto, parametros);
}

async function cerrar() {
  if (pool) {
    await pool.end();
    pool = null;
  }
}

module.exports = { conectarPostgres, conectarMemoria, query, cerrar };
