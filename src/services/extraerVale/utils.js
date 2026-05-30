// =====================================
// EXTRAER TEXTO CELDA
// =====================================

function extraerTextoCelda(celda) {

    let texto = '';

    const parrafos =
        convertirArray(
            celda['w:p']
        );

    for (const p of parrafos) {

        texto +=
            extraerTextoParrafo(p)
            + ' ';

    }

    return texto.trim();

}

// =====================================
// EXTRAER TEXTO PÁRRAFO
// =====================================

function extraerTextoParrafo(
    parrafo
) {

    let texto = '';

    const runs =
        convertirArray(
            parrafo['w:r']
        );

    for (const r of runs) {

        const textos =
            convertirArray(
                r['w:t']
            );

        for (const t of textos) {

            if (
                typeof t === 'string'
            ) {

                texto +=
                    t + ' ';

            } else if (
                t?.['#text']
            ) {

                texto +=
                    t['#text']
                    + ' ';

            }

        }

    }

    return texto.trim();

}

// =====================================
// LIMPIAR TEXTO
// =====================================

function limpiarTexto(texto) {

    return texto

        .replace(/\r/g, '')
        .replace(/\n/g, ' ')
        .replace(/\t/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

}

// =====================================
// NORMALIZAR TEXTO
// =====================================

function normalizarTexto(texto) {

    return limpiarTexto(texto)

        .toLowerCase()

        .normalize('NFD')

        .replace(
            /[\u0300-\u036f]/g,
            ''
        );

}

// =====================================
// ELIMINAR DUPLICADOS
// =====================================

function eliminarDuplicados(
    array
) {

    return [
        ...new Set(array)
    ];

}

// =====================================
// ARRAY
// =====================================

function convertirArray(valor) {

    if (!valor) {
        return [];
    }

    return Array.isArray(valor)
        ? valor
        : [valor];

}

module.exports = {

    convertirArray,
    limpiarTexto,
    normalizarTexto,
    extraerTextoCelda,
    extraerTextoParrafo,
    eliminarDuplicados

};