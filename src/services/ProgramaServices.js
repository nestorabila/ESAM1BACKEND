require('dotenv').config();

const axios = require('axios');
const JSZip = require('jszip');

const {
    XMLParser
} = require('fast-xml-parser');

const {
    extraerPlanTematico
} = require('./extraerPrograma/planTematico');

const {
    extraerFondoTiempo
} = require('./extraerPrograma/fondoTiempo');

const {
    extraerCronograma
} = require('./extraerPrograma/cronograma');

const {
    extraerClaustroDocente
} = require('./extraerPrograma/claustroDocente');
// =====================================
// EXTRAER PROYECTO
// =====================================

const extraerProyecto = async (
    urlDocumento
) => {

    try {

        // =====================================
        // VALIDAR URL
        // =====================================

        const match =
            urlDocumento.match(
                /\/d\/(.*?)\//
            );

        if (!match) {

            throw new Error(
                'URL inválida'
            );

        }

        const documentId =
            match[1];

        // =====================================
        // OBTENER DOCX
        // =====================================

        const urlScript =
            'https://script.google.com/macros/s/AKfycbyMQnQ0eMVufr8RO_1tJOEA-GONpgM2_8jKSYNmIyMaO_L4E7qybUcxrfSOWdAdfwVe/exec';

        const response =
            await axios.post(
                urlScript,
                {
                    documentId
                },
                {
                    headers: {
                        'Content-Type':
                            'application/json'
                    }
                }
            );

        if (!response.data.ok) {

            throw new Error(
                response.data.mensaje
            );

        }

        // =====================================
        // BASE64 → BUFFER
        // =====================================

        const buffer =
            Buffer.from(
                response.data.archivo,
                'base64'
            );

        // =====================================
        // ABRIR DOCX
        // =====================================

        const zip =
            await JSZip.loadAsync(
                buffer
            );

        // =====================================
        // LEER XML
        // =====================================

        const xml =
            await zip
                .file('word/document.xml')
                .async('text');

        // =====================================
        // PARSE XML
        // =====================================

        const parser =
            new XMLParser({
                ignoreAttributes: false
            });

        const json =
            parser.parse(xml);

        // =====================================
        // BODY
        // =====================================

        const body =
            json?.['w:document']
                ?.['w:body'];

        if (!body) {

            throw new Error(
                'No se pudo leer el documento'
            );

        }

        // =====================================
        // ELEMENTOS
        // =====================================

        const elementos = [];

        for (const key in body) {

            if (
                key === 'w:p' ||
                key === 'w:tbl'
            ) {

                const arr =
                    Array.isArray(body[key])
                        ? body[key]
                        : [body[key]];

                for (const item of arr) {

                    elementos.push({
                        tipo: key,
                        data: item
                    });

                }

            }

        }

        // =====================================
        // EXTRACCIONES
        // =====================================

const planTematico =
    extraerPlanTematico(
        elementos
    );

const fondoTiempo =
    extraerFondoTiempo(
        elementos
    );

 const cronograma =
    extraerCronograma(
        elementos
    );

const claustroDocente =
    extraerClaustroDocente(
        elementos
    );
   
// =====================================
// RESULTADO
// =====================================

return {

    planTematico,
    fondoTiempo,
    cronograma,
    claustroDocente,
};

    } catch (error) {

        console.error(error);

        throw new Error(
            error.message
        );

    }

};

module.exports = {
    extraerProyecto
};