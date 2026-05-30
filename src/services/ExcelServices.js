const axios = require('axios');
const XLSX = require('xlsx');

const leerExcel = async () => {

    try {

        const url =
        'https://docs.google.com/spreadsheets/d/1puqr4B6GDwC0Vnv4wy7qbv0d1QDEIpWwydyRmYLLukY/export?format=xlsx';

        // DESCARGAR EXCEL
        const response = await axios.get(url, {
            responseType: 'arraybuffer'
        });

        // LEER WORKBOOK
        const workbook = XLSX.read(response.data, {
            type: 'buffer'
        });

        // HOJA PROGRAMAS
        const hoja =
            workbook.Sheets['PROGRAMAS'];

        // VALIDAR
        if (!hoja) {

            throw new Error(
                'No existe hoja PROGRAMAS'
            );

        }

        // RANGO
        const rango =
            XLSX.utils.decode_range(
                hoja['!ref']
            );

        const datos = [];

        // RECORRER FILAS
        for (
            let fila = 1;
            fila <= rango.e.r;
            fila++
        ) {

            const filaReal = fila + 1;

            const codAcadem =
                hoja[`A${filaReal}`]?.v || '';

            const tipo =
                hoja[`B${filaReal}`]?.v || '';

            const nuevoPrograma =
                hoja[`C${filaReal}`]?.v || '';

            const version =
                hoja[`D${filaReal}`]?.v || '';

            const sede =
                hoja[`E${filaReal}`]?.v || '';

            const estado =
                hoja[`F${filaReal}`]?.v || '';

            const linkMalla =
                hoja[`G${filaReal}`]?.v || '';

            const linkProyecto =
                hoja[`H${filaReal}`]?.v || '';

            // SOLO AGREGAR FILAS CON DATOS
            if (
                codAcadem ||
                tipo ||
                nuevoPrograma ||
                version ||
                sede ||
                estado ||
                linkMalla ||
                linkProyecto
            ) {

                datos.push({

                    codAcadem,

                    tipo,

                    nuevoPrograma,

                    version,

                    sede,

                    estado,

                    linkMalla,

                    linkProyecto

                });

            }

        }

        return datos;

    } catch (error) {

        console.log(error);

        throw new Error(
            'Error al leer Google Sheets'
        );

    }

};

module.exports = {
    leerExcel
};