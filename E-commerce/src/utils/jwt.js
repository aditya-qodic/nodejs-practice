import config from "../config/env.js"
import jwt from "jsonwebtoken";

function generateAccessToken(user, sessionId) {
    return jwt.sign(
        {
            userId: user._id,
            sessionId: sessionId,
            role: user.role
        },
        config.jwt_access_secret,
        {
            expiresIn: config.jwt_access_expires_in
        }
    );
}

function generateRefreshToken(user, sessionId) {
    return jwt.sign(
        {
            userId: user._id,
            sessionId: sessionId,
            role: user.role
        },
        config.jwt_refresh_secret,
        {
            expiresIn: config.jwt_refresh_expires_in
        }
    );
}

function verifyAccessToken(token) {
    return jwt.verify(token, config.jwt_access_secret);
}

function verifyRefreshToken(token) {
    return jwt.verify(token, config.jwt_refresh_secret);
}
export default {
    generateAccessToken,
    generateRefreshToken,
    verifyAccessToken,
    verifyRefreshToken
};
