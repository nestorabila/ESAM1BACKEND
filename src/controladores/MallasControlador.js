const mallaService =
    require('../services/MallasServices');

const {
    mallasExtraidas
} = require('../memory/mallasMemoria');


// EXTRAER Y GUARDAR
const obtenerModulos =
async (req, res) => {

    try {

        const { url } = req.body;

        if (!url) {

            return res.status(400).json({
                 
                ok: false,
                mensaje:
                    'Debe enviar la URL'

            });

        }

        // EXTRAER MODULOS
        const modulos =
            await mallaService
                .extraerModulos(url);

        // GUARDAR SOLO ARRAY
        mallasExtraidas.push(
            modulos
        );

        console.log('====================');
        console.log('MALLA GUARDADA');
        console.log(modulos);
        console.log('====================');

        res.json({

            ok: true,

            mensaje:
                'Malla almacenada correctamente',

            data:
                modulos

        });

    } catch (error) {

        res.status(500).json({

            ok: false,

            mensaje:
                error.message

        });

    }

};


// LISTAR
const listarMallas =
(req, res) => {

    res.json({

        ok: true,

        total:
            mallasExtraidas.length,

        data:
            mallasExtraidas

    });

};


// LIMPIAR MEMORIA
const limpiarMallas =
(req, res) => {

    // VACIAR ARRAY
    mallasExtraidas.length = 0;

    console.log('====================');
    console.log('MEMORIA LIMPIADA');
    console.log(mallasExtraidas);
    console.log('====================');

    res.json({

        ok: true,

        mensaje:
            'Memoria limpiada correctamente'

    });

};



module.exports = {

    obtenerModulos,
limpiarMallas,
    listarMallas

};