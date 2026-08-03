const express = require('express');
const app = express();
const cotizacionRoutes = require('./src/routes/cotizacionRoutes');

app.use(express.json());
app.use('/api/cotizacion', cotizacionRoutes);
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});


