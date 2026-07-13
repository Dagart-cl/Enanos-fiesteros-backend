const express = require('express');
const router = express.Router();
const asyncHandler = require('../middlewares/asyncHandler');
const verificarToken = require('../middlewares/verificarToken');
const { crearFiesta, eliminarFiesta, editarFiesta, obtenerFiestas } = require('../controllers/fiesta.controller');

router.post('/fiesta', verificarToken, asyncHandler(crearFiesta));
router.delete('/fiesta/:id', verificarToken, asyncHandler(eliminarFiesta));
router.put('/fiesta/:id', verificarToken, asyncHandler(editarFiesta));
router.get('/fiesta', asyncHandler(obtenerFiestas));

module.exports = router;