const proyectoService =
    require('../services/ProyectoValeServices');

const {
    proyectosExtraidos
} = require('../memory/proyectoValeMemoria');


// EXTRAER Y GUARDAR
const obtenerProyecto =
async (req, res) => {

    try {

        const { url, codAcadem } = req.body;

        if (!url) {

            return res.status(400).json({

                ok: false,

                mensaje:
                    'Debe enviar la URL'

            });

        }

        const proyecto =
            await proyectoService
                .extraerProyecto(url);

        // GUARDAR EN MEMORIA (CON ID ACADÉMICO)
        const proyectoCompleto = {

            codAcadem: codAcadem || null,

            ...proyecto

        };

        proyectosExtraidos.push(
            proyectoCompleto
        );

        console.log('====================');
        console.log('PROYECTO GUARDADO');
        console.log(proyectoCompleto);
        console.log('====================');

        res.json({

            ok: true,

            mensaje:
                'Proyecto almacenado correctamente',

            data:
                proyectoCompleto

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
const listarProyectos =
(req, res) => {

    res.json({

        ok: true,

        total:
            proyectosExtraidos.length,

        data:
            proyectosExtraidos

    });

};


// LIMPIAR MEMORIA
const limpiarProyectos =
(req, res) => {

    proyectosExtraidos.length = 0;

    console.log('====================');
    console.log('MEMORIA PROYECTOS LIMPIADA');
    console.log(proyectosExtraidos);
    console.log('====================');

    res.json({

        ok: true,

        mensaje:
            'Memoria limpiada correctamente'

    });

};


module.exports = {

    obtenerProyecto,
    listarProyectos,
    limpiarProyectos

};