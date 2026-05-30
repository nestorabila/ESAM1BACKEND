const extraerCodAcadem = (
    elementos
) => {

    for (const elemento of elementos) {

        if (elemento.tipo !== 'w:p') {
            continue;
        }

        const texto =
            JSON.stringify(
                elemento.data
            );

        // EJEMPLO REGEX
        const match =
            texto.match(
                /[A-Z]-[A-Z]{2}\d{3}-\d{3}/
            );

        if (match) {

            return match[0];

        }

    }

    return null;

};

module.exports = {
    extraerCodAcadem
};