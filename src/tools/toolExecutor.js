const registry = require("./toolRegistry");

exports.execute = async (toolCall) => {

    const toolName = toolCall.function.name;

    const args = JSON.parse(toolCall.function.arguments);

    const tool = registry.find(

        t => t.function.name === toolName

    );

    if (!tool) {

        throw new Error(`Unknown tool ${toolName}`);

    }

    const result = await tool.execute(

        ...Object.values(args)

    );

    return result;

};