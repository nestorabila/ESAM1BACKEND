const {

    convertirArray,
    limpiarTexto,
    normalizarTexto,
    extraerTextoCelda,
    extraerTextoParrafo,
    eliminarDuplicados

} = require('./utils');

// =====================================
// EXTRAER FONDO DE TIEMPO
// =====================================

const extraerFondoTiempo = (
    elementos
) => {

    let activarFondoTiempo =
        false;

    const fondoTiempo = [];

    for (const elemento of elementos) {

        // =====================================
        // DETECTAR TÍTULO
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
            // FONDO DE TIEMPO
            // =====================================

            if (
                texto.includes(
                    'fondo de tiempo'
                )
            ) {

                activarFondoTiempo =
                    true;

            }

        }

        // =====================================
        // BUSCAR TABLA
        // =====================================

        if (
            activarFondoTiempo &&
            elemento.tipo === 'w:tbl'
        ) {

            const filas =
                convertirArray(
                    elemento.data['w:tr']
                );

            if (
                filas.length === 0
            ) {

                continue;

            }

            // =====================================
            // DETECTAR SI ES TABLA REAL
            // DE FONDO DE TIEMPO
            // =====================================

            let esTablaFondoTiempo =
                false;

            let indiceModulo = 1;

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
                        // VALIDAR TABLA
                        // =====================================

                        if (

                            texto.includes('thp') ||
                            texto.includes('tnp') ||
                            texto.includes('credito') ||
                            texto.includes('creditos') ||
                            texto.includes('th')

                        ) {

                            esTablaFondoTiempo =
                                true;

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
            // SI NO ES TABLA REAL
            // CONTINUAR
            // =====================================

            if (
                !esTablaFondoTiempo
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

                    if (
                        esModuloValido(
                            valor
                        )
                    ) {

                        fondoTiempo.push(
                            valor
                        );

                    }

                }

            }

            // =====================================
            // SOLO PRIMERA TABLA VÁLIDA
            // =====================================

            break;

        }

    }

    return eliminarDuplicados(
        fondoTiempo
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

        'n°',
        'nº',
        'no',

        'th',
        'thp',
        'tnp',

        'credito',
        'creditos',

        'docente',
        'docentes',

        'total',

        'fondo de tiempo',
        'distribucion del fondo de tiempo'

    ];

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
    extraerFondoTiempo
};