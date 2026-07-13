const express = require('express');
const router = express.Router();
const asyncHandler = require('../middlewares/asyncHandler');
const { crearEnano, conectarEnano, obtenerCatalogoEnanos } = require('../controllers/enano.controller');

router.post('/Enano', asyncHandler(crearEnano));
router.post('/conectar', asyncHandler(conectarEnano));
router.get('/enano', asyncHandler(obtenerCatalogoEnanos));

module.exports = router;