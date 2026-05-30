const {

    convertirArray,
    limpiarTexto,
    normalizarTexto,
    extraerTextoCelda,
    extraerTextoParrafo,
    eliminarDuplicados

} = require('./utils');

// =====================================
// EXTRAER CLAUSTRO DOCENTE
// =====================================

const extraerClaustroDocente = (
    elementos
) => {

    let activarClaustro =
        false;

    const claustroDocente = [];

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
            // CLAUSTRO DOCENTE
            // CLAUSTRO DE PROFESORES
            // =====================================

            if (

                texto.includes(
                    'claustro docente'
                ) ||

                texto.includes(
                    'claustro de profesores'
                )

            ) {

                activarClaustro =
                    true;

                continue;

            }

        }

        // =====================================
        // PRIMERA TABLA DEBAJO
        // =====================================

        if (

            activarClaustro &&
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
            // VALIDACIONES
            // =====================================

            let tieneDocente =
                false;

            let tieneTHP =
                false;
            let tieneCronograma = false;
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
                        // DOCENTE
                        // =====================================

                        if (

                            texto.includes(
                                'docente'
                            ) ||

                            texto.includes(
                                'docentes'
                            )

                        ) {

                            tieneDocente =
                                true;

                        }

                        // =====================================
                        // FONDO TIEMPO
                        // =====================================

                        if (

                            texto.includes(
                                'thp'
                            ) ||

                            texto.includes(
                                'tnp'
                            ) ||

                            texto.includes(
                                'credito'
                            ) ||

                        

                            texto.includes(
                                'creditos'
                            )

                        ) {

                            tieneTHP =
                                true;

                        }
// =====================================
// CRONOGRAMA
// =====================================

if (

    texto.includes(
        'dias y horas del proceso de ejecucion'
    ) ||

    texto.includes(
        'dias y horas'
    ) ||

    texto.includes(
        'proceso de ejecucion'
    )

) {

    tieneCronograma = true;

}
                        // =====================================
                        // DETECTAR MÓDULO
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
            // VALIDAR CLAUSTRO REAL
            // =====================================

            const esTablaClaustro =
                  tieneDocente &&
                   !tieneTHP &&
                   !tieneCronograma;
            // =====================================
            // SI NO ES CLAUSTRO
            // =====================================

            if (
                !esTablaClaustro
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
                    // VALIDAR
                    // =====================================

                    if (
                        esModuloValido(
                            valor
                        )
                    ) {

                        claustroDocente.push(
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
        claustroDocente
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

        'area de formacion',
        'areas de formacion',
        'area de formaciones',

        'n°',
        'nº',
        'no',

        'docente',
        'docentes',

        'claustro docente',
        'claustro de profesores'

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
    extraerClaustroDocente
};