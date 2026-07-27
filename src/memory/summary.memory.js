/**
 * ==========================================================
 * Summary Memory using Redis
 * ==========================================================
 */

const { redisClient } = require("../config/redis");

function getKey(userId) {

    return `summary:${userId}`;

}

async function getSummary(userId) {

    const summary = await redisClient.get(

        getKey(userId)

    );

    return summary || "";

}

async function saveSummary(userId, summary) {

    await redisClient.set(

        getKey(userId),

        summary

    );

}

async function clearSummary(userId) {

    await redisClient.del(

        getKey(userId)

    );

}

module.exports = {

    getSummary,

    saveSummary,

    clearSummary

};