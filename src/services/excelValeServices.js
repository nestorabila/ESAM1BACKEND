const axios = require('axios');
const XLSX = require('xlsx');
const { google } =
require("googleapis");

const leerNuevoExcel = async () => {

    try {

        const url =
        'https://docs.google.com/spreadsheets/d/15mI6xrM1XuxKw34CTB6y9ihJaxc0aSKd3eVFzQgQS74/export?format=xlsx';

        // =========================
        // DESCARGAR EXCEL
        // =========================
        const response = await axios.get(url, {
            responseType: 'arraybuffer'
        });

        // =========================
        // LEER WORKBOOK
        // =========================
        const workbook = XLSX.read(response.data, {
            type: 'buffer'
        });

        // =========================
        // OBTENER HOJA
        // =========================
        const hoja =
            workbook.Sheets[
                workbook.SheetNames[0]
            ];

        if (!hoja) {
            throw new Error(
                'No existe la hoja en el Excel'
            );
        }

        // =========================
        // RANGO
        // =========================
        const rango =
            XLSX.utils.decode_range(
                hoja['!ref']
            );

        const datos = [];

        // =========================
        // RECORRER FILAS
        // =========================
        for (
            let fila = 1;
            fila <= rango.e.r;
            fila++
        ) {

            const filaReal = fila + 1;

            const codAcadem =
                hoja[`A${filaReal}`]?.v || '';

            const resolucion =
                hoja[`B${filaReal}`]?.v || '';

            const area =
                hoja[`C${filaReal}`]?.v || '';

            const tipo =
                hoja[`D${filaReal}`]?.v || '';

            const programa =
                hoja[`E${filaReal}`]?.v || '';

            const version =
                hoja[`F${filaReal}`]?.v || '';

            const sede =
                hoja[`G${filaReal}`]?.v || '';

            const linkCarpetaAcadem =
                hoja[`H${filaReal}`]?.v || '';

            const linkCentralizadorNotas =
                hoja[`I${filaReal}`]?.v || '';

            const linkProyecto =
                hoja[`J${filaReal}`]?.v || '';

            const responsable =
                hoja[`K${filaReal}`]?.v || '';

            const avance =
                hoja[`L${filaReal}`]?.v || '';

            const traspSistema =
                hoja[`M${filaReal}`]?.v || '';

            // =========================
            // NUEVO ATRIBUTO
            // =========================
            const notasSistema =
                hoja[`N${filaReal}`]?.v || '';

            const resultado =
                hoja[`R${filaReal}`]?.v || '';
   

            // =========================
            // VALIDAR FILA
            // =========================
            if (
                codAcadem ||
                resolucion ||
                area ||
                tipo ||
                programa ||
                version ||
                sede ||
                linkCarpetaAcadem ||
                linkCentralizadorNotas ||
                linkProyecto ||
                responsable ||
                avance ||
                traspSistema ||
                notasSistema ||
                resultado
            ) {

                datos.push({

                    codAcadem,
                    resolucion,
                    area,
                    tipo,
                    programa,
                    version,
                    sede,

                    linkCarpetaAcadem,
                    linkCentralizadorNotas,
                    linkProyecto,

                    responsable,
                    avance,
                    traspSistema,

                    // =========================
                    // NUEVO CAMPO
                    // =========================
                    notasSistema,
                    resultado
                });
            }
        }

        return datos;

    } catch (error) {

        console.log(error);

        throw new Error(
            'Error al leer nuevo Google Sheets'
        );
    }
};

const actualizarResultado =
async (codAcadem) => {

    try {

        console.log("==============");
        console.log("ENTRO SERVICE");
        console.log("codAcadem:", codAcadem);

        const url =
        "https://script.google.com/macros/s/AKfycbyjZL8sEhS3e29dChRB3Fep1xZUigt2WCKU3258mamfsoQ_luqdoce6wBs8OWONtCva/exec";

        console.log("POST:", url);

        const respuesta =
        await axios.post(
            url,
            {
                codAcadem
            }
        );

        console.log("RESPUESTA SCRIPT:");
        console.log(respuesta.data);

        return respuesta.data;

    } catch (error) {

        console.log("ERROR SERVICE");
        console.log(error.response?.data);
        console.log(error.message);

        throw error;
    }
};
module.exports = {
    leerNuevoExcel,
    actualizarResultado
};