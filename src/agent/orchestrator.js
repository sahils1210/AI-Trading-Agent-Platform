const llm = require("../services/llm/llm.service");

const toolExecutor = require("../tools/toolExecutor");

const toolRegistry = require("../tools/toolRegistry");

const {

    SYSTEM_PROMPT

} = require("../prompts/system.prompt");

exports.run = async(userMessage)=>{

    const messages=[

        {

            role:"system",

            content:SYSTEM_PROMPT

        },

        {

            role:"user",

            content:userMessage

        }

    ];

    // First LLM Call

    const response=await llm.chat({

        messages,

        tools:toolRegistry

    });

    // No Tool Needed

    if(!response.tool_calls){

        return{

            reply:response.content

        };

    }

    //-----------------------------------

    // Execute Tool

    //-----------------------------------

    const toolCall=response.tool_calls[0];

    const toolResult=

        await toolExecutor.execute(toolCall);

    //-----------------------------------

    // Append Assistant Tool Request

    //-----------------------------------

    messages.push(response);

    //-----------------------------------

    // Append Tool Result

    //-----------------------------------

    messages.push({

        role:"tool",

        tool_call_id:toolCall.id,

        content:JSON.stringify(toolResult)

    });

    //-----------------------------------

    // Second LLM Call

    //-----------------------------------

    const finalResponse=

        await llm.chat({

            messages

        });

    return{

        reply:finalResponse.content

    };

};
