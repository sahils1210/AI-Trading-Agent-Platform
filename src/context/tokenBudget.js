/**
 * =====================================================
 * File:
 * src/services/context/tokenBudget.js
 *
 * Purpose:
 * Estimate prompt size before calling the LLM.
 *
 * NOTE:
 * This is a simplified estimator.
 * Later we'll replace it with the
 * tokenizer used by the target model.
 * =====================================================
 */

const MAX_PROMPT_TOKENS = 120000;

/**
 * -----------------------------------------------------
 * Very rough estimation.
 *
 * English text averages about
 * 4 characters per token.
 * This is NOT exact.
 * -----------------------------------------------------
 */
function estimateTokens(text) {

    if (!text) {
        return 0;
    }

    return Math.ceil(text.length / 4);

}

/**
 * -----------------------------------------------------
 * Estimate all chat messages.
 * -----------------------------------------------------
 */
function estimateConversationTokens(messages) {

    let total = 0;

    for (const message of messages) {

        total += estimateTokens(message.content);

    }

    return total;

}

/**
 * -----------------------------------------------------
 * Returns true if prompt fits budget.
 * -----------------------------------------------------
 */
function isWithinBudget(totalTokens) {

    return totalTokens <= MAX_PROMPT_TOKENS;

}

module.exports = {

    estimateTokens,

    estimateConversationTokens,

    isWithinBudget

};