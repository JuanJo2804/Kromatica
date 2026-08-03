const cotizacionService = require('../services/cotizacionService');

exports.calcularGrCm2 = (req, res) => {
    const resultado = cotizacionService.calcularGrCm2(req.body);
    res.json(resultado);
};

exports.calcularTablaCostosMarquilla = (req, res) => {
    const resultado = cotizacionService.calcularTablaCostosMarquilla(req.body);
    res.json(resultado);
};