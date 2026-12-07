import userRepository from "../repositories/userRepository.js";
import sessionRepository from "../repositories/sessionRepository.js";
import responseMessage from "../utils/responseMessage.js";
import config from "../config/env.js";
import jwt from "../utils/jwt.js";
import { encrypt, decrypt } from "../utils/encryption.js";
import helpers from "../utils/helpers.js";
import commonService from "./commonServices.js";


// Reusable function to create session and generate tokens
async function createAuthSession(user, requestInfo = {}) {

    const sessionExpiry = new Date(
        Date.now() + helpers.convertToMilliseconds(config.jwt_refresh_expires_in)
    );

    // Create session
    const newSession = await sessionRepository.createSession({
        userId: user._id,
        ipAddress: requestInfo.ipAddress,
        userAgent: requestInfo.userAgent,
        device: requestInfo.device,
        browser: requestInfo.browser,
        os: requestInfo.os,
        expiresAt: sessionExpiry
    });

    // Generate tokens
    const accessToken = jwt.generateAccessToken(user, newSession._id);
    const refreshToken = jwt.generateRefreshToken(user, newSession._id);

    // Encrypt tokens
    const encryptedAccessToken = encrypt(accessToken);
    const encryptedRefreshToken = encrypt(refreshToken);

    // Save encrypted refresh token
    await sessionRepository.createToken({
        userId: user._id,
        sessionId: newSession._id,
        refreshToken: encryptedRefreshToken,
        expiresAt: sessionExpiry
    });

    // Remove password from user data
    const userData = user.toObject();
    delete userData.password;

    return {
        user: userData,
        accessToken: encryptedAccessToken,
        refreshToken: encryptedRefreshToken
    };
}


// Signup service
async function signUpService(payload, requestInfo = {}) {

    // Check whether email already exists
    await commonService.checkUserEmailExists(payload.email);

    // Hash password
    const hashedPassword = await helpers.hashPassword(payload.password);

    const userData = {
        ...payload,
        password: hashedPassword
    };

    const newUser = await userRepository.createUser(userData);

    return createAuthSession(newUser, requestInfo);
}


// Login service
async function loginService(payload, requestInfo = {}) {

    const user = await userRepository.userExists(payload.email);

    if (!user) {
        throw helpers.createError(responseMessage.Error.INVALID_CREDENTIALS);
    }

    // Compare password
    const isPasswordValid = await helpers.comparePassword(
        payload.password,
        user.password
    );

    if (!isPasswordValid) {
        throw helpers.createError(responseMessage.Error.INVALID_CREDENTIALS);
    }

    return createAuthSession(user, requestInfo);
}


// Logout service
async function logoutService(payload) {

    const session = await sessionRepository.findSessionById(payload.sessionId);

    if (
        !session ||
        session.userId.toString() !== payload.userId.toString() ||
        !session.isActive ||
        session.expiresAt <= new Date()
    ) {
        throw helpers.createError(responseMessage.Error.INVALID_TOKEN);
    }

    await sessionRepository.updateSession(payload.sessionId, {
        isActive: false
    });

    return {};
}


// Refresh token service
async function refreshTokenService(payload) {

    let refreshToken;

    // Decrypt refresh token received from client
    try {
        refreshToken = decrypt(payload.refreshToken);
    } catch (error) {
        throw helpers.createError(responseMessage.Error.INVALID_REFRESH_TOKEN);
    }

    let decoded;

    // Verify refresh token
    try {
        decoded = jwt.verifyRefreshToken(refreshToken);
    } catch (error) {
        throw helpers.createError(responseMessage.Error.INVALID_REFRESH_TOKEN);
    }

    // Find session
    const session = await sessionRepository.findSessionById(decoded.sessionId);

    if (
        !session ||
        !session.isActive ||
        session.expiresAt <= new Date() ||
        session.userId.toString() !== decoded.userId.toString()
    ) {
        throw helpers.createError(responseMessage.Error.INVALID_REFRESH_TOKEN);
    }

    // Find stored refresh token
    const storedToken = await sessionRepository.findTokenBySessionId(decoded.sessionId);

    if (
        !storedToken ||
        storedToken.expiresAt <= new Date() ||
        storedToken.refreshToken !== payload.refreshToken
    ) {
        throw helpers.createError(responseMessage.Error.INVALID_REFRESH_TOKEN);
    }

    // Generate only a new access token
    const user = {
        _id: decoded.userId
    };

    const accessToken = jwt.generateAccessToken(user, decoded.sessionId);

    return {
        accessToken: encrypt(accessToken)
    };
}


export default {
    signUpService,
    loginService,
    logoutService,
    refreshTokenService
};