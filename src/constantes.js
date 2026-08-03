const tablaGramosPorCm2 = {
  "0.8mm": { gramos: 30, cm2: 373 },
  "1mm": { gramos: 40, cm2: 375 },
  "1.2mm": { gramos: 45, cm2: 373 },
  "1.5mm": { gramos: 75, cm2: 387 },
  "5mm": { gramos: 253, cm2: 532 },
  "1team": { gramos: 450, cm2: 480 },
  "1look": { gramos: 330, cm2: 442 },
  "1manilla": { gramos: 75, cm2: 530 },
  "3mm": { gramos: 90, cm2: 333 },
  "pin": { gramos: 75, cm2: 217 },
  "dobleCara": { gramos: 285, cm2: 356 },
  "digeCelular": { gramos: 43, cm2: 221 },
  "portavasos": { gramos: 105, cm2: 361 },
  "llavero1cm": { gramos: 210, cm2: 174 }
};
//------------ constantes para el calculo de la cotizacion ----------------//
const valoresConstantes ={
  "valorMinuto": 435,//-------------- los valores estan en pesos $------//
  "costoGramos": 30,
  "manoObraMinuto": 30,
  "troqHora": 1305
};

module.exports = { tablaGramosPorCm2, valoresConstantes };