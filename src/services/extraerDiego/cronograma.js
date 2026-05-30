const {

    convertirArray,
    limpiarTexto,
    normalizarTexto,
    extraerTextoCelda,
    extraerTextoParrafo,
    eliminarDuplicados

} = require('./utils');

// =====================================
// EXTRAER CRONOGRAMA
// =====================================

const extraerCronograma = (
    elementos
) => {

    let activarCronograma =
        false;

    const cronograma = [];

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
            // CRONOGRAMA
            // CRONOGRAMA DE DESARROLLO...
            // =====================================

            if (
                texto.includes(
                    'cronograma'
                )
            ) {

                activarCronograma =
                    true;

                continue;

            }

        }

        // =====================================
        // PRIMERA TABLA DEBAJO
        // =====================================

        if (

            activarCronograma &&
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

            let esTablaCronograma =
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
                        // VALIDAR TABLA CRONOGRAMA
                        // =====================================

                        if (

                            texto.includes(
                                'dias y horas del proceso de ejecucion'
                            ) ||

                            texto.includes(
                                'fechas/horas'
                            ) ||

                            texto.includes(
                                'fechas'
                            ) ||

                            texto.includes(
                                'fecha'
                            )

                        ) {

                            esTablaCronograma =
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
                !esTablaCronograma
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
            // EXTRAER FILAS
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

                        cronograma.push(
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
        cronograma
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
        'contenidos',
        'contenido minimo',
        'contenidos minimos',
        'modulo/asignatura',
        'modulos/asignaturas',

        'n°',
        'nº',
        'no',

        'docente',
        'docentes',

        'fecha',
        'fechas',

        'fechas/horas',

        'dias y horas del proceso de ejecucion',

        'cronograma',
        'cronograma de desarrollo del programa'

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
    extraerCronograma
};