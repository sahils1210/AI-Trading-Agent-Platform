const conversations = new Map();

exports.getConversation = (sessionId) => {

    if (!conversations.has(sessionId)) {

        conversations.set(sessionId, []);

    }

    return conversations.get(sessionId);

};

exports.saveConversation = (sessionId, messages) => {

    conversations.set(sessionId, messages);

};