require('dotenv').config();

const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

const excelRoutes = require('./src/rutas/ExcelRutas');

app.use('/api', excelRoutes);

const excelValeRoutes = require('./src/rutas/ExcelValeRutas');

app.use('/api', excelValeRoutes);

const excelProgramaRoutes = require('./src/rutas/ProgramasRutas');

app.use('/api', excelProgramaRoutes);

app.get('/', (req, res) => {
    res.json({
        ok: true,
        mensaje: 'Backend funcionando correctamente'
    });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});