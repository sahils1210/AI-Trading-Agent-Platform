/**
 * ==========================================================
 * File:
 * src/services/context/contextBuilder.js
 *
 * Purpose:
 * Builds the final prompt sent to the LLM.
 *
 * It combines:
 * - System Prompt
 * - Long-term Summary
 * - Recent Conversation
 * - Current User Message
 *
 * It NEVER calls the LLM.
 * ==========================================================
 */

const SYSTEM_PROMPT = `
You are a helpful AI assistant.

Be accurate.

Use tools whenever required.

Answer clearly.
`;

/**
 * ----------------------------------------------------------
 * Build final prompt
 * ----------------------------------------------------------
 */
function buildContext({

    summary,

    conversation,

    userMessage

}) {

    const messages = [];

    // System prompt
    messages.push({

        role: "system",

        content: SYSTEM_PROMPT

    });

    // Long-term summary
    if (summary) {

        messages.push({

            role: "system",

            content: `User Summary:\n${summary}`

        });

    }

    // Recent conversation
    for (const message of conversation) {

        messages.push(message);

    }

    // Current message
    messages.push({

        role: "user",

        content: userMessage

    });

    return messages;

}

module.exports = {

    buildContext

};