const {
    mallasExtraidas
} = require('../memory/mallasMemoria');

const {
    proyectosExtraidos
} = require('../memory/proyectoMemoria');


// ======================================
// NORMALIZAR TEXTO
// ======================================

const normalizarTexto = (
    texto
) => {

    return String(
        texto || ''
    )

        .normalize('NFD')

        .replace(
            /[\u0300-\u036f]/g,
            ''
        )

        .replace(
            /[^A-Z0-9 ]/gi,
            ''
        )

        .replace(
            /\s+/g,
            ' '
        )

        .trim()

        .toUpperCase();

};


// ======================================
// ANALIZAR
// ======================================

const analizarDatos = () => {

     console.log(
        "PROYECTOS EXTRAIDOS",
        proyectosExtraidos
    );

    proyectosExtraidos.forEach(
        (proyecto, index) => {

            console.log(
                "PROYECTO",
                proyecto
            );

        }
    );


    const listas = [];

    // ==================================
    // MALLAS
    // ==================================

    mallasExtraidas.forEach(
        (
            malla,
            index
        ) => {

            listas.push({

                origen:
                    `MALLA #${index + 1}`,

                datos:
                    malla

            });

        }
    );

    // ==================================
    // PROYECTOS
    // ==================================

    proyectosExtraidos.forEach(
        (
            proyecto,
            index
        ) => {
              const codAcadem = proyecto.codAcadem || null;
            listas.push({

                origen:
                    `PROYECTO #${index + 1} - PLAN TEMATICO`,

                datos:
                    proyecto.planTematico || [],
                codAcadem

            });

            listas.push({

                origen:
                    `PROYECTO #${index + 1} - FONDO TIEMPO`,

                datos:
                    proyecto.fondoTiempo || [],
                codAcadem

            });

            listas.push({

                origen:
                    `PROYECTO #${index + 1} - CRONOGRAMA`,

                datos:
                    proyecto.cronograma || [],
                codAcadem

            });

            listas.push({

                origen:
                    `PROYECTO #${index + 1} - CLAUSTRO DOCENTE`,

                datos:
                    proyecto.claustroDocente || [],
                codAcadem

            });

        }
    );

    // ==================================
    // VALIDAR
    // ==================================

    if (
        listas.length === 0
    ) {

        return {

            ok: false,

            mensaje:
                'No existen datos para analizar'

        };

    }

    // ==================================
    // MAX FILAS
    // ==================================

    let maxFilas = 0;

    listas.forEach(
        lista => {

            if (
                lista.datos.length >
                maxFilas
            ) {

                maxFilas =
                    lista.datos.length;

            }

        }
    );

    // ==================================
    // REPORTE
    // ==================================

    const reporte = [];

    let totalIdenticos = 0;

    let totalDiferencias = 0;

    let totalFaltantes = 0;

    // ==================================
    // COMPARAR FILA POR FILA
    // ==================================

    for (
        let fila = 0;
        fila < maxFilas;
        fila++
    ) {

        const registrosFila = [];

        let referencia = null;

        let diferencia =
            false;

        let faltante =
            false;

        // ==============================
        // ARMAR REGISTROS
        // ==============================

        listas.forEach(
            lista => {

                const valor =
                    lista.datos[fila];

                if (
                    valor === undefined
                ) {

                    faltante = true;

                    registrosFila.push({

                        origen:
                            lista.origen,

                        texto:
                            null,

                        estado:
                            'FALTANTE'

                    });

                    return;

                }

                const textoNormalizado =
                    normalizarTexto(
                        valor
                    );

                registrosFila.push({

                    origen:
                        lista.origen,

                    texto:
                        valor,

                    normalizado:
                        textoNormalizado,

                    estado:
                        'OK',
                    codAcadem: lista.codAcadem || null

                });

                if (
                    referencia === null
                ) {

                    referencia =
                        textoNormalizado;

                }
                else {

                    if (
                        referencia !==
                        textoNormalizado
                    ) {

                        diferencia =
                            true;

                    }

                }

            }
        );

        // ==============================
        // ESTADO FINAL
        // ==============================

        let estado =
            'IDENTICO';

        if (
            diferencia
        ) {

            estado =
                'DIFERENTE';

            totalDiferencias++;

        }
        else {

            totalIdenticos++;

        }

        if (
            faltante
        ) {

            totalFaltantes++;

        }

        reporte.push({

            fila:
                fila + 1,

            estado,

            tieneFaltantes:
                faltante,

            registros:
                registrosFila

        });

    }

    // ==================================
    // RESPUESTA
    // ==================================

    return {

        ok: true,

        totalFuentes:
            listas.length,

        totalFilas:
            maxFilas,

        filasIdenticas:
            totalIdenticos,

        filasConDiferencias:
            totalDiferencias,

        filasConFaltantes:
            totalFaltantes,

        reporte

    };

};


module.exports = {

    analizarDatos

};