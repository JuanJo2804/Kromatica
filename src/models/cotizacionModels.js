// Esquema SQL para las tablas de cotización

/*
TABLA 1: espesores - Almacena las constantes de materiales
*/
const tablaEspesores = `
CREATE TABLE IF NOT EXISTS espesores (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE,
    gramos DECIMAL(10, 2) NOT NULL,
    cm2 DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;

/*
TABLA 2: cotizaciones - Almacena cada cotización con sus datos base
*/
const tablaTamañoClise = `
CREATE TABLE IF NOT EXISTS cotizaciones (
    id SERIAL PRIMARY KEY,
    ancho DECIMAL(10, 2) NOT NULL,
    alto DECIMAL(10, 2) NOT NULL,
    horizontal INT NOT NULL,
    vertical INT NOT NULL,
    largo_clise DECIMAL(10, 2) NOT NULL,
    ancho_clise DECIMAL(10, 2) NOT NULL,
    grcm2 DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;

/*
TABLA 3: cotizacion_resultados - Almacena el cálculo por espesor para cada cotización
*/
const tablaGrCm2Resultados = `
CREATE TABLE IF NOT EXISTS cotizacion_resultados (
    id SERIAL PRIMARY KEY,
    cotizacion_id INT NOT NULL,
    espesor_id INT NOT NULL,
    espesor_nombre VARCHAR(50) NOT NULL,
    gramos_referencia DECIMAL(10, 2) NOT NULL,
    cm2_referencia DECIMAL(10, 2) NOT NULL,
    relacion_gr_cm2 DECIMAL(10, 4) NOT NULL,
    nuevos_gramos DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cotizacion_id) REFERENCES cotizaciones(id) ON DELETE CASCADE,
    FOREIGN KEY (espesor_id) REFERENCES espesores(id) ON DELETE CASCADE
);
`;

module.exports = {
    tablaEspesores,
    tablaTamañoClise,
    tablaGrCm2Resultados
};
