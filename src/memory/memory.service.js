const store = require("./conversation.store");

exports.getHistory = (sessionId) => {

    return store.get(sessionId);

};

exports.remember = (sessionId, message) => {

    return store.append(sessionId, message);

};

exports.forget = (sessionId) => {

    store.clear(sessionId);

};
