const axios = require('axios');
const XLSX = require('xlsx');

const leerExcelPrograma = async () => {

    try {

        const url =
            'https://docs.google.com/spreadsheets/d/15mI6xrM1XuxKw34CTB6y9ihJaxc0aSKd3eVFzQgQS74/export?format=xlsx';

        const response = await axios.get(url, {
            responseType: 'arraybuffer'
        });

        const workbook = XLSX.read(
            response.data,
            {
                type: 'buffer'
            }
        );

        // HOJA CORRECTA
        const hoja =
            workbook.Sheets[
                'PROGRAMAS NO INSCRITOS'
            ];

        if (!hoja) {

            console.log(
                'Hojas disponibles:',
                workbook.SheetNames
            );

            throw new Error(
                'No existe la hoja PROGRAMAS NO INSCRITOS'
            );
        }

        const rango =
            XLSX.utils.decode_range(
                hoja['!ref']
            );

        const datos = [];

        // Empieza después de la fila de encabezados
        for (
            let fila = 2;
            fila <= rango.e.r + 1;
            fila++
        ) {

            const codAcadem =
                hoja[`A${fila}`]?.v || '';

            const programa =
                hoja[`B${fila}`]?.v || '';

            const version =
                hoja[`C${fila}`]?.v || '';

            const sede =
                hoja[`D${fila}`]?.v || '';

            const nroModulos =
                hoja[`E${fila}`]?.v || '';

            const linkPy =
                hoja[`F${fila}`]?.v || '';

            // Ignorar filas completamente vacías
            if (
                !codAcadem &&
                !programa &&
                !version &&
                !sede &&
                !nroModulos &&
                !linkPy
            ) {
                continue;
            }

            datos.push({
                codAcadem,
                programa,
                version,
                sede,
                nroModulos,
                linkPy
            });

        }

        return datos;

    } catch (error) {

        console.log(error);

        throw new Error(
            'Error al leer Excel Programa'
        );
    }

};

module.exports = {
    leerExcelPrograma
};