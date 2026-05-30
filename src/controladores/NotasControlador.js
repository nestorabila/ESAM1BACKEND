const notasService = require("../services/NotasServices");
const { notasExtraidas } = require("../memory/notasMemoria");

// =========================
// EXTRAER NOTAS
// =========================
const obtenerNotas = async (req, res) => {

    try {

        const { url } = req.body;

        if (!url) {
            return res.status(400).json({
                ok: false,
                mensaje: "Debe enviar la URL"
            });
        }

        const notas = await notasService.extraerNotas(url);

        notasExtraidas.push(notas);

        console.log("====================");
        console.log("NOTAS GUARDADAS");
        console.log(notas);
        console.log("====================");

        res.json({
            ok: true,
            mensaje: "Notas almacenadas correctamente",
            data: notas
        });

    } catch (error) {

        res.status(500).json({
            ok: false,
            mensaje: error.message
        });

    }

};

// =========================
// LISTAR NOTAS
// =========================
const listarNotas = (req, res) => {

    res.json({
        ok: true,
        total: notasExtraidas.length,
        data: notasExtraidas
    });

};

// =========================
// LIMPIAR MEMORIA
// =========================
const limpiarNotas = (req, res) => {

    notasExtraidas.length = 0;

    console.log("====================");
    console.log("NOTAS LIMPIADAS");
    console.log("====================");

    res.json({
        ok: true,
        mensaje: "Memoria de notas limpiada correctamente"
    });

};

module.exports = {
    obtenerNotas,
    listarNotas,
    limpiarNotas
};