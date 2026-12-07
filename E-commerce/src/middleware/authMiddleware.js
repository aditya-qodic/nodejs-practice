import jwt from "../utils/jwt.js";
import { decrypt } from "../utils/encryption.js";
import sessionRepository from "../repositories/sessionRepository.js";
import responseMessage from "../utils/responseMessage.js";

async function authMiddleware(req, res, next) {
    try {
        // Get access token from Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            throw createAuthError(responseMessage.Error.MISSING_TOKEN);
        }

        const parts = authHeader.trim().split(/\s+/);

        if (parts.length === 1 && parts[0] === "Bearer") {
            throw createAuthError(responseMessage.Error.MISSING_TOKEN);
        }

        if (parts[0] !== "Bearer") {
            throw createAuthError(responseMessage.Error.INVALID_TOKEN);
        }

        const encryptedToken = parts[1];

        if (!encryptedToken) {
            throw createAuthError(responseMessage.Error.MISSING_TOKEN);
        }

        // Decrypt access token
        const accessToken = decrypt(encryptedToken);

        // Verify access token
        const decoded = jwt.verifyAccessToken(accessToken);

        // Find session
        const session = await sessionRepository.findSessionById(decoded.sessionId);

        // Validate session
        if (
            !session ||
            !session.isActive ||
            session.expiresAt <= new Date() ||
            session.userId.toString() !== decoded.userId.toString()
        ) {
            throw createAuthError(responseMessage.Error.INVALID_TOKEN);
        }

        // Attach authenticated user/session information
        req.auth = {
            userId: decoded.userId,
            sessionId: decoded.sessionId,
            role: decoded.role
        };

        next();

    } catch (error) {
        if (!error.statusCode) {
            error.statusCode = responseMessage.Error.INVALID_TOKEN.statusCode;
            error.type = responseMessage.Error.INVALID_TOKEN.type;
            error.message = responseMessage.Error.INVALID_TOKEN.message;
        }

        next(error);
    }
}

function createAuthError(errorMessage) {
    const error = new Error(errorMessage.message);
    error.statusCode = errorMessage.statusCode;
    error.type = errorMessage.type;

    return error;
}

export default authMiddleware;