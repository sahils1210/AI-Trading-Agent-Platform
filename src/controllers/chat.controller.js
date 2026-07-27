const agent = require("../agent/agent.service");

exports.chat = async (req, res) => {

    try {

        const { message } = req.body;

        const response = await agent.chat(message);

        res.json(response);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            error: err.message
        });

    }

};