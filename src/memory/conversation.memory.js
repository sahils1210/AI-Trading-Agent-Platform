/**
 * ==========================================================
 * Conversation Memory using Redis
 * ==========================================================
 */

const { redisClient } = require("../config/redis");

const MAX_MESSAGES = 20;

function getKey(userId) {

    return `conversation:${userId}`;

}

async function getConversation(userId) {

    const value = await redisClient.get(getKey(userId));

    if (!value) {

        return [];

    }

    return JSON.parse(value);

}

async function saveConversation(userId, conversation) {

    while (conversation.length > MAX_MESSAGES) {

        conversation.shift();

    }

    await redisClient.set(

        getKey(userId),

        JSON.stringify(conversation)

    );

}

async function addMessage(userId, message) {

    const conversation = await getConversation(userId);

    conversation.push(message);

    await saveConversation(

        userId,

        conversation

    );

}

async function clearConversation(userId) {

    await redisClient.del(

        getKey(userId)

    );

}

module.exports = {

    getConversation,

    saveConversation,

    addMessage,

    clearConversation

};