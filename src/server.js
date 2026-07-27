require('dotenv').config();

const express = require('express');
const chatRoutes = require('./routes/chat.routes');
const { connectRedis } = require('./config/redis');   // NEW

const app = express();

app.use(express.json());

app.use('/api/chat', chatRoutes);

app.get('/health', (req, res) =>
    res.json({ status: 'ok' })
);

const PORT = process.env.PORT || 3000;

async function startServer() {

    await connectRedis();

    app.listen(PORT, () => {
        console.log(`AI Trading Copilot server listening on :${PORT}`);
    });

}

startServer();

module.exports = app;