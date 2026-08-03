const express = require('express');
const router = express.Router();
const cotizacionController = require('../controllers/cotizacionController');

router.post('/calcular', cotizacionController.calcularGrCm2);  

module.exports = router;