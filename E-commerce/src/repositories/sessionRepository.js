
import { Session, Token } from "../models/index.js";


// Session operations
async function createSession(payload) {
    return Session.create(payload);
}

async function findSessionById(sessionId) {
    return Session.findById(sessionId);
}

async function updateSession(sessionId, payload) {
    return Session.findByIdAndUpdate(sessionId, payload, {
        new: true,
        runValidators: true
    });
}

// Token operations
async function createToken(payload) {
    return Token.create(payload);
}

async function findTokenBySessionId(sessionId) {
    return Token.findOne({ sessionId });
}

async function updateToken(sessionId, payload) {
    return Token.findOneAndUpdate({ sessionId }, payload, {
        new: true,
        runValidators: true
    });
}

async function deleteToken(sessionId) {
    return Token.findOneAndDelete({ sessionId });
}


export default {
    createSession,
    findSessionById,
    updateSession,
    createToken,
    findTokenBySessionId,
    updateToken,
    deleteToken
};
