const llm = require("../llm/llm.service");

const toolExecutor = require("../tools/toolExecutor");

const toolRegistry = require("../tools/toolRegistry");

const memory = require("../memory/conversation.memory");

const {

    SYSTEM_PROMPT

} = require("../../prompts/system.prompt");

exports.chat = async (userMessage) => {

    const userId = "demo-user";

    let messages = memory.getConversation(userId);

    if (messages.length === 0) {

        messages.push({

            role: "system",

            content: SYSTEM_PROMPT

        });

    }

    messages.push({

        role: "user",

        content: userMessage

    });

    const response = await llm.chat({

        messages,

        tools: toolRegistry

    });

    if (!response.tool_calls) {

        messages.push({

            role: "assistant",

            content: response.content

        });

        memory.saveConversation(userId, messages);

        return {

            reply: response.content

        };

    }

    const toolCall = response.tool_calls[0];

    const toolResult = await toolExecutor.execute(toolCall);

    messages.push(response);

    messages.push({

        role: "tool",

        tool_call_id: toolCall.id,

        content: JSON.stringify(toolResult)

    });

    const finalResponse = await llm.chat({

        messages

    });

    messages.push({

        role: "assistant",

        content: finalResponse.content

    });

    memory.saveConversation(userId, messages);

    return {

        reply: finalResponse.content

    };

};