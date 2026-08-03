const {tablaGramosPorCm2, valoresConstantes} = require('../constantes');

const calcularCm2CliseDesdeDimensiones = ({ ancho, alto, horizontal, vertical }) => {
    const espacioEntre = 0.3;

    const largoClise = 4 + (ancho * horizontal) + (horizontal - 1) * espacioEntre;
    const anchoClise = 4 + (alto * vertical) + (vertical - 1) * espacioEntre;
    const cm2Clise = largoClise * anchoClise;
    const montaje = horizontal * vertical;
    const costoCm2CLise = cm2Clise * 500;

    return {
        largoClise: Number(largoClise.toFixed(0)),
        anchoClise: Number(anchoClise.toFixed(0)),
        cm2Clise: Number(cm2Clise.toFixed(2)),
        costoCm2CLise: Number(costoCm2CLise.toFixed(0)),
        montaje: Number(montaje.toFixed(0))
    };
};

const calcularTablaPorEspesor = (cm2Clise) => {
    return Object.entries(tablaGramosPorCm2).map(([espesor, valores]) => {
        const relacionGCm2 = valores.gramos / valores.cm2;
        const nuevosGramos = (cm2Clise * valores.gramos) / valores.cm2;

        return {
            espesor,
            gramosReferencia: valores.gramos,
            cm2Referencia: valores.cm2,
            relacionGCm2: Number(relacionGCm2.toFixed(2)),
            nuevosGramos: Number(nuevosGramos.toFixed(0))
        };
    });
};

function calcularGrCm2(data) {
    const resultadoBase = typeof data.cm2Clise === 'number'
        ? { cm2Clise: Number(data.cm2Clise.toFixed(1)) }
        : calcularCm2CliseDesdeDimensiones(data);

    return {
        ...resultadoBase,
        tablaCalculada: calcularTablaPorEspesor(resultadoBase.cm2Clise)
    };
}


const calcularTCLise = (cm2Clise, cantClise) => {
    const costoCm2CLise = 500;
    const tClise = cm2Clise * cantClise * costoCm2CLise;
    return tClise;
};

const calcularTMaterial = (montaje, costoGramos, nuevosGramos) =>{
    const tMaterial = (montaje * costoGramos)/ nuevosGramos;
    return tMaterial;
};

const calcularManoObraRubber = (valorMinuto, manoObraMinuto, montaje) =>{
    const manoObraRubber = (valorMinuto * manoObraMinuto) / montaje;
    return manoObraRubber;
};

const calcularOtrosMateriales = (manoObraRubber, diseno, perforada) => {
    const tOtrosMateriales = manoObraRubber + diseno + perforada;
    return tOtrosMateriales;
};


function calcularTablaCostosMarquilla (data){
    const base = calcularGrCm2(data);
    const cantidades = [250, 500, 750, 1000, 1500, 2000];

    const tablaCostos = base.tablaCalculada.map((fila) => {
        const tclise = calcularTCLise(base.cm2Clise, data.cantClise);
        const tMaterial = calcularTMaterial(
            base.montaje,
            valoresConstantes.costoGramos,
            fila.nuevosGramos
        );
        const manoObraRubber = (
            valoresConstantes.valorMinuto,
            valoresConstantes.manoObraMinuto,
            base.montaje
        );
        const tOtrosMateriales = calcularOtrosMateriales(
            manoObraRubber,
            fila.diseno,
            fila.perforada
        );

        return {
            troquel: fila.troqueles,
            clise: tclise,
            troquelada: fila.troquelada,
            material: tMaterial,
            otroMateriales: tOtrosMateriales            
        };
    });
    return tablaCostos;
};

module.exports = {
    calcularGrCm2,
    calcularTablaCostosMarquilla
};