const {

    convertirArray,
    limpiarTexto,
    normalizarTexto,
    extraerTextoCelda,
    extraerTextoParrafo,
    eliminarDuplicados

} = require('./utils');

// =====================================
// EXTRAER PLAN TEMÁTICO
// =====================================

const extraerPlanTematico = (
    elementos
) => {

    let activarPlanTematico =
        false;

    const planTematico = [];

    for (const elemento of elementos) {

        // =====================================
        // BUSCAR SUBTÍTULO
        // =====================================

        if (
            elemento.tipo === 'w:p'
        ) {

            const texto =
                normalizarTexto(
                    extraerTextoParrafo(
                        elemento.data
                    )
                );

            // =====================================
            // PLAN TEMÁTICO
            // =====================================

            if (
                texto.includes(
                    'plan tematico'
                )
            ) {

                activarPlanTematico =
                    true;

                continue;

            }

        }

        // =====================================
        // PRIMERA TABLA DEBAJO
        // =====================================

        if (

            activarPlanTematico &&
            elemento.tipo === 'w:tbl'

        ) {

            const filas =
                convertirArray(
                    elemento.data['w:tr']
                );

            // =====================================
            // VALIDAR TABLA
            // =====================================

            if (
                filas.length === 0
            ) {

                continue;

            }

            // =====================================
            // VALIDAR TABLA REAL
            // =====================================

            let esTablaPlanTematico =
                false;

            // =====================================
            // ÍNDICE MÓDULO
            // =====================================

            let indiceModulo =
                -1;

            // =====================================
            // RECORRER FILAS
            // =====================================

            for (const fila of filas) {

                const columnas =
                    convertirArray(
                        fila['w:tc']
                    );

                columnas.forEach(
                    (
                        columna,
                        index
                    ) => {

                        const texto =
                            normalizarTexto(
                                extraerTextoCelda(
                                    columna
                                )
                            );

                        // =====================================
                        // VALIDAR TABLA PLAN TEMÁTICO
                        // =====================================

                        if (

                            texto.includes(
                                'contenido'
                            ) ||

                            texto.includes(
                                'contenidos'
                            ) ||

                            texto.includes(
                                'contenido minimo'
                            ) ||

                            texto.includes(
                                'codigo'
                            ) ||

                            texto.includes(
                                'codigos'
                            )

                        ) {

                            esTablaPlanTematico =
                                true;

                        }

                        // =====================================
                        // DETECTAR COLUMNA MÓDULO
                        // =====================================

                        if (
                            texto.includes(
                                'modulo'
                            )
                        ) {

                            indiceModulo =
                                index;

                        }

                    }
                );

            }

            // =====================================
            // SI NO ES TABLA REAL
            // =====================================

            if (
                !esTablaPlanTematico
            ) {

                continue;

            }

            // =====================================
            // SI NO EXISTE MÓDULO
            // =====================================

            if (
                indiceModulo === -1
            ) {

                continue;

            }

            // =====================================
            // EXTRAER SOLO MÓDULOS
            // =====================================

            for (const fila of filas) {

                const columnas =
                    convertirArray(
                        fila['w:tc']
                    );

                // =====================================
                // VALIDAR ÍNDICE
                // =====================================

                if (
                    columnas.length >
                    indiceModulo
                ) {

                    const valor =
                        limpiarTexto(
                            extraerTextoCelda(
                                columnas[
                                    indiceModulo
                                ]
                            )
                        );

                    // =====================================
                    // VALIDAR MÓDULO
                    // =====================================

                    if (
                        esModuloValido(
                            valor
                        )
                    ) {

                        planTematico.push(
                            valor
                        );

                    }

                }

            }

            // =====================================
            // SOLO PRIMERA TABLA
            // =====================================

            break;

        }

    }

    // =====================================
    // RESULTADO
    // =====================================

    return eliminarDuplicados(
        planTematico
    );

};

// =====================================
// VALIDAR MÓDULO
// =====================================

function esModuloValido(
    texto
) {

    if (!texto) {

        return false;

    }

    // =====================================
    // NORMALIZAR
    // =====================================

    const t =
        normalizarTexto(
            texto
        );

    // =====================================
    // BLOQUEADOS
    // =====================================

    const bloqueados = [

        'modulo',
        'modulos',

        'modulo/asignatura',
        'modulos/asignaturas',

        'codigo',
        'codigos',

        'contenido',
        'contenidos',

        'contenido minimo',
        'contenido minimos',

        'n°',
        'nº',
        'no',

        'total',

        'parametro',
        'parametros',

        'aprobado',
        'reprobado',

        'excelente',
        'muy bien',
        'bien'

    ];

    // =====================================
    // IGNORAR ENCABEZADOS
    // =====================================

    if (
        bloqueados.includes(t)
    ) {

        return false;

    }

    // =====================================
    // IGNORAR TOTAL
    // =====================================

    if (
        t.startsWith(
            'total'
        )
    ) {

        return false;

    }

    // =====================================
    // IGNORAR MODULO...
    // =====================================

    if (
        t.startsWith(
            'modulo'
        )
    ) {

        return false;

    }

    // =====================================
    // IGNORAR CORTOS
    // =====================================

    if (
        t.length < 5
    ) {

        return false;

    }

    // =====================================
    // IGNORAR ROMANOS
    // =====================================

    if (
        /^(i|ii|iii|iv|v|vi|vii|viii|ix|x)$/i
            .test(t)
    ) {

        return false;

    }

    // =====================================
    // IGNORAR SOLO NÚMEROS
    // =====================================

    if (
        /^\d+$/.test(t)
    ) {

        return false;

    }

    return true;

}

module.exports = {
    extraerPlanTematico
};