# Novatech — Tienda virtual de tecnología (Full-Stack)

Proyecto ACA de **Desarrollo Web** (CUN). Aplicación web con arquitectura cliente-servidor:

- **Frontend:** React + Vite (4 vistas: Inicio, Catálogo, Detalle y Administrar)
- **Backend:** Node.js + Express (API REST con CRUD de categorías y productos)
- **Base de datos:** PostgreSQL (o una base en memoria para desarrollo y pruebas)
- **Pruebas:** Jest + Supertest (16 pruebas automatizadas) y colección de Postman (15 peticiones, 28 validaciones)

```
Navegador (React)  ⇄  API REST (Express)  ⇄  PostgreSQL
                          ↑
                 Pruebas (Jest, Postman)
```

## Estructura

```
backend/
  src/server.js            enciende el servidor
  src/app.js               configuración de Express (rutas, errores)
  src/db.js                conexión a PostgreSQL o a la base en memoria
  src/routes/              rutas de /api/productos y /api/categorias
  src/controllers/         lógica de negocio de cada ruta
  src/validaciones.js      validación de datos de entrada
  tests/                   pruebas Jest + Supertest
  database.sql             tablas y los 13 productos iniciales
frontend/
  src/pages/               Inicio, Catalogo, Detalle, Administrar
  src/components/          Navbar, TarjetaProducto, FormularioProducto, ...
  src/services/api.js      todas las llamadas a la API
  src/context/             carrito de compras
  public/imagenes/         imágenes de los productos
docs/
  Novatech.postman_collection.json
  plan-de-pruebas.md
```

## Cómo ejecutarlo

Requisitos: **Node.js 18 o superior** (incluye `npm`) y **Git**.

### 1. Backend (terminal 1)

```bash
cd backend
npm install
npm run dev:memoria
```

Queda en `http://localhost:3000/api`. El modo **memoria** no necesita instalar PostgreSQL: carga `database.sql` al arrancar y se reinicia cada vez que se apaga.

Para usar **PostgreSQL real** (local o Supabase):

1. Ejecutar `backend/database.sql` en la base de datos (en Supabase: *SQL Editor* → pegar → *Run*).
2. Copiar `backend/.env.example` como `backend/.env` y poner la URL de conexión en `DATABASE_URL`.
3. Ejecutar `npm run dev`.

### 2. Frontend (terminal 2)

```bash
cd frontend
npm install
npm run dev
```

Abrir `http://localhost:5173`. En desarrollo, Vite reenvía las peticiones `/api` al backend del puerto 3000.

### 3. Pruebas

```bash
cd backend
npm test
```

Para Postman: *Import* → `docs/Novatech.postman_collection.json` → con el backend encendido, *Run collection*.

## Publicar en la nube (Render + Supabase)

En la nube, **un solo servicio** de Render compila el frontend y el backend Express entrega la página y la API en la misma URL (`https://<servicio>.onrender.com` y `.../api`).

1. **Base de datos (Supabase):** crear un proyecto, ejecutar `backend/database.sql` en el *SQL Editor* y copiar la URL de conexión de *Connect → Session pooler* (cambiando `[YOUR-PASSWORD]` por la contraseña de la base).
2. **Render:** *New → Blueprint* → elegir este repositorio. Render lee `render.yaml` y pide `DATABASE_URL`: pegar la URL del paso 1.
3. Esperar a que termine el despliegue y abrir la URL del servicio.

Plan gratuito de Render: el servicio se duerme tras 15 minutos sin visitas y tarda cerca de un minuto en despertar. Abrir la página un rato antes de una demostración.

## API REST

Todas las respuestas son JSON. Los errores tienen la forma `{ "error": "...", "detalles": ["..."] }`.

| Método | Ruta | Descripción | Éxito | Errores |
| --- | --- | --- | --- | --- |
| GET | `/api/categorias` | Lista categorías con su número de productos | 200 | 500 |
| GET | `/api/categorias/:id` | Una categoría | 200 | 400, 404 |
| POST | `/api/categorias` | Crea una categoría | 201 | 400 |
| PUT | `/api/categorias/:id` | Actualiza una categoría | 200 | 400, 404 |
| DELETE | `/api/categorias/:id` | Elimina una categoría sin productos | 200 | 404, 409 |
| GET | `/api/productos` | Lista productos (`?categoria=2` filtra) | 200 | 400 |
| GET | `/api/productos/:id` | Un producto con su categoría | 200 | 400, 404 |
| POST | `/api/productos` | Crea un producto | 201 | 400 |
| PUT | `/api/productos/:id` | Actualiza un producto | 200 | 400, 404 |
| DELETE | `/api/productos/:id` | Elimina un producto | 200 | 404 |

Ejemplo de cuerpo para crear o actualizar un producto:

```json
{
  "nombre": "Teclado Redragon",
  "descripcion": "Teclado mecánico",
  "precio": 298000,
  "stock": 10,
  "imagen_url": "/imagenes/teclado-3.jpeg",
  "categoria_id": 2
}
```

Reglas: `nombre` obligatorio (máx. 120), `precio` entero mayor que 0, `stock` entero ≥ 0, `categoria_id` de una categoría existente. No se puede eliminar una categoría que tenga productos (409).

## Modelo de datos

- `categorias` (id, nombre único, descripcion)
- `productos` (id, nombre, descripcion, precio, stock, imagen_url, **categoria_id → categorias.id**, creado_en)

Relación **uno a muchos**: una categoría tiene muchos productos.

## Trabajo en equipo

| Rol | Carpeta principal |
| --- | --- |
| Backend y base de datos | `backend/` |
| Frontend | `frontend/` |
| QA y documentación | `backend/tests/`, `docs/` |

Flujo de Git: cada integrante trabaja en su rama (`feature/...`) desde su propia cuenta y une sus cambios a `main` con un Pull Request revisado por otro integrante.
