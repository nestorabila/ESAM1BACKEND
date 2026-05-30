const excelService = require('../services/ExcelServices');

const obtenerExcel = async (req, res) => {

    try {

        const datos = await excelService.leerExcel();

        res.json({
            ok: true,
            totalFilas: datos.length,
            datos
        });

    } catch (error) {

        res.status(500).json({
            ok: false,
            mensaje: error.message
        });

    }

};

module.exports = {
    obtenerExcel
};