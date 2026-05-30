const axios = require('axios');
const XLSX = require('xlsx');

const extraerModulos = async (urlExcel) => {

    try {

        // EXTRAER ID
        const match =
            urlExcel.match(/\/d\/(.*?)\//);

        if (!match) {

            throw new Error(
                'URL inválida'
            );

        }

        const sheetId = match[1];

        // URL EXPORTABLE
        const urlExport =
            `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=xlsx`;

        // DESCARGAR
        const response =
            await axios.get(urlExport, {
                responseType: 'arraybuffer'
            });

        // LEER EXCEL
        const workbook =
            XLSX.read(response.data, {
                type: 'buffer'
            });

        // PRIMERA HOJA
        const hoja =
            workbook.Sheets[
                workbook.SheetNames[0]
            ];

        // MATRIZ
        const datos =
            XLSX.utils.sheet_to_json(
                hoja,
                {
                    header: 1,
                    defval: ''
                }
            );

        const modulos = [];

        // REGEX ROBUSTO
        const regexModulo =
            /^MOD\s+\d+\s*\(.+\)$/i;

        // RECORRER FILAS
        for (const fila of datos) {

            for (const celda of fila) {

                // VALIDAR STRING
                if (
                    typeof celda !== 'string'
                ) continue;

                // LIMPIAR
                const texto =
                    celda
                        .replace(/\s+/g, ' ')
                        .trim();

                // VALIDAR FORMATO
                if (
    regexModulo.test(texto)
) {

    const nombreModulo =
        texto.match(/\((.*?)\)/)?.[1]?.trim();

    if (nombreModulo) {
        modulos.push(nombreModulo);
    }

}

            }

        }

        return modulos;

    } catch (error) {

        console.log(error);

        throw new Error(
            'Error al extraer módulos'
        );

    }

};

module.exports = {
    extraerModulos
};