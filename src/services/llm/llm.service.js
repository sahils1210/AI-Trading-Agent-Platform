const groq = require("../../providers/groq.provider");

/**
 * Streams tokens from Groq.
 *
 * @param {Array} messages
 * @param {Function} onToken
 *
 * onToken(token)
 */
async function streamChat(messages, onToken) {

    const stream = await groq.chat.completions.create({

        model: "llama-3.3-70b-versatile",

        messages,

        stream: true

    });

    let finalResponse = "";

    for await (const chunk of stream) {

        const token = chunk.choices?.[0]?.delta?.content || "";

        if (!token) {
            continue;
        }

        finalResponse += token;

        onToken(token);

    }

    return finalResponse;

}

module.exports = {

    streamChat

};