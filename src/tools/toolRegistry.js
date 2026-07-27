const getQuote = require("./kite/getQuote.tool");

module.exports = [

    {

        type: "function",

        function: {

            name: "getQuote",

            description:
                "Returns the latest NSE stock quote.",

            parameters: {

                type: "object",

                properties: {

                    symbol: {

                        type: "string",

                        description:
                            "NSE stock symbol like RELIANCE or TCS"

                    }

                },

                required: ["symbol"]

            }

        },

        execute: getQuote.execute

    }

];