require("dotenv").config();

const axios = require("axios");
const JSZip = require("jszip");
const { XMLParser } = require("fast-xml-parser");

// =========================
// NORMALIZAR TEXTO
// =========================
const normalizarTexto = (texto = "") => {

    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // quitar acentos
        .replace(/\s+/g, " ") // espacios múltiples
        .replace(/[‐-‒–—]/g, "-") // normalizar guiones
        .trim();
};

// =========================
// EXTRAER TEXTO DE RUNS
// =========================
const extraerTextoParrafo = (p) => {

    let texto = "";

    const runs = p["w:r"]
        ? Array.isArray(p["w:r"])
            ? p["w:r"]
            : [p["w:r"]]
        : [];

    for (const r of runs) {

        const t = r?.["w:t"];

        if (typeof t === "string") {
            texto += t;
        }

        if (
            t &&
            typeof t === "object" &&
            t["#text"]
        ) {
            texto += t["#text"];
        }
    }

    return texto;
};

const extraerNotas = async (urlDoc) => {

    try {

       
        // =========================
        // VALIDAR URL
        // =========================
        if (!urlDoc) {
            throw new Error("URL inválida");
        }

        // =========================
        // EXTRAER ID
        // =========================
        const match = urlDoc.match(/\/d\/(.*?)\//);

        if (!match) {
            throw new Error(
                "No se pudo obtener ID del documento"
            );
        }

        const documentId = match[1];


        // =========================
        // APPS SCRIPT
        // =========================
        const urlScript =
            "https://script.google.com/macros/s/AKfycbyMQnQ0eMVufr8RO_1tJOEA-GONpgM2_8jKSYNmIyMaO_L4E7qybUcxrfSOWdAdfwVe/exec";

        const response = await axios.post(
            urlScript,
            { documentId },
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        if (!response.data?.ok) {
            throw new Error(
                response.data?.mensaje ||
                "Error Apps Script"
            );
        }

        // =========================
        // BASE64 → BUFFER
        // =========================
        const buffer = Buffer.from(
            response.data.archivo,
            "base64"
        );

        // =========================
        // ABRIR DOCX
        // =========================
        const zip = await JSZip.loadAsync(buffer);

        // =========================
        // LEER XML
        // =========================
        const xml = await zip
            .file("word/document.xml")
            .async("string");

        // =========================
        // PARSE XML
        // =========================
        const parser = new XMLParser({
            ignoreAttributes: false
        });

        const json = parser.parse(xml);

        const body =
            json?.["w:document"]?.["w:body"];

        if (!body) {
            throw new Error(
                "No se pudo leer el documento"
            );
        }

        // =========================
        // TABLAS
        // =========================
        const tablas = body["w:tbl"]
            ? Array.isArray(body["w:tbl"])
                ? body["w:tbl"]
                : [body["w:tbl"]]
            : [];


        const modulos = [];

        // =========================
        // RECORRER TABLAS
        // =========================
        for (const tabla of tablas) {

            const filas = tabla["w:tr"]
                ? Array.isArray(tabla["w:tr"])
                    ? tabla["w:tr"]
                    : [tabla["w:tr"]]
                : [];

            for (const fila of filas) {

                const celdas = fila["w:tc"]
                    ? Array.isArray(fila["w:tc"])
                        ? fila["w:tc"]
                        : [fila["w:tc"]]
                    : [];

                for (const celda of celdas) {

                    let textoCelda = "";

                    const parrafos = celda["w:p"]
                        ? Array.isArray(celda["w:p"])
                            ? celda["w:p"]
                            : [celda["w:p"]]
                        : [];

                    for (const p of parrafos) {
                        textoCelda +=
                            extraerTextoParrafo(p) + " ";
                    }

                    textoCelda = textoCelda.trim();

                    if (!textoCelda) {
                        continue;
                    }

                    // =========================
                    // NORMALIZAR
                    // =========================
                    const textoNormalizado =
                        normalizarTexto(textoCelda);

                   

                    // =========================
                    // DETECTAR SI ES MODULO
                    // =========================
                    const pareceModulo =
                        /MODULOS?|MODULO/i.test(
                            textoNormalizado
                        );

                    if (!pareceModulo) {
                        continue;
                    }

                    // =========================
                    // EXTRAER CONTENIDO
                    // =========================
                    let nombreModulo =
                        textoNormalizado;

                    // quitar encabezado
                    nombreModulo =
                        nombreModulo.replace(
                            /^MODULOS?\s*([IVXLC0-9]+)?\s*[:.\-]?\s*/i,
                            ""
                        );

                    // cortar docente
                    nombreModulo =
                        nombreModulo.replace(
                            /\bDOCENTES?\b.*$/i,
                            ""
                        );

                    // limpiar basura final
                    nombreModulo =
                        nombreModulo
                            .replace(/[|]+/g, "")
                            .replace(/\s+/g, " ")
                            .trim();

                    // =========================
                    // VALIDAR
                    // =========================
                    if (
                        nombreModulo &&
                        nombreModulo.length > 5
                    ) {

                        // evitar falsos positivos
                        if (
                            !modulos.includes(nombreModulo)
                        ) {

                            modulos.push(nombreModulo);

                           
                        }
                    }
                }
            }
        }

        return modulos;

    } catch (error) {

      

        throw new Error(error.message);
    }
};

module.exports = {
    extraerNotas
};