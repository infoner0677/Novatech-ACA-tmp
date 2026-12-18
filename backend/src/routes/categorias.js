// Rutas de /api/categorias: conectan cada verbo HTTP con su controlador
const express = require('express');
const controlador = require('../controllers/categoriasController');
const { manejarAsync } = require('../errores');

const router = express.Router();

router.get('/', manejarAsync(controlador.listar));
router.get('/:id', manejarAsync(controlador.obtener));
router.post('/', manejarAsync(controlador.crear));
router.put('/:id', manejarAsync(controlador.actualizar));
router.delete('/:id', manejarAsync(controlador.eliminar));

module.exports = router;
