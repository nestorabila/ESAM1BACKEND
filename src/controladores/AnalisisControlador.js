const analisisService =
    require('../services/AnalisisServices');


// ANALIZAR
const analizar =
(
    req,
    res
) => {

    try {

        const resultado =
            analisisService
                .analizarDatos();

        res.json(
            resultado
        );

    } catch (error) {

        res.status(500).json({

            ok: false,

            mensaje:
                error.message

        });

    }

};


module.exports = {

    analizar

};