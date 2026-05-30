const nuevoExcelService = require('../services/excelValeServices');



const obtenerNuevoExcel = async (req, res) => {

    try {

        const datos = await nuevoExcelService.leerNuevoExcel();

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

//metodo para chekbok
const actualizarResultado =
async (req, res) => {

    try {

        const { codAcadem } = req.body;

        await nuevoExcelService.actualizarResultado(
            codAcadem
        );

        res.json({
            ok: true
        });

    } catch (error) {

        console.log("ERROR ACTUALIZAR:");
        console.log(error);

        res.status(500).json({
            ok: false,
            mensaje: error.message
        });
    }
};

module.exports = {
    obtenerNuevoExcel,
    actualizarResultado
};