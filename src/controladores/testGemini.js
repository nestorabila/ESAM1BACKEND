require('dotenv').config();

const genAI =
    require('./src/config/gemini');

const probar =
    async () => {

        try {

            const model =
                genAI.getGenerativeModel({

                    model:
                        'gemini-1.5-flash'

                });

            const result =
                await model.generateContent(

                    'Hola Gemini'

                );

            const response =
                result.response.text();

            console.log(response);

        } catch (error) {

            console.log(error);

        }

    };

probar();