# Plan y matriz de pruebas — Novatech

Herramientas:

- **Jest + Supertest** (`backend/tests/`): se ejecutan con `npm test` dentro de `backend`. Cada prueba usa una base de datos en memoria nueva, cargada desde `database.sql`.
- **Postman** (`docs/Novatech.postman_collection.json`): 15 peticiones con 28 validaciones de código de estado y estructura JSON. Se ejecuta con *Run collection* con el backend encendido.

Llenar la columna "Resultado obtenido" y pegar la captura de cada ejecución en el informe.

| ID | Prueba | Herramienta | Resultado esperado | Resultado obtenido |
| --- | --- | --- | --- | --- |
| PR-01 | Listar productos | Jest + Postman | 200 y un arreglo JSON | |
| PR-02 | Ver un producto que existe | Jest + Postman | 200 con nombre, precio y categoría | |
| PR-03 | Ver un producto que no existe (id 9999) | Jest + Postman | 404 con mensaje de error | |
| PR-04 | Crear un producto válido | Jest + Postman | 201 y el producto con su id | |
| PR-05 | Crear un producto sin nombre y con precio 0 | Jest + Postman | 400 con detalles | |
| PR-06 | Actualizar el precio de un producto | Jest + Postman | 200 y el precio nuevo | |
| PR-07 | Eliminar un producto | Jest + Postman | 200; un GET después da 404 | |
| PR-08 | Eliminar una categoría que tiene productos | Jest + Postman | 409, la categoría sigue | |
| PR-09 | Filtrar productos por categoría | Jest + Postman | 200, todos con esa `categoria_id` | |

Pruebas adicionales de Jest: id no numérico (400), categoría inexistente al crear (400), actualizar producto inexistente (404), CRUD completo de categoría, nombre de categoría repetido (400) y ruta inexistente (404).
