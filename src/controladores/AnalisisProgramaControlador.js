const analisisService =
    require('../services/AnalisisProgramaService');


// ANALIZAR
const analizar = (req, res) => {

    console.log("=== ENTRO A CONTROLADOR ANALIZAR ===");

    try {

        console.log("Body recibido:");
        console.log(req.body);

        console.log("Antes de analizarDatos()");

        const resultado =
            analisisService
                .analizarDatos();

        console.log("Resultado obtenido:");
        console.log(resultado);

        res.json(resultado);

    } catch (error) {

        console.log("=== ERROR EN ANALIZAR ===");

        console.log(error);

        console.log("Mensaje:");
        console.log(error.message);

        console.log("Stack:");
        console.log(error.stack);

        res.status(500).json({

            ok: false,

            mensaje: error.message

        });

    }

};


module.exports = {

    analizar

};