-- =====================================================
-- Novatech - Script de base de datos (PostgreSQL)
-- Crea las tablas y carga los datos iniciales.
-- Uso: psql "<url de conexion>" -f database.sql
-- (o pegarlo en el editor SQL de Supabase)
-- =====================================================

DROP TABLE IF EXISTS productos;
DROP TABLE IF EXISTS categorias;

-- Una categoria tiene muchos productos (relacion 1 a N)
CREATE TABLE categorias (
  id          SERIAL PRIMARY KEY,
  nombre      VARCHAR(60) NOT NULL UNIQUE,
  descripcion TEXT
);

CREATE TABLE productos (
  id           SERIAL PRIMARY KEY,
  nombre       VARCHAR(120) NOT NULL,
  descripcion  TEXT,
  precio       INTEGER NOT NULL CHECK (precio > 0),
  stock        INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  imagen_url   VARCHAR(255),
  -- ON DELETE RESTRICT: no se puede borrar una categoria que tenga productos
  categoria_id INTEGER NOT NULL REFERENCES categorias(id) ON DELETE RESTRICT,
  creado_en    TIMESTAMP NOT NULL DEFAULT NOW()
);

INSERT INTO categorias (nombre, descripcion) VALUES
  ('Computadores', 'Equipos de escritorio para estudio, trabajo y juegos'),
  ('Teclados', 'Teclados para oficina y gaming'),
  ('Monitores', 'Pantallas para estudio, trabajo y entretenimiento'),
  ('Audífonos', 'Audífonos con micrófono para PC y videojuegos');

-- Los 13 productos de la pagina original de Novatech (stock de ejemplo)
INSERT INTO productos (nombre, descripcion, precio, stock, imagen_url, categoria_id) VALUES
  ('Pc gama baja', 'Equipo con buen rendimiento para tareas diarias, trabajo, estudio, navegación y entretenimiento. Gráficos para juegos en calidad media/baja.', 2899000, 5, '/imagenes/pc-1.jpeg', 1),
  ('Pc gama media', 'Equipo con buenas especificaciones técnicas para videojuegos en calidad media/alta, además de trabajo y estudio.', 4199000, 4, '/imagenes/pc-2.jpeg', 1),
  ('Pc gama alta', 'Equipo con las mejores especificaciones del mercado, buena opción para juegos recientes que requieren altas especificaciones.', 6899000, 2, '/imagenes/pc-3.jpeg', 1),
  ('Teclado Logitech', 'Teclado compacto y práctico, diseñado para ahorrar espacio en el escritorio. Buena opción para actividades escolares y de oficina.', 165000, 15, '/imagenes/teclado-1.jpeg', 2),
  ('Teclado Phillips', 'Teclado de tamaño completo con teclas de función y teclado numérico, ideal para estudiar, trabajar y realizar tareas diarias.', 93000, 20, '/imagenes/teclado-2.jpeg', 2),
  ('Teclado Redragon', 'Teclado moderno con teclas de fácil pulsación y distribución tradicional, adecuado para documentos, navegación y programas.', 298000, 10, '/imagenes/teclado-3.jpeg', 2),
  ('Monitor Xiaomi', 'Monitor de pantalla amplia con buena calidad de imagen, ideal para estudiar, trabajar y navegar por internet.', 539000, 6, '/imagenes/monitor-1.jpeg', 3),
  ('Monitor Hp', 'Monitor moderno con pantalla de alta resolución y colores claros, adecuado para tareas, videos y diferentes programas.', 412000, 8, '/imagenes/monitor-2.jpeg', 3),
  ('Monitor Lenovo', 'Monitor compacto y funcional para una visualización cómoda. Ideal para oficina, estudio y uso diario.', 339000, 7, '/imagenes/monitor-3.jpeg', 3),
  ('Audífonos Logitech G435', 'Audífonos inalámbricos ligeros y cómodos, diseñados para PC y videojuegos. Buen sonido para varias horas de uso.', 209000, 12, '/imagenes/audifono-1.jpeg', 4),
  ('Audífonos HyperX Cloud II', 'Audífonos gamer para PC con micrófono integrado y sonido envolvente, para jugar, escuchar música y hacer llamadas.', 183000, 9, '/imagenes/audifono-2.jpeg', 4),
  ('Audífonos Razer Kraken X', 'Audífonos gamer con micrófono integrado y diseño ligero. Opción práctica para jugar en PC con sonido claro.', 172000, 11, '/imagenes/audifono-3.jpeg', 4),
  ('Audífonos Corsair HS55', 'Audífonos para PC con micrófono y almohadillas cómodas. Sonido estéreo para videojuegos, música y videollamadas.', 143000, 14, '/imagenes/audifono-4.jpeg', 4);
