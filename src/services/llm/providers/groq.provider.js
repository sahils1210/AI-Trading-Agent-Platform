const axios = require("axios");

const groqConfig = require("../../../config/groq.config");

exports.chat = async ({ messages, tools }) => {

    const response = await axios.post(

        groqConfig.BASE_URL,

        {
            model: groqConfig.MODEL,
            messages,
            tools,
            temperature: 0.2
        },

        {
            headers: {
                Authorization: `Bearer ${groqConfig.API_KEY}`,
                "Content-Type": "application/json"
            }
        }

    );

    return response.data.choices[0].message;

};
